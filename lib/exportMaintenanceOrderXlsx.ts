import ExcelJS from "exceljs";

async function resolveEquipmentType(selected: any): Promise<string> {
  const direct = String(selected?.equipmentType || selected?.category || "").trim();
  if (direct && !/locad|pr[o?]pri/i.test(direct)) return direct;
  try {
    if (!selected?.companyId) return direct;
    const r = await fetch(`/api/equipment?companyId=${encodeURIComponent(selected.companyId)}`, { cache: "no-store" });
    if (!r.ok) return direct;
    const d = await r.json();
    const list = d.equipment || [];
    const norm = (v: any) => String(v || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const eq = list.find((e: any) => e.id === selected.equipmentId)
      || list.find((e: any) => norm(e.plate) && norm(e.plate) === norm(selected.plate || selected.fleetNumber))
      || list.find((e: any) => norm(e.fleetNumber) && norm(e.fleetNumber) === norm(selected.fleetNumber));
    return String(eq?.type || eq?.category || eq?.equipmentType || direct || "").trim();
  } catch {
    return direct;
  }
}

export async function exportMaintenanceOrderXlsx(selected: any, items: any[]) {
  const wb = new ExcelJS.Workbook();
  const resp = await fetch("/templates/pedido-manutencao.xlsx", { cache: "no-store" });
  if (!resp.ok) throw new Error("Template pedido-manutencao.xlsx nao encontrado.");
  await wb.xlsx.load(await resp.arrayBuffer());
  const ws = wb.worksheets || wb.getWorksheet(1);
  if (!ws) throw new Error("Aba da planilha modelo nao encontrada.");

  ws.pageSetup = {
    ...ws.pageSetup,
    paperSize: 9,
    orientation: "landscape",
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 1,
  };

  const thin: Partial<ExcelJS.Border> = { style: "thin", color: { argb: "FF000000" } };
  const fontBold: Partial<ExcelJS.Font> = { name: "Arial", size: 9, bold: true, color: { argb: "FF000000" } };
  const fontVal: Partial<ExcelJS.Font> = { name: "Arial", size: 9, bold: false, color: { argb: "FF000000" } };
  const safeMerge = (range: string) => { try { ws.unMergeCells(range); } catch {} try { ws.mergeCells(range); } catch {} };
  const box = (r1: number, c1: number, r2: number, c2: number, font: Partial<ExcelJS.Font>, horizontal: ExcelJS.Alignment["horizontal"] = "center", vertical: ExcelJS.Alignment["vertical"] = "middle") => {
    for (let r = r1; r <= r2; r++) {
      for (let c = c1; c <= c2; c++) {
        const cell = ws.getCell(r, c);
        cell.font = font;
        cell.alignment = { horizontal, vertical, wrapText: true };
        cell.border = { top: thin, bottom: thin, left: thin, right: thin };
      }
    }
  };

  ws.getCell("N3").value = `No. ${selected?.orderNumber || ""}`;
  ws.getCell("J4").value = String(selected?.startedAt || "").slice(0, 10);

  const plateVal = selected?.plate || selected?.fleetNumber || "";
  const lessorVal = selected?.lessorName || "";
  const frontVal = selected?.costCenter || "";
  const modelVal = selected?.equipmentModel || selected?.equipmentDescription || "";
  const driverVal = selected?.operatorName || "";
  const fleetTypeVal = await resolveEquipmentType(selected);

  const respList = Array.from(new Set((items || []).map((r: any) => String(r.paymentResponsibility || "")).filter(Boolean)));
  const fallbackResp = String(selected?.paymentResponsibility || "");
  const effectiveResp = respList.length ? respList : (fallbackResp ? [fallbackResp] : []);
  const pagtoVal = effectiveResp.includes("lessor")
    ? (effectiveResp.length > 1 ? "REEMBOLSO PARCIAL" : "REEMBOLSO (Locador)")
    : effectiveResp.includes("company_charge_lessor")
      ? "N\u00c3O (Desconto Locador)"
      : "N\u00c3O (Custo Obra)";

  ws.getRow(6).height = 30;
  safeMerge("A6:B6"); ws.getCell("A6").value = "PLACA\n\u76d8\u5b50"; box(6, 1, 6, 2, fontBold);
  safeMerge("C6:E6"); ws.getCell("C6").value = plateVal; box(6, 3, 6, 5, fontVal);
  safeMerge("F6:G6"); ws.getCell("F6").value = "LOCADOR"; box(6, 6, 6, 7, fontBold);
  safeMerge("H6:J6"); ws.getCell("H6").value = lessorVal; box(6, 8, 6, 10, fontVal);
  safeMerge("K6:M6"); ws.getCell("K6").value = "FRENTE DE\nSERVI\u00c7O"; box(6, 11, 6, 13, fontBold);
  safeMerge("N6:Q6"); ws.getCell("N6").value = frontVal; box(6, 14, 6, 17, fontVal);

  ws.getRow(7).height = 28;
  safeMerge("A7:B7"); ws.getCell("A7").value = "Modelo\n\u578b\u53f7"; box(7, 1, 7, 2, fontBold);
  safeMerge("C7:E7"); ws.getCell("C7").value = modelVal; box(7, 3, 7, 5, fontVal);
  safeMerge("F7:H7"); ws.getCell("F7").value = "Motorista\n\u53f8\u673a"; box(7, 6, 7, 8, fontBold);
  safeMerge("I7:Q7"); ws.getCell("I7").value = driverVal; box(7, 9, 7, 17, fontVal);

  const ft = String(selected?.maintenanceFormType || "");
  const chk = (ok: boolean) => (ok ? "\u2611" : "\u2610");
  ws.getRow(8).height = 32;
  safeMerge("A8:B8"); ws.getCell("A8").value = "Tipo Frota\n\u673a\u961f\u7c7b\u578b"; box(8, 1, 8, 2, fontBold);
  safeMerge("C8:D8"); ws.getCell("C8").value = fleetTypeVal; box(8, 3, 8, 4, fontVal);
  safeMerge("E8:F8"); ws.getCell("E8").value = "Pagto/Res.\n\u4ed8\u6b3e/\u8d23\u4efb"; box(8, 5, 8, 6, fontBold);
  ws.getCell("G8").value = pagtoVal; box(8, 7, 8, 7, fontBold);
  safeMerge("H8:J8"); ws.getCell("H8").value = `${chk(ft === "normal_repair")} Reparo Normal`; box(8, 8, 8, 10, fontBold);
  safeMerge("K8:M8"); ws.getCell("K8").value = `${chk(ft === "accident_repair")} Repara\u00e7\u00e3o de Acidentes`; box(8, 11, 8, 13, fontBold);
  safeMerge("N8:Q8"); ws.getCell("N8").value = `${chk(ft === "maintenance")} Manuten\u00e7\u00e3o`; box(8, 14, 8, 17, fontBold);

  ws.getRow(9).height = 46;
  safeMerge("A9:B9"); ws.getCell("A9").value = "Descri\u00e7\u00e3o\n\u60c5\u51b5\u63cf\u8ff0"; box(9, 1, 9, 2, fontBold);
  safeMerge("C9:Q9"); ws.getCell("C9").value = selected?.description || ""; box(9, 3, 9, 17, fontVal, "left", "top");

  for (let idx = 0; idx < 16; idx++) {
    const r = 12 + idx;
    const it = (items || [])[idx];
    ws.getRow(r).height = Math.max(Number(ws.getRow(r).height || 0), 28);
    if (it) {
      const det = [it.productService, it.supplierName ? `(${it.supplierName})` : "", it.observation || ""].filter(Boolean).join(" - ");
      ws.getCell(`B${r}`).value = det;
      ws.getCell(`K${r}`).value = Number(it.quantityMilli || 0) / 1000;
      ws.getCell(`L${r}`).value = it.unit || "UN";
      ws.getCell(`M${r}`).value = Number(it.unitPriceCents || 0) / 100;
      ws.getCell(`O${r}`).value = Number(it.discountCents || 0) / 100;
      ws.getCell(`P${r}`).value = Number(it.totalCents || 0) / 100;
    } else {
      ws.getCell(`B${r}`).value = null;
      ws.getCell(`K${r}`).value = null;
      ws.getCell(`L${r}`).value = null;
      ws.getCell(`M${r}`).value = null;
      ws.getCell(`O${r}`).value = null;
      ws.getCell(`P${r}`).value = null;
    }
  }

  ws.getCell("M29").value = selected?.requestedBy || "";
  ws.getCell("A32").value = selected?.notes || "";

  const outBuf = await wb.xlsx.writeBuffer();
  const blob = new Blob([outBuf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Pedido_Manutencao_OS_${selected?.orderNumber || "ficha"}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
