import { and, desc, eq } from "drizzle-orm";
import { env } from "cloudflare:workers";
import { getDb } from "@/db";
import { contractDocuments, contracts } from "@/db/schema";
import { apiError, requirePermission } from "@/lib/tenant";

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
]);

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const companyId = url.searchParams.get("companyId") || "";
    const contractId = url.searchParams.get("contractId") || "";
    const fileId = url.searchParams.get("fileId") || "";
    await requirePermission(companyId, "contracts", "view");
    const db = getDb();

    if (fileId) {
    const [file] = await db.select().from(contractDocuments).where(and(
      eq(contractDocuments.id, fileId),
      eq(contractDocuments.companyId, companyId),
    )).limit(1);
    if (!file) return Response.json({ error: "Documento n?o encontrado." }, { status: 404 });
    if (/^https?:\/\//i.test(file.objectKey)) {
      return Response.redirect(file.objectKey, 302);
    }
    if (file.objectKey.startsWith("data:")) {
      const res = await fetch(file.objectKey);
      const buf = await res.arrayBuffer();
      return new Response(buf, {
        headers: {
          "content-type": file.contentType || "application/octet-stream",
          "content-length": String(buf.byteLength),
          "content-disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(file.fileName),
          "cache-control": "private, no-store",
        },
      });
    }
    const env = (globalThis as any).__env || (process as any).env;
    if (!env?.BUCKET) return Response.json({ error: "Armazenamento de arquivos n?o configurado." }, { status: 500 });
    const object = await env.BUCKET.get(file.objectKey);
    if (!object) return Response.json({ error: "Arquivo indispon?vel no armazenamento." }, { status: 404 });
    return new Response(object.body, {
      headers: {
        "content-type": file.contentType,
        "content-length": String(file.sizeBytes),
        "content-disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(file.fileName),
        "cache-control": "private, no-store",
      },
    });
  }

  const documents = await db.select().from(contractDocuments).where(and(
      eq(contractDocuments.companyId, companyId),
      eq(contractDocuments.contractId, contractId),
    )).orderBy(desc(contractDocuments.uploadedAt));
    return Response.json({ documents });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  let storedKey = "";
  const env = (globalThis as any).__env || (process as any).env;
  try {
    const form = await request.formData();
    const companyId = String(form.get("companyId") || "").trim();
    const contractId = String(form.get("contractId") || "").trim();
    const documentType = String(form.get("documentType") || "Outros documentos").trim();
    const externalUrl = String(form.get("externalUrl") || "").trim();
    const linkName = String(form.get("linkName") || "").trim();
    const entry = form.get("file");

    const access = await requirePermission(companyId, "contracts", "edit");
    if (!contractId) return Response.json({ error: "Contrato obrigat?rio." }, { status: 400 });

    const db = getDb();
    const [contract] = await db.select().from(contracts).where(and(
      eq(contracts.id, contractId),
      eq(contracts.companyId, companyId),
    )).limit(1);
    if (!contract) return Response.json({ error: "Contrato n?o encontrado nesta empresa." }, { status: 404 });

    const id = crypto.randomUUID();
    const uploadedAt = new Date().toISOString();

    if (externalUrl) {
      if (!/^https?:\/\//i.test(externalUrl)) {
        return Response.json({ error: "Informe um link v?lido come?ando com http:// ou https://." }, { status: 400 });
      }
      const cleanTitle = (linkName || externalUrl).replace(/[\\\u0000-\u001f]/g, "_").slice(0, 160);
      const row = {
        id,
        companyId,
        contractId,
        documentType,
        fileName: cleanTitle,
        objectKey: externalUrl,
        contentType: "text/uri-list",
        sizeBytes: externalUrl.length,
        uploadedBy: access.user.userId,
        uploadedAt,
      };
      await db.insert(contractDocuments).values(row);
      return Response.json({ document: row }, { status: 201 });
    }

    if (!(entry instanceof File) || entry.size === 0) {
      return Response.json({ error: "Selecione um arquivo (.pdf, .xlsx, .docx, .jpg, .png) ou informe um link externo." }, { status: 400 });
    }
    if (entry.size > MAX_FILE_BYTES) {
      return Response.json({ error: "O arquivo excede o limite de 20 MB." }, { status: 400 });
    }

    const cleanName = entry.name.replace(/[\\\u0000-\u001f]/g, "_").slice(0, 160) || "documento";
    const mimeType = entry.type || "application/octet-stream";

    if (env?.BUCKET && typeof env.BUCKET.put === "function") {
      const objectKey = "contracts/" + companyId + "/" + contractId + "/" + id + "-" + cleanName;
      storedKey = objectKey;
      await env.BUCKET.put(objectKey, entry.stream(), {
        httpMetadata: { contentType: mimeType },
        customMetadata: { companyId, contractId, documentType, uploadedBy: access.user.userId, uploadedAt },
      });
    } else {
      if (entry.size > 4 * 1024 * 1024) {
        return Response.json({ error: "Sem bucket R2 configurado, arquivos diretos s?o limitados a 4 MB. Use um link externo (Google Drive/OneDrive)." }, { status: 400 });
      }
      const bytes = Buffer.from(await entry.arrayBuffer());
      storedKey = `data:${mimeType};base64,${bytes.toString("base64")}`;
    }

    const row = {
      id,
      companyId,
      contractId,
      documentType,
      fileName: cleanName,
      objectKey: storedKey,
      contentType: mimeType,
      sizeBytes: entry.size,
      uploadedBy: access.user.userId,
      uploadedAt,
    };
    await db.insert(contractDocuments).values(row);
    return Response.json({ document: row }, { status: 201 });
  } catch (error) {
    if (storedKey && !storedKey.startsWith("data:") && !/^https?:\/\//i.test(storedKey) && env?.BUCKET) {
      await env.BUCKET.delete(storedKey).catch(() => undefined);
    }
    return apiError(error);
  }
}


export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const companyId = String(url.searchParams.get("companyId") || "").trim();
    const fileId = String(url.searchParams.get("fileId") || "").trim();
    const access = await requirePermission(companyId, "contracts", "edit");
    if (!fileId) return Response.json({ error: "Documento obrigat?rio." }, { status: 400 });

    const db = getDb();
    const [file] = await db.select().from(contractDocuments).where(and(
      eq(contractDocuments.id, fileId),
      eq(contractDocuments.companyId, companyId),
    )).limit(1);
    if (!file) return Response.json({ error: "Documento n?o encontrado." }, { status: 404 });

    const env = (globalThis as any).__env || (process as any).env;
    if (file.objectKey && !file.objectKey.startsWith("data:") && !/^https?:\/\//i.test(file.objectKey) && env?.BUCKET) {
      await env.BUCKET.delete(file.objectKey).catch(() => undefined);
    }

    await db.delete(contractDocuments).where(and(
      eq(contractDocuments.id, fileId),
      eq(contractDocuments.companyId, companyId),
    ));

    return Response.json({ ok: true, deletedBy: access.user.userId });
  } catch (error) {
    return apiError(error);
  }
}
