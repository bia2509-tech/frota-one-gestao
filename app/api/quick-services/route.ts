import { and, desc, eq, max } from "drizzle-orm";
import { getDb } from "@/db";
import { equipment, quickServiceEntries } from "@/db/schema";
import { apiError, requirePermission } from "@/lib/tenant";

function normalizeKey(v: unknown) {
  return String(v ?? "").trim().replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
}

function toNumber(v: unknown, fallback = 0) {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const s = String(v ?? "").trim().replace(/\./g, "").replace(",", ".");
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId") || "";
    await requirePermission(companyId, "maintenance", "view");
    const db = getDb();
    const rows = await db
      .select({
        entry: quickServiceEntries,
        fleetNumber: equipment.fleetNumber,
        plate: equipment.plate,
        equipmentDescription: equipment.description,
      })
      .from(quickServiceEntries)
      .leftJoin(equipment, eq(quickServiceEntries.equipmentId, equipment.id))
      .where(eq(quickServiceEntries.companyId, companyId))
      .orderBy(desc(quickServiceEntries.entryDate), desc(quickServiceEntries.systemNumber));

    return Response.json({
      entries: rows.map((r) => ({
        ...r.entry,
        fleetNumber: r.fleetNumber || "",
        plate: r.plate || "",
        equipmentDescription: r.equipmentDescription || "",
      })),
    });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as any;
    const companyId = body.companyId || "";
    const session = await requirePermission(companyId, "maintenance", "create");
    const db = getDb();

    const equipList = await db
      .select({
        id: equipment.id,
        fleetNumber: equipment.fleetNumber,
        plate: equipment.plate,
      })
      .from(equipment)
      .where(eq(equipment.companyId, companyId));

    const byId = new Map<string, string>();
    const byFleet = new Map<string, string>();
    const byPlate = new Map<string, string>();
    for (const eqItem of equipList) {
      byId.set(eqItem.id, eqItem.id);
      if (eqItem.fleetNumber) {
        byFleet.set(String(eqItem.fleetNumber).trim().toUpperCase(), eqItem.id);
        byFleet.set(normalizeKey(eqItem.fleetNumber), eqItem.id);
      }
      if (eqItem.plate) {
        byPlate.set(normalizeKey(eqItem.plate), eqItem.id);
      }
    }

    const [{ maxNum }] = await db
      .select({ maxNum: max(quickServiceEntries.systemNumber) })
      .from(quickServiceEntries)
      .where(eq(quickServiceEntries.companyId, companyId));
    let nextSystemNumber = Number(maxNum || 0) + 1;

    const rawItems: any[] = Array.isArray(body.entries) ? body.entries : [body];
    const isBatch = Array.isArray(body.entries);
    const errors: Array<{ row: number; error: string }> = [];
    let inserted = 0;

    for (let i = 0; i < rawItems.length; i++) {
      const item = rawItems[i] || {};
      let resolvedEquipmentId = item.equipmentId ? byId.get(String(item.equipmentId)) || "" : "";
      if (!resolvedEquipmentId && item.fleetNumber) {
        const rawF = String(item.fleetNumber).trim().toUpperCase();
        resolvedEquipmentId = byFleet.get(rawF) || byFleet.get(normalizeKey(rawF)) || "";
      }
      if (!resolvedEquipmentId && item.plate) {
        resolvedEquipmentId = byPlate.get(normalizeKey(item.plate)) || "";
      }
      if (!resolvedEquipmentId && item.fleetNumber) {
        resolvedEquipmentId = byPlate.get(normalizeKey(item.fleetNumber)) || "";
      }

      if (!resolvedEquipmentId) {
        errors.push({
          row: i + 1,
          error: `Equipamento não encontrado (${item.fleetNumber || item.plate || "sem ID/placa"})`,
        });
        continue;
      }

      const qty = Math.max(0.001, toNumber(item.quantity ?? (item.quantityMilli ? Number(item.quantityMilli) / 1000 : 1), 1));
      const quantityMilli = Math.round(qty * 1000);
      const unitPriceCents =
        item.unitPriceCents !== undefined
          ? Math.round(toNumber(item.unitPriceCents, 0))
          : Math.round(toNumber(item.unitPrice, 0) * 100);
      const totalCents =
        item.totalCents !== undefined
          ? Math.round(toNumber(item.totalCents, 0))
          : Math.round((quantityMilli / 1000) * unitPriceCents);

      const entryDate = String(item.entryDate || new Date().toISOString().slice(0, 10)).slice(0, 10);
      const category = String(item.category || "borracharia").trim() || "borracharia";
      const serviceDescription =
        String(item.serviceDescription || item.description || "Serviço rápido").trim() || "Serviço rápido";

      if (item.id && !isBatch) {
        await db
          .update(quickServiceEntries)
          .set({
            equipmentId: resolvedEquipmentId,
            entryDate,
            category,
            serviceDescription,
            supplierName: item.supplierName ? String(item.supplierName).trim() : null,
            driverName: item.driverName ? String(item.driverName).trim() : null,
            quantityMilli,
            unitPriceCents,
            totalCents,
            kilometer: item.kilometer ? Math.round(toNumber(item.kilometer)) : null,
            hourmeter: item.hourmeter ? Math.round(toNumber(item.hourmeter)) : null,
            costCenter: item.costCenter ? String(item.costCenter).trim() : null,
            requisitionNumber: item.requisitionNumber ? String(item.requisitionNumber).trim() : null,
            paymentResponsibility: item.paymentResponsibility === "lessor" ? "lessor" : "company",
            invoiceNumber: item.invoiceNumber ? String(item.invoiceNumber).trim() : null,
            status: item.status === "cancelled" ? "cancelled" : item.status === "draft" ? "draft" : "confirmed",
            observation: item.observation ? String(item.observation).trim() : null,
          })
          .where(and(eq(quickServiceEntries.id, String(item.id)), eq(quickServiceEntries.companyId, companyId)));
        inserted++;
        continue;
      }

      await db.insert(quickServiceEntries).values({
        id: crypto.randomUUID(),
        companyId,
        equipmentId: resolvedEquipmentId,
        systemNumber: nextSystemNumber++,
        entryDate,
        category,
        serviceDescription,
        supplierName: item.supplierName ? String(item.supplierName).trim() : null,
        driverName: item.driverName ? String(item.driverName).trim() : null,
        quantityMilli,
        unitPriceCents,
        totalCents,
        kilometer: item.kilometer ? Math.round(toNumber(item.kilometer)) : null,
        hourmeter: item.hourmeter ? Math.round(toNumber(item.hourmeter)) : null,
        costCenter: item.costCenter ? String(item.costCenter).trim() : null,
        requisitionNumber: item.requisitionNumber ? String(item.requisitionNumber).trim() : null,
        paymentResponsibility: item.paymentResponsibility === "lessor" ? "lessor" : "company",
        invoiceNumber: item.invoiceNumber ? String(item.invoiceNumber).trim() : null,
        status: item.status === "cancelled" ? "cancelled" : item.status === "draft" ? "draft" : "confirmed",
        source: isBatch || item.source === "spreadsheet" ? "spreadsheet" : "manual",
        importFileName: item.importFileName ? String(item.importFileName).trim() : null,
        observation: item.observation ? String(item.observation).trim() : null,
        createdBy: (session as any)?.userId || (session as any)?.email || "admin",
        createdAt: new Date().toISOString(),
      });
      inserted++;
    }

    if (!isBatch && inserted === 0) {
      return Response.json({ error: errors[0]?.error || "Não foi possível salvar o serviço rápido." }, { status: 400 });
    }

    return Response.json({ inserted, errors }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId") || "";
    const id = searchParams.get("id") || "";
    await requirePermission(companyId, "maintenance", "delete");
    if (!id) return Response.json({ error: "Registro não informado." }, { status: 400 });
    const db = getDb();
    await db
      .delete(quickServiceEntries)
      .where(and(eq(quickServiceEntries.id, id), eq(quickServiceEntries.companyId, companyId)));
    return Response.json({ deleted: true });
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const companyId = String(body.companyId || "");
    const id = String(body.id || "");
    const form = body.form && typeof body.form === "object" ? body.form : body;
    await requirePermission(companyId, "maintenance", "edit");
    if (!id) return Response.json({ error: "Registro não informado." }, { status: 400 });
    if (!String(form.equipmentId || "").trim()) return Response.json({ error: "Equipamento/frota obrigatório." }, { status: 400 });
    const db = getDb();
    const quantityMilli = Math.max(1, Math.round(toNumber(form.quantity ?? 1) * 1000));
    const unitPriceCents = Math.max(0, Math.round(toNumber(form.unitPrice ?? 0) * 100));
    const totalCents = Math.round((quantityMilli / 1000) * unitPriceCents);
    await db
      .update(quickServiceEntries)
      .set({
        entryDate: String(form.entryDate || "").slice(0, 10),
        equipmentId: form.equipmentId ? String(form.equipmentId) : null,
        fleetNumber: form.fleetNumber ? String(form.fleetNumber).trim() : null,
        plate: form.plate ? String(form.plate).trim() : null,
        category: String(form.category || "Outro serviço recorrente").trim(),
        serviceDescription: String(form.serviceDescription || "").trim(),
        supplierName: form.supplierName ? String(form.supplierName).trim() : null,
        driverName: form.driverName ? String(form.driverName).trim() : null,
        quantityMilli,
        unitPriceCents,
        totalCents,
        kilometer: form.kilometer !== "" && form.kilometer != null ? Math.round(toNumber(form.kilometer)) : null,
        hourmeter: form.hourmeter !== "" && form.hourmeter != null ? Math.round(toNumber(form.hourmeter)) : null,
        costCenter: form.costCenter ? String(form.costCenter).trim() : null,
        requisitionNumber: form.requisitionNumber ? String(form.requisitionNumber).trim() : null,
        paymentResponsibility: form.paymentResponsibility === "lessor" ? "lessor" : "company",
        invoiceNumber: form.invoiceNumber ? String(form.invoiceNumber).trim() : null,
        observation: form.observation ? String(form.observation).trim() : null,
        status: form.status === "cancelled" ? "cancelled" : "confirmed",
      })
      .where(and(eq(quickServiceEntries.id, id), eq(quickServiceEntries.companyId, companyId)));
    return Response.json({ updated: true, entries: [{ id }] });
  } catch (error) {
    return apiError(error);
  }
}
