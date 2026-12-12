import { and, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  auditLog,
  equipment,
  fiscalCreditNotes,
  fuelConvoySequences,
  fuelConvoys,
  fuelEntries,
  fuelStockMovements,
  masterData,
  suppliers,
} from "@/db/schema";
import { apiError, requirePermission } from "@/lib/tenant";

const isDate = (value: unknown): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
const isComboio = (row: { equipmentType?: string | null; description?: string | null }) =>
  /COMBOIO/i.test(`${row.equipmentType || ""} ${row.description || ""}`);

async function nextConvoyNumber(companyId: string) {
  const [sequence] = await getDb().insert(fuelConvoySequences)
    .values({ companyId, lastNumber: 1 })
    .onConflictDoUpdate({
      target: fuelConvoySequences.companyId,
      set: { lastNumber: sql`${fuelConvoySequences.lastNumber} + 1` },
    })
    .returning({ lastNumber: fuelConvoySequences.lastNumber });
  return String(sequence?.lastNumber || 1).padStart(4, "0");
}

async function createOrGetConvoy(input: {
  companyId: string; equipmentId: string; maintenanceLocationId?: string | null;
  maintenanceLocation?: string | null; costCenter?: string | null; supplierId?: string | null;
  capacityMilli?: number; openingBalanceMilli?: number; userId: string;
}) {
  const db = getDb();
try { await db.run(sql`ALTER TABLE fuel_convoys ADD COLUMN product_type TEXT`); } catch {}
try { await db.run(sql`DROP TRIGGER IF EXISTS fuel_stock_movement_guard`); } catch {}
try {
    await db.run(sql`UPDATE fuel_convoys SET convoy_number = COALESCE((SELECT e.fleet_number FROM equipment e WHERE e.id = fuel_convoys.equipment_id), convoy_number) WHERE company_id = ${companyId}`);
    await db.run(sql`UPDATE fuel_entries SET station = 'Comboio ' || COALESCE((SELECT e.fleet_number FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id), '') WHERE company_id = ${companyId} AND fuel_convoy_id IS NOT NULL AND EXISTS (SELECT 1 FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id AND e.fleet_number IS NOT NULL)`);
  } catch {}
  const [existing] = await db.select().from(fuelConvoys)
    .where(and(eq(fuelConvoys.companyId, input.companyId), eq(fuelConvoys.equipmentId, input.equipmentId))).limit(1);
  if (existing) return existing;
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(), companyId: input.companyId, equipmentId: input.equipmentId,
    convoyNumber: String(input.fleetNumber || "").trim() || await nextConvoyNumber(input.companyId),
    maintenanceLocationId: input.maintenanceLocationId || null,
    maintenanceLocation: input.maintenanceLocation || null, costCenter: input.costCenter || null,
    supplierId: input.supplierId || null, capacityMilli: input.capacityMilli || 0,
    openingBalanceMilli: input.openingBalanceMilli || 0, status: "active" as const,
    createdBy: input.userId, createdAt: now, updatedAt: now,
  };
  try {
    await db.insert(fuelConvoys).values(record);
    return record;
  } catch {
    const [concurrent] = await db.select().from(fuelConvoys)
      .where(and(eq(fuelConvoys.companyId, input.companyId), eq(fuelConvoys.equipmentId, input.equipmentId))).limit(1);
    if (concurrent) return concurrent;
    throw new Error("Não foi possível registrar o comboio. Tente novamente.");
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const companyId = url.searchParams.get("companyId") || "";
    await requirePermission(companyId, url.searchParams.get("mode") === "credits" ? "invoices" : "fuel", "view");
    const db = getDb();
try { await db.run(sql`ALTER TABLE fuel_convoys ADD COLUMN product_type TEXT`); } catch {}
try { await db.run(sql`DROP TRIGGER IF EXISTS fuel_stock_movement_guard`); } catch {}
try {
    await db.run(sql`UPDATE fuel_convoys SET convoy_number = COALESCE((SELECT e.fleet_number FROM equipment e WHERE e.id = fuel_convoys.equipment_id), convoy_number) WHERE company_id = ${companyId}`);
    await db.run(sql`UPDATE fuel_entries SET station = 'Comboio ' || COALESCE((SELECT e.fleet_number FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id), '') WHERE company_id = ${companyId} AND fuel_convoy_id IS NOT NULL AND EXISTS (SELECT 1 FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id AND e.fleet_number IS NOT NULL)`);
  } catch {}
    const eqAll = await db.select().from(equipment).where(eq(equipment.companyId, companyId)); const existingConvoys = await db.select().from(fuelConvoys).where(eq(fuelConvoys.companyId, companyId)); const existingEqIds = new Set(existingConvoys.map((c) => c.equipmentId)); let nextSeq = existingConvoys.length + 1; for (const eqItem of eqAll) { if (!existingEqIds.has(eqItem.id) && /COMBOIO|\bCOMB[-\s]?\d/i.test(`${eqItem.fleetNumber || ""} ${eqItem.equipmentType || ""} ${eqItem.description || ""}`)) { try { await db.insert(fuelConvoys).values({ id: crypto.randomUUID(), companyId, equipmentId: eqItem.id, convoyNumber: String(eqItem.fleetNumber || "").trim() || String(nextSeq++).padStart(4, "0"), maintenanceLocationId: null, maintenanceLocation: null, costCenter: eqItem.costCenter || eqItem.projectName || null, supplierId: null, capacityMilli: 6000000, openingBalanceMilli: 0, status: "active" }); } catch {} } }
    const [convoyRows, movementTotals, credits, history] = await Promise.all([
      db.select({
        id: fuelConvoys.id, equipmentId: fuelConvoys.equipmentId, convoyNumber: fuelConvoys.convoyNumber,
        maintenanceLocationId: fuelConvoys.maintenanceLocationId, maintenanceLocation: fuelConvoys.maintenanceLocation,
        costCenter: fuelConvoys.costCenter, supplierId: fuelConvoys.supplierId, capacityMilli: fuelConvoys.capacityMilli,
        openingBalanceMilli: fuelConvoys.openingBalanceMilli, productType: sql<string | null>`fuel_convoys.product_type`, status: fuelConvoys.status,
        fleetNumber: equipment.fleetNumber, plate: equipment.plate, description: equipment.description,
        supplierName: suppliers.name,
      }).from(fuelConvoys)
        .innerJoin(equipment, eq(fuelConvoys.equipmentId, equipment.id))
        .leftJoin(suppliers, eq(fuelConvoys.supplierId, suppliers.id))
        .where(eq(fuelConvoys.companyId, companyId)).orderBy(fuelConvoys.convoyNumber),
      db.select({
        convoyId: fuelStockMovements.convoyId,
        deltaMilli: sql<number>`coalesce(sum(${fuelStockMovements.deltaMilli}), 0)`,
        valueCents: sql<number>`coalesce(sum(case when ${fuelStockMovements.movementType} = 'receipt' then ${fuelStockMovements.totalCents} when ${fuelStockMovements.movementType} = 'distribution' then -${fuelStockMovements.totalCents} else 0 end), 0)`,
      }).from(fuelStockMovements).where(eq(fuelStockMovements.companyId, companyId)).groupBy(fuelStockMovements.convoyId),
      db.select({
        id: fiscalCreditNotes.id, supplierId: fiscalCreditNotes.supplierId, supplierName: suppliers.name,
        creditNumber: fiscalCreditNotes.creditNumber, issueDate: fiscalCreditNotes.issueDate,
        originalCents: fiscalCreditNotes.originalCents, remainingCents: fiscalCreditNotes.remainingCents,
      }).from(fiscalCreditNotes).innerJoin(suppliers, eq(fiscalCreditNotes.supplierId, suppliers.id))
        .where(and(eq(fiscalCreditNotes.companyId, companyId), eq(fiscalCreditNotes.status, "available"))),
      db.select({
        id: fuelStockMovements.id, convoyId: fuelStockMovements.convoyId,
        convoyNumber: fuelConvoys.convoyNumber, movementType: fuelStockMovements.movementType,
        movementDate: fuelStockMovements.movementDate, quantityMilli: fuelStockMovements.quantityMilli,
        deltaMilli: fuelStockMovements.deltaMilli, totalCents: fuelStockMovements.totalCents,
        supplierName: suppliers.name, destinationEquipment: equipment.fleetNumber,
        observation: fuelStockMovements.observation, externalDestination: sql<string | null>`(SELECT COALESCE(fe.external_asset_type || COALESCE(' - ' || fe.external_identifier, ''), fe.external_description) FROM fuel_entries fe WHERE fe.id = fuel_stock_movements.fuel_entry_id)`,
      }).from(fuelStockMovements).innerJoin(fuelConvoys, eq(fuelStockMovements.convoyId, fuelConvoys.id))
        .leftJoin(suppliers, eq(fuelStockMovements.supplierId, suppliers.id))
        .leftJoin(equipment, eq(fuelStockMovements.destinationEquipmentId, equipment.id))
        .where(eq(fuelStockMovements.companyId, companyId)).orderBy(desc(fuelStockMovements.createdAt)).limit(200),
    ]);
    const totals = new Map(movementTotals.map((row) => [row.convoyId, row]));
    const convoys = convoyRows.map((row) => {
      const movement = totals.get(row.id);
      const balanceMilli = row.openingBalanceMilli + Number(movement?.deltaMilli || 0);
      const percent = row.capacityMilli > 0 ? balanceMilli / row.capacityMilli * 100 : 0;
      return { ...row, balanceMilli, stockValueCents: Math.max(0, Number(movement?.valueCents || 0)), percent };
    });
    return Response.json({ convoys, credits, history });
  } catch (error) { return apiError(error); }
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      companyId?: string; action?: string; equipmentId?: string; maintenanceLocationId?: string;
      costCenter?: string; supplierId?: string; capacity?: number; openingBalance?: number;
      creditNumber?: string; issueDate?: string; originalAmount?: number; fiscalInvoiceId?: string;
      convoyId?: string; quantity?: number; movementDate?: string; destinationEquipmentId?: string;
      observation?: string; delta?: number; referenceKey?: string; productType?: string; assetKind?: string; externalAssetType?: string; externalIdentifier?: string; externalCompanyName?: string; externalDescription?: string;
    };
    const companyId = body.companyId || "";
    const action = body.action || "";
    const db = getDb();
