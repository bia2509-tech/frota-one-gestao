import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { contracts, measurements } from "@/db/schema";

export async function GET(request: Request) {
  const db = await getDb();
  const { searchParams } = new URL(request.url);
  const companyId = searchParams.get("companyId")?.trim();
  const rows = companyId
    ? await db
        .select({
          id: measurements.id,
          contractId: measurements.contractId,
          referenceMonth: measurements.referenceMonth,
          sequence: measurements.sequence,
          amountCents: measurements.amountCents,
          status: measurements.status,
          approvedAt: measurements.approvedAt,
          supplierName: contracts.supplierName,
          contractNumber: contracts.number,
          totalValueCents: contracts.totalCents,
        })
        .from(measurements)
        .innerJoin(contracts, eq(contracts.id, measurements.contractId))
        .where(eq(contracts.companyId, companyId))
        .orderBy(desc(measurements.sequence))
    : await db.select().from(measurements).orderBy(desc(measurements.sequence));
  return Response.json({ measurements: rows });
}

export async function POST(request: Request) {
  const db = await getDb();
  const body = await request.json();
  const contractId = String(body.contractId || "").trim();
  const referenceMonth = String(body.referenceMonth || "").trim();
  const amountCents = Number(body.amountCents || 0);
  const status = String(body.status || "approved");
  if (!contractId || !referenceMonth || amountCents <= 0) {
    return Response.json({ error: "Contrato, competencia e valor medido sao obrigatorios." }, { status: 400 });
  }
  const contractRows = await db.select().from(contracts).where(eq(contracts.id, contractId));
  const companyId = contractRows[0]?.companyId || String(body.companyId || "");
  const existing = await db
    .select()
    .from(measurements)
    .where(and(eq(measurements.contractId, contractId), eq(measurements.referenceMonth, referenceMonth)));
  if (existing.length > 0) {
    const [updated] = await db
      .update(measurements)
      .set({
        amountCents,
        status,
        approvedAt: status === "approved" ? new Date().toISOString() : existing[0].approvedAt,
      })
      .where(eq(measurements.id, existing[0].id))
      .returning();
    return Response.json({ measurement: updated });
  }
  const allForContract = await db.select().from(measurements).where(eq(measurements.contractId, contractId));
  const [created] = await db
    .insert(measurements)
    .values({
      companyId,
      contractId,
      referenceMonth,
      sequence: allForContract.length + 1,
      amountCents,
      status,
      approvedAt: status === "approved" ? new Date().toISOString() : null,
    })
    .returning();
  return Response.json({ measurement: created }, { status: 201 });
}
