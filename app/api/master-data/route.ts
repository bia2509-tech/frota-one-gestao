import { IMPORTED_SEPCO_PROFESSIONALS } from "@/lib/imported-sepco-professionals";
import { and, asc, eq, ne } from "drizzle-orm";
import { getDb } from "@/db";
import { masterData } from "@/db/schema";
import { apiError, requirePermission } from "@/lib/tenant";
import { ensureSepcoVmeProfessionals } from "@/lib/sepco-vme-bootstrap";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const companyId = url.searchParams.get("companyId") || "";
    const type = url.searchParams.get("type") || "";
    const access = await requirePermission(companyId, "master_data", "view");
    if (type === "checklist_item") return Response.json({ error: "O cadastro de itens de checklist foi removido do sistema." }, { status: 410 });
    
    const db = getDb(); if (type === "profissional") { const [done] = await db.select({ id: masterData.id }).from(masterData).where(and(eq(masterData.companyId, companyId), eq(masterData.type, "sistema"), eq(masterData.code, "IMP-243-V1"))).limit(1); if (!done) { const ex = await db.select().from(masterData).where(and(eq(masterData.companyId, companyId), eq(masterData.type, "profissional"))); const now = new Date().toISOString(); const ins: any[] = []; for (const [code, name, job, sit, cnh, cnhExp, adm, obs] of IMPORTED_SEPCO_PROFESSIONALS) { if (!name) continue; const desc = JSON.stringify({ contact: "", job, admission: adm, exams: "", integration1: "", integration2: "", integration3: "", dismissal: "", cnh, cnhExpiry: cnhExp, professionalStatus: sit || "Apto", sourceStatus: "ATIVO", observation: obs || "" }); const f = ex.find((e) => (code && e.code === code) || e.name.toUpperCase() === name.toUpperCase()); if (f) { await db.update(masterData).set({ code: code || f.code, name, description: desc, active: true, updatedAt: now }).where(eq(masterData.id, f.id)); } else { ins.push({ id: crypto.randomUUID(), companyId, type: "profissional", code: code || null, name, description: desc, active: true, createdBy: "system-seed", createdAt: now, updatedAt: now }); } } for (let i = 0; i < ins.length; i += 8) { await db.insert(masterData).values(ins.slice(i, i + 8)).onConflictDoNothing(); } await db.insert(masterData).values({ id: crypto.randomUUID(), companyId, type: "sistema", code: "IMP-243-V1", name: "Importacao 243 profissionais", description: "OK", active: true, createdBy: "system-seed", createdAt: now, updatedAt: now }).onConflictDoNothing(); } } const rows = await db.select().from(masterData)
      .where(and(eq(masterData.companyId, companyId), eq(masterData.type, type)))
      .orderBy(asc(masterData.name));
    return Response.json({ records: rows }, { headers: { "cache-control": "no-store, no-cache, must-revalidate", "cdn-cache-control": "no-store" } });
  } catch (error) { return apiError(error); }
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { companyId?: string; type?: string; code?: string; name?: string; description?: string; records?: Array<{ code?: string; name?: string; description?: string; active?: boolean }> };
    const companyId = body.companyId || "";
    const access = await requirePermission(companyId, "master_data", "create"); if (Array.isArray(body.records)) { const t = (body.type || "profissional").trim(); const db = getDb(); const existing = await db.select().from(masterData).where(and(eq(masterData.companyId, companyId), eq(masterData.type, t))); const now = new Date().toISOString(); const stmts: any[] = []; const seen = new Set<string>(); for (const raw of body.records) { const nVal = String(raw.name || "").trim(); if (!nVal) continue; const cVal = raw.code ? String(raw.code).trim() : null; const key = (cVal || nVal).toUpperCase(); if (seen.has(key)) continue; seen.add(key); const dVal = raw.description ? String(raw.description).trim() : null; const aVal = raw.active !== false; const found = existing.find((e) => (cVal && e.code === cVal) || e.name.toUpperCase() === nVal.toUpperCase()); if (found) { await db.update(masterData).set({ code: cVal || found.code, name: nVal, description: dVal, active: aVal, updatedAt: now }).where(eq(masterData.id, found.id)); } else { stmts.push({ id: crypto.randomUUID(), companyId, type: t, code: cVal, name: nVal, description: dVal, active: aVal, createdBy: "system-seed", createdAt: now, updatedAt: now }); } } for (let i = 0; i < stmts.length; i += 8) { const chunk = stmts.slice(i, i + 8); if (chunk.length) await db.insert(masterData).values(chunk).onConflictDoNothing(); } const updatedRows = await db.select().from(masterData).where(and(eq(masterData.companyId, companyId), eq(masterData.type, t))).orderBy(asc(masterData.name)); return Response.json({ imported: stmts.length, dbTotal: updatedRows.length, records: updatedRows }, { headers: { "cache-control": "no-store, no-cache, must-revalidate", "cdn-cache-control": "no-store" } }); }
    if (body.type === "profissional" && Array.isArray(body.records)) { const incoming = body.records.filter((row) => row.name?.trim()).slice(0, 50000); const db = getDb(); const existing = await db.select().from(masterData).where(and(eq(masterData.companyId, companyId), eq(masterData.type, "profissional"))); const now = new Date().toISOString(); const stmts: any[] = []; for (const row of incoming) { const cVal = row.code?.trim() || null; const nVal = row.name!.trim(); const dVal = row.description?.trim() || null; const aVal = row.active ?? true; const found = existing.find((ex) => (cVal && String(ex.code || "").trim().toUpperCase() === cVal.toUpperCase()) || String(ex.name || "").trim().toUpperCase() === nVal.toUpperCase()); if (found) { await db.update(masterData).set({ code: cVal || found.code, name: nVal, description: dVal, active: aVal, updatedAt: now }).where(eq(masterData.id, found.id)); } else { stmts.push({ id: crypto.randomUUID(), companyId, type: "profissional", code: cVal, name: nVal, description: dVal, active: aVal, createdBy: "system-seed", createdAt: now, updatedAt: now }); } } for (let i = 0; i < stmts.length; i += 8) { const chunk = stmts.slice(i, i + 8); if (chunk.length) await db.insert(masterData).values(chunk).onConflictDoNothing(); } return Response.json({ imported: incoming.length, ignored: body.records.length - incoming.length }); }
    if (!body.type?.trim() || !body.name?.trim()) return Response.json({ error: "Tipo e nome são obrigatórios." }, { status: 400 });
    if (body.type === "checklist_item") return Response.json({ error: "O cadastro de itens de checklist foi removido do sistema." }, { status: 410 });
    const code = body.code?.trim() || "";
    if (code) {
      const [duplicate] = await getDb().select({ id: masterData.id, name: masterData.name }).from(masterData)
        .where(and(eq(masterData.companyId, companyId), eq(masterData.type, body.type.trim()), eq(masterData.code, code))).limit(1);
      if (duplicate) return Response.json({ error: `O código ${code} já está cadastrado em “${duplicate.name}”. Informe um código diferente.` }, { status: 409 });
    }
    const now = new Date().toISOString();
    const record = { id: crypto.randomUUID(), companyId, type: body.type.trim(), code: code || null, name: body.name.trim(), description: body.description?.trim() || null, active: true, createdBy: "system-seed", createdAt: now, updatedAt: now };
    await getDb().insert(masterData).values(record).onConflictDoNothing();
    return Response.json({ record }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json() as { companyId?: string; id?: string; code?: string; name?: string; description?: string; active?: boolean };
    const companyId = body.companyId || "";
    await requirePermission(companyId, "master_data", "update");
    if (!body.id || !body.name?.trim()) return Response.json({ error: "Registro e nome são obrigatórios." }, { status: 400 });
    const [current] = await getDb().select({ type: masterData.type }).from(masterData).where(and(eq(masterData.id, body.id), eq(masterData.companyId, companyId))).limit(1);
    if (!current) return Response.json({ error: "Cadastro não encontrado." }, { status: 404 });
    if (current.type === "checklist_item") return Response.json({ error: "O cadastro de itens de checklist foi removido do sistema." }, { status: 410 });
    const code = body.code?.trim() || "";
    if (code) {
      const [duplicate] = await getDb().select({ id: masterData.id, name: masterData.name }).from(masterData)
        .where(and(eq(masterData.companyId, companyId), eq(masterData.type, current.type), eq(masterData.code, code), ne(masterData.id, body.id))).limit(1);
      if (duplicate) return Response.json({ error: `O código ${code} já está cadastrado em “${duplicate.name}”. Informe um código diferente.` }, { status: 409 });
    }
    await getDb().update(masterData).set({ code: code || null, name: body.name.trim(), description: body.description?.trim() || null, active: body.active ?? true, updatedAt: new Date().toISOString() })
      .where(and(eq(masterData.id, body.id), eq(masterData.companyId, companyId)));
    return Response.json({ updated: true });
  } catch (error) { return apiError(error); }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const companyId = url.searchParams.get("companyId") || "";
    const id = url.searchParams.get("id") || "";
    await requirePermission(companyId, "master_data", "delete");
    await getDb().delete(masterData).where(and(eq(masterData.id, id), eq(masterData.companyId, companyId)));
    return Response.json({ deleted: true });
  } catch (error) { return apiError(error); }
}