try { await db.run(sql`ALTER TABLE fuel_convoys ADD COLUMN product_type TEXT`); } catch {}
try { await db.run(sql`DROP TRIGGER IF EXISTS fuel_stock_movement_guard`); } catch {}
try {
    await db.run(sql`UPDATE fuel_convoys SET convoy_number = COALESCE((SELECT e.fleet_number FROM equipment e WHERE e.id = fuel_convoys.equipment_id), convoy_number) WHERE company_id = ${companyId}`);
    await db.run(sql`UPDATE fuel_entries SET station = 'Comboio ' || COALESCE((SELECT e.fleet_number FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id), '') WHERE company_id = ${companyId} AND fuel_convoy_id IS NOT NULL AND EXISTS (SELECT 1 FROM fuel_convoys fc JOIN equipment e ON e.id = fc.equipment_id WHERE fc.id = fuel_entries.fuel_convoy_id AND e.fleet_number IS NOT NULL)`);
  } catch {}

    if (action === "update-credit") {
        const access = await requirePermission(companyId, "invoices", "update");
        if (!body.creditId || !body.supplierId || !body.creditNumber?.trim() || !isDate(body.issueDate) || !(Number(body.originalAmount) > 0))
          return Response.json({ error: "Dados obrigatórios inválidos para editar a nota de crédito." }, { status: 400 });
        const [existing] = await db.select().from(fiscalCreditNotes).where(and(eq(fiscalCreditNotes.id, body.creditId), eq(fiscalCreditNotes.companyId, companyId))).limit(1);
        if (!existing) return Response.json({ error: "Nota de crédito não encontrada." }, { status: 404 });
        const usedCents = Math.max(0, Number(existing.originalCents || 0) - Number(existing.remainingCents || 0));
        const newOriginalCents = Math.round(Number(body.originalAmount) * 100);
        if (newOriginalCents < usedCents)
          return Response.json({ error: `O valor original não pode ser menor que o valor já utilizado (${(usedCents / 100).toFixed(2)}).` }, { status: 400 });
        const newRemainingCents = newOriginalCents - usedCents;
        const updated = {
          supplierId: body.supplierId,
          fiscalInvoiceId: body.fiscalInvoiceId || existing.fiscalInvoiceId || null,
          creditNumber: body.creditNumber.trim(),
          issueDate: body.issueDate,
          originalCents: newOriginalCents,
          remainingCents: newRemainingCents,
          status: newRemainingCents > 0 ? ("available" as const) : ("exhausted" as const),
        };
        await db.update(fiscalCreditNotes).set(updated).where(and(eq(fiscalCreditNotes.id, existing.id), eq(fiscalCreditNotes.companyId, companyId)));
        return Response.json({ credit: { ...existing, ...updated } });
      }

    if (action === "register-credit") {
      const access = await requirePermission(companyId, "invoices", "create");
      if (!body.supplierId || !body.creditNumber?.trim() || !isDate(body.issueDate) || !(Number(body.originalAmount) > 0))
        return Response.json({ error: "Fornecedor, número, data e valor original do crédito são obrigatórios." }, { status: 400 });
      const [supplier] = await db.select({ id: suppliers.id }).from(suppliers)
        .where(and(eq(suppliers.id, body.supplierId), eq(suppliers.companyId, companyId))).limit(1);
      if (!supplier) return Response.json({ error: "O fornecedor do crédito não pertence à empresa selecionada." }, { status: 400 });
      const credit = { id: crypto.randomUUID(), companyId, supplierId: supplier.id,
        fiscalInvoiceId: body.fiscalInvoiceId || null, creditNumber: body.creditNumber.trim(), issueDate: body.issueDate,
        originalCents: Math.round(Number(body.originalAmount) * 100), remainingCents: Math.round(Number(body.originalAmount) * 100),
        status: "available" as const, createdBy: access.user.userId, createdAt: new Date().toISOString() };
      try { await db.insert(fiscalCreditNotes).values(credit); }
      catch { return Response.json({ error: "Já existe um crédito com esse fornecedor, número e data." }, { status: 409 }); }
      return Response.json({ credit }, { status: 201 });
    }

    if (action === "configure-convoy") {
      const access = await requirePermission(companyId, "fuel", "update");
      if (!body.equipmentId || !body.maintenanceLocationId || !(Number(body.capacity) > 0) || Number(body.openingBalance || 0) < 0)
        return Response.json({ error: "Comboio, local e capacidade válida são obrigatórios." }, { status: 400 });
      const [asset] = await db.select().from(equipment).where(and(eq(equipment.id, body.equipmentId), eq(equipment.companyId, companyId))).limit(1);
      if (!asset || !isComboio(asset)) return Response.json({ error: "Selecione um equipamento cadastrado como comboio." }, { status: 400 });
      const [location] = await db.select().from(masterData).where(and(eq(masterData.id, body.maintenanceLocationId), eq(masterData.companyId, companyId), eq(masterData.type, "local_manutencao"), eq(masterData.active, true))).limit(1);
      if (!location) return Response.json({ error: "O local de manutenção não pertence à lista ativa da empresa." }, { status: 400 });
      const capacityMilli = Math.round(Number(body.capacity) * 1000), openingBalanceMilli = Math.round(Number(body.openingBalance || 0) * 1000);
      
      const [existing] = await db.select().from(fuelConvoys).where(and(eq(fuelConvoys.companyId, companyId), eq(fuelConvoys.equipmentId, asset.id))).limit(1);
      if (existing) {
        const [movement] = await db.select({ id: fuelStockMovements.id }).from(fuelStockMovements).where(and(eq(fuelStockMovements.companyId, companyId), eq(fuelStockMovements.convoyId, existing.id))).limit(1);
        const updated = { ...existing, maintenanceLocationId: location.id, maintenanceLocation: location.name, costCenter: body.costCenter?.trim() || asset.costCenter || asset.projectName || null, supplierId: body.supplierId || null, capacityMilli, openingBalanceMilli: movement ? existing.openingBalanceMilli : openingBalanceMilli, convoyNumber: String(asset.fleetNumber || existing.convoyNumber), updatedAt: new Date().toISOString() };
        await db.update(fuelConvoys).set(updated).where(and(eq(fuelConvoys.id, existing.id), eq(fuelConvoys.companyId, companyId)));
if (body.productType !== undefined) { const pt = String(body.productType || '').trim() || null; try { await db.run(sql`UPDATE fuel_convoys SET product_type = ${pt} WHERE id = ${existing.id}`); } catch {} }
        return Response.json({ convoy: { ...updated, fleetNumber: asset.fleetNumber, plate: asset.plate, description: asset.description } });
      }
      const convoy = await createOrGetConvoy({ companyId, equipmentId: asset.id, fleetNumber: asset.fleetNumber, maintenanceLocationId: location.id, maintenanceLocation: location.name, costCenter: body.costCenter?.trim() || asset.costCenter || asset.projectName || null, supplierId: body.supplierId || null, capacityMilli, openingBalanceMilli, userId: access.user.userId } as any);
if (body.productType !== undefined) { const pt = String(body.productType || '').trim() || null; try { await db.run(sql`UPDATE fuel_convoys SET product_type = ${pt} WHERE id = ${convoy.id}`); } catch {} }
      return Response.json({ convoy }, { status: 201 });
    }

    if (action === "distribution" || action === "adjustment") {
      const access = await requirePermission(companyId, "fuel", action === "distribution" ? "create" : "update");
      if (!body.convoyId || !isDate(body.movementDate)) return Response.json({ error: "Comboio e data são obrigatórios." }, { status: 400 });
      const [convoy] = await db.select().from(fuelConvoys).where(and(eq(fuelConvoys.id, body.convoyId), eq(fuelConvoys.companyId, companyId), eq(fuelConvoys.status, "active"))).limit(1);
      const [convoyAsset] = convoy?.equipmentId ? await db.select({ fleetNumber: equipment.fleetNumber }).from(equipment).where(eq(equipment.id, convoy.equipmentId)).limit(1) : [];
      if (!convoy) return Response.json({ error: "Comboio ativo não encontrado." }, { status: 404 });
      const [balanceRow] = await db.select({ value: sql<number>`coalesce(sum(${fuelStockMovements.deltaMilli}), 0)` }).from(fuelStockMovements).where(and(eq(fuelStockMovements.companyId, companyId), eq(fuelStockMovements.convoyId, convoy.id)));
      const balance = convoy.openingBalanceMilli + Number(balanceRow?.value || 0);
      const quantityMilli = Math.round(Math.abs(Number(body.quantity || body.delta || 0)) * 1000);
      if (!quantityMilli) return Response.json({ error: "Informe uma quantidade maior que zero." }, { status: 400 });
      const deltaMilli = action === "distribution" ? -quantityMilli : Math.round(Number(body.delta) * 1000);
      if (action === "adjustment" && !body.observation?.trim()) return Response.json({ error: "Informe o motivo do ajuste autorizado." }, { status: 400 });
      // saldo negativo liberado
      try { await db.run(sql`DROP TRIGGER IF EXISTS fuel_stock_movement_guard`); } catch {}
      const movementId = crypto.randomUUID(), now = new Date().toISOString();
      let destination: typeof equipment.$inferSelect | undefined;
      let fuelEntry: typeof fuelEntries.$inferInsert | undefined;
      if (action === "distribution") {
        const isExternal = body.assetKind === "external";
        if (!isExternal) {
          if (!body.destinationEquipmentId) return Response.json({ error: "Selecione o equipamento de destino." }, { status: 400 });
          [destination] = await db.select().from(equipment).where(and(eq(equipment.id, body.destinationEquipmentId), eq(equipment.companyId, companyId))).limit(1);
          if (!destination) return Response.json({ error: "Equipamento de destino não pertence à empresa." }, { status: 400 });
        } else if (!String(body.externalAssetType || "").trim() && !String(body.externalDescription || "").trim()) {
          return Response.json({ error: "Informe o tipo ou descrição do terceiro / equipamento menor." }, { status: 400 });
        }
        const [convoyProdRow] = await db.select({ productType: sql<string | null>`product_type` }).from(fuelConvoys).where(eq(fuelConvoys.id, convoy.id)).limit(1);
        const convoyProduct = String(body.productType || convoyProdRow?.productType || "COMBUSTÍVEL").trim();
        const [valueRow] = await db.select({ value: sql<number>`coalesce(sum(case when ${fuelStockMovements.movementType} = 'receipt' then ${fuelStockMovements.totalCents} when ${fuelStockMovements.movementType} = 'distribution' then -${fuelStockMovements.totalCents} else 0 end), 0)` }).from(fuelStockMovements).where(and(eq(fuelStockMovements.companyId, companyId), eq(fuelStockMovements.convoyId, convoy.id)));
        const remainingValue = Math.max(0, Number(valueRow?.value || 0));
        const unitPriceMilli = balance > 0 ? Math.round((remainingValue * 10000) / balance) : 0;
        const totalCents = Math.round((quantityMilli * unitPriceMilli) / 10000);
        const [sequence] = await db.select({ value: sql<number>`coalesce(max(${fuelEntries.systemNumber}), 0)` }).from(fuelEntries).where(eq(fuelEntries.companyId, companyId));
        const meterNum = body.meterValue != null && String(body.meterValue).trim() !== "" ? Number(String(body.meterValue).replace(",", ".")) : null;
        const isKm = destination ? !/km|od[oô]metro|ve[ií]culo|caminh|pickup|strada|hilux|car/i.test(String(destination.meterType || destination.equipmentType || "")) : false;
        fuelEntry = {
          id: crypto.randomUUID(), companyId,
          equipmentId: destination ? destination.id : null,
          externalIdentifier: isExternal ? (String(body.externalIdentifier || "").trim() || null) : null,
          externalAssetType: isExternal ? (String(body.externalAssetType || "").trim() || "Terceiro / Apoio") : null,
          externalCompanyName: isExternal ? (String(body.externalCompanyName || "").trim() || null) : null,
          externalDescription: isExternal ? (String(body.externalDescription || "").trim() || null) : null,
          systemNumber: Number(sequence?.value || 0) + 1, entryDate: body.movementDate, rn: null,
          station: `Comboio ${convoyAsset?.fleetNumber || convoy.convoyNumber}`, maintenanceLocation: convoy.maintenanceLocation, driverName: null,
          product: convoyProduct, productCode: null, litersMilli: quantityMilli, unitPriceMilli, totalCents,
          kilometer: destination && meterNum != null && isKm ? meterNum : null,
          hourmeter: destination && meterNum != null && !isKm ? meterNum : null,
          status: "confirmed", source: "manual", importFileName: null, entryTime: null, requisitionCoupon: null,
          supplierId: convoy.supplierId, invoiceId: null, fuelConvoyId: convoy.id,
          costCenter: destination ? (destination.costCenter || destination.projectName || convoy.costCenter) : convoy.costCenter,
          receiptObjectKey: null, originalExternalId: null, sourceFingerprint: body.referenceKey || null,
          transactionType: "distribution", createdBy: access.user.userId, createdAt: now
        };
      }
      const movement = { id: movementId, companyId, convoyId: convoy.id, movementType: action === "distribution" ? "distribution" as const : "adjustment" as const, movementDate: body.movementDate, quantityMilli, deltaMilli, unitPriceMilli: fuelEntry?.unitPriceMilli || 0, totalCents: fuelEntry?.totalCents || 0, supplierId: fuelEntry?.supplierId || convoy.supplierId, invoiceId: null, invoiceItemId: null, fuelEntryId: fuelEntry?.id || null, destinationEquipmentId: destination?.id || null, maintenanceLocation: convoy.maintenanceLocation, costCenter: convoy.costCenter, referenceKey: body.referenceKey?.trim() || null, observation: [body.meterValue != null && String(body.meterValue).trim() !== "" ? "HO/KM: " + String(body.meterValue).trim() : "", body.observation?.trim() || ""].filter(Boolean).join(" | ") || null, createdBy: access.user.userId, createdAt: now };
      for (const col of ["requisition_photo_object_key", "coupon_photo_object_key"]) { try { await db.run(sql.raw(`ALTER TABLE fuel_entries ADD COLUMN ${col} TEXT`)); } catch {} } try { await db.batch([...(fuelEntry ? [db.insert(fuelEntries).values(fuelEntry)] : []), db.insert(fuelStockMovements).values(movement)] as [any, ...any[]]); } catch (error) { const msg = error instanceof Error ? error.message : String(error); if (/UNIQUE constraint/i.test(msg)) return Response.json({ error: "Esta movimentação já foi registrada." }, { status: 409 }); return Response.json({ error: `Não foi possível registrar a distribuição (${msg}).` }, { status: 400 }); }
      await db.insert(auditLog).values({ id: crypto.randomUUID(), companyId, userId: access.user.userId, action: action === "distribution" ? "fuel.convoy.distribution" : "fuel.convoy.adjustment", entity: "fuel_convoy", entityId: convoy.id, createdAt: now });
      return Response.json({ movement, fuelEntry }, { status: 201 });
    }

    if (action === "receipt") {
      const access = await requirePermission(companyId, "fuel", "create");
      const qty = Number(body.quantity || 0);
      if (!body.convoyId || !isDate(body.movementDate) || !(qty > 0)) return Response.json({ error: "Comboio, data e litragem válida são obrigatórios." }, { status: 400 });
      const [convoy] = await db.select().from(fuelConvoys).where(and(eq(fuelConvoys.id, body.convoyId), eq(fuelConvoys.companyId, companyId))).limit(1);
      if (!convoy) return Response.json({ error: "Comboio não encontrado." }, { status: 404 });
      const quantityMilli = Math.round(qty * 1000);
      const totalCents = Math.round(Number(body.totalAmount || 0) * 100);
      const unitPriceMilli = qty > 0 && totalCents > 0 ? Math.round((totalCents * 10) / qty) : 0;
      const coupon = String(body.couponNumber || "").trim();
      const nf = String(body.invoiceNumber || "").trim();
      const obs = [coupon ? "Cupom: " + coupon : "", nf ? "NF: " + nf : "NF PENDENTE", String(body.observation || "").trim()].filter(Boolean).join(" | ");
      const movement = { id: crypto.randomUUID(), companyId, convoyId: convoy.id, movementType: "receipt" as const, movementDate: body.movementDate, quantityMilli, deltaMilli: quantityMilli, unitPriceMilli, totalCents, supplierId: body.supplierId || convoy.supplierId || null, invoiceId: null, invoiceItemId: null, fuelEntryId: null, destinationEquipmentId: null, maintenanceLocation: convoy.maintenanceLocation, costCenter: convoy.costCenter, referenceKey: coupon ? "CUPOM:" + convoy.id + ":" + coupon : null, observation: obs, createdBy: access.user.userId, createdAt: new Date().toISOString() };
      await db.insert(fuelStockMovements).values(movement);
if (body.productType && String(body.productType).trim()) { const pt = String(body.productType).trim(); try { await db.run(sql`UPDATE fuel_convoys SET product_type = ${pt} WHERE id = ${convoy.id}`); } catch {} }
      return Response.json({ movement }, { status: 201 });
    }
    if (action === "attach-invoice") {
      await requirePermission(companyId, "fuel", "update");
      const nf = String(body.invoiceNumber || "").trim();
      if (!body.movementId || !nf) return Response.json({ error: "Informe o número da Nota Fiscal." }, { status: 400 });
      const [mov] = await db.select().from(fuelStockMovements).where(and(eq(fuelStockMovements.id, body.movementId), eq(fuelStockMovements.companyId, companyId))).limit(1);
      if (!mov) return Response.json({ error: "Movimentação não encontrada." }, { status: 404 });
      const nextObs = String(mov.observation || "").includes("NF PENDENTE") ? String(mov.observation || "").replace("NF PENDENTE", "NF: " + nf) : [mov.observation, "NF: " + nf].filter(Boolean).join(" | ");
      const totalCents = Number(body.totalAmount || 0) > 0 ? Math.round(Number(body.totalAmount) * 100) : mov.totalCents;
      const unitPriceMilli = mov.quantityMilli > 0 && totalCents > 0 ? Math.round((totalCents * 10000) / mov.quantityMilli) : mov.unitPriceMilli;
      await db.update(fuelStockMovements).set({ observation: nextObs, totalCents, unitPriceMilli }).where(eq(fuelStockMovements.id, mov.id));
      return Response.json({ ok: true });
    }
    if (action === "delete-convoy") {
      const convoyId = String(body.convoyId || "");
      if (!convoyId) return NextResponse.json({ error: "Comboio não informado." }, { status: 400 });
      const movs = await db.select({ id: fuelConvoyMovements.id }).from(fuelConvoyMovements).where(eq(fuelConvoyMovements.convoyId, convoyId)).limit(1);
      if (movs.length > 0) return NextResponse.json({ error: "Exclua primeiro as movimentações deste comboio antes de remover o tanque." }, { status: 400 });
      await db.delete(fuelConvoys).where(eq(fuelConvoys.id, convoyId));
      return NextResponse.json({ ok: true });
    }

    if (action === "delete-movement") { await requirePermission(companyId, "fuel", "delete"); if (!body.movementId) return Response.json({ error: "Movimentação não informada." }, { status: 400 }); await db.delete(fuelStockMovements).where(and(eq(fuelStockMovements.id, body.movementId), eq(fuelStockMovements.companyId, companyId))); return Response.json({ ok: true }); } return Response.json({ error: "Ação de estoque inválida." }, { status: 400 });
  } catch (error) { return apiError(error); }
}
