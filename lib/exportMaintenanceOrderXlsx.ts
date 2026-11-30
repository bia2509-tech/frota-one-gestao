import ExcelJS from "exceljs";

async function resolveEquipmentType(selected: any): Promise<string> {
  const direct = String(selected?.equipmentType || selected?.category || "").trim();
  if (direct && !/locad|pr[o?]pri/i.test(direct)) return direct;
  try {
    if (!selected?.companyId) return direct;
    const r = await fetch("/api/equipment?companyId=" + encodeURIComponent(selected.companyId), { cache: "no-store" });
    if (!r.ok) return direct;
    const d = await r.json();
    const list = d.equipment || [];
    const norm = (v: any) => String(v || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const eq = list.find((e: any) => e.id === selected.equipmentId)
      || list.find((e: any) => norm(e.plate) && norm(e.plate) === norm(selected.plate || selected.fleetNumber));
    return String(eq?.type || eq?.category || eq?.equipmentType || direct || "").trim();
  } catch { return direct; }
}

export async function exportMaintenanceOrderXlsx(selected: any, items: any[]) {
  let wb = new ExcelJS.Workbook();
  let ws: ExcelJS.Worksheet | undefined;
  const isFallback = true;
  ws = wb.addWorksheet("Pedido_Manutencao");
  ws.columns = [{ width: 6 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 10 },{ width: 8 },{ width: 7 },{ width: 8 },{ width: 8 },{ width: 8 },{ width: 9 },{ width: 9 }];
  try { const lr = await fetch("/assets/sepco1-logo-template.png"); if (lr.ok) { const lid = wb.addImage({ buffer: new Uint8Array(new Uint8Array(await lr.arrayBuffer()) as any) as any, extension: "png" }); ws.addImage(lid, { tl: { col: 0.1, row: 0.1 }, ext: { width: 110, height: 34 } }); } } catch {}
  ws.pageSetup = { ...ws.pageSetup, paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 1 };

  const thin: Partial<ExcelJS.Border> = { style: "thin", color: { argb: "FF000000" } };
  const fontBold: Partial<ExcelJS.Font> = { name: "Arial", size: 9, bold: true, color: { argb: "FF000000" } };
  const fontVal: Partial<ExcelJS.Font> = { name: "Arial", size: 9, bold: false, color: { argb: "FF000000" } };
  const safeMerge = (r: string) => { try { ws!.unMergeCells(r); } catch {} try { ws!.mergeCells(r); } catch {} };
  const box = (r1: number, c1: number, r2: number, c2: number, f: Partial<ExcelJS.Font>, h: ExcelJS.Alignment["horizontal"] = "center", v: ExcelJS.Alignment["vertical"] = "middle") => {
    for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) {
      const cell = ws!.getCell(r, c); cell.font = f; cell.alignment = { horizontal: h, vertical: v, wrapText: true }; cell.border = { top: thin, bottom: thin, left: thin, right: thin };
    }
  };
  if (isFallback) {
    safeMerge("E2:Q2"); ws.getCell("E2").value = "Pedido de Manuten\u00e7\u00e3o e Repara\u00e7\u00e3o de Ve\u00edculos"; ws.getCell("E2").font = { name: "Arial", size: 13, bold: true }; ws.getCell("E2").alignment = { horizontal: "center", vertical: "middle" };
    safeMerge("E3:M3"); ws.getCell("E3").value = "\u8f66 \u8f86 \u4fdd \u517b \u7ef4 \u4fee \u7533 \u8bf7 \u8868"; ws.getCell("E3").font = { name: "SimSun", size: 11, bold: true }; ws.getCell("E3").alignment = { horizontal: "center", vertical: "middle" };
    ws.getCell("H4").value = "Data da aplica\u00e7\u00e3o:";
  }
  ws.getCell("N3").value = "No. " + (selected?.orderNumber || "");
  ws.getCell("J4").value = String(selected?.startedAt || "").slice(0, 10);
  const fleetTypeVal = await resolveEquipmentType(selected);
  const respList = Array.from(new Set((items || []).map((r: any) => String(r.paymentResponsibility || "")).filter(Boolean)));
  const pagtoVal = respList.includes("lessor") ? (respList.length > 1 ? "REEMBOLSO PARCIAL" : "REEMBOLSO (Locador)") : respList.includes("company_charge_lessor") ? "N\u00c3O (Desconto Locador)" : "N\u00c3O (Custo Obra)";

  ws.getRow(6).height = 30;
  safeMerge("A6:B6"); ws.getCell("A6").value = "PLACA\n\u76d8\u5b50"; box(6, 1, 6, 2, fontBold);
  safeMerge("C6:E6"); ws.getCell("C6").value = selected?.plate || selected?.fleetNumber || ""; box(6, 3, 6, 5, fontVal);
  safeMerge("F6:G6"); ws.getCell("F6").value = "LOCADOR"; box(6, 6, 6, 7, fontBold);
  safeMerge("H6:J6"); ws.getCell("H6").value = selected?.lessorName || ""; box(6, 8, 6, 10, fontVal);
  safeMerge("K6:M6"); ws.getCell("K6").value = "FRENTE DE\nSERVI\u00c7O"; box(6, 11, 6, 13, fontBold);
  safeMerge("N6:Q6"); ws.getCell("N6").value = selected?.costCenter || ""; box(6, 14, 6, 17, fontVal);

  ws.getRow(7).height = 28;
  safeMerge("A7:B7"); ws.getCell("A7").value = "Modelo\n\u578b\u53f7"; box(7, 1, 7, 2, fontBold);
  safeMerge("C7:E7"); ws.getCell("C7").value = selected?.equipmentModel || selected?.equipmentDescription || ""; box(7, 3, 7, 5, fontVal);
  safeMerge("F7:H7"); ws.getCell("F7").value = "Motorista\n\u53f8\u673a"; box(7, 6, 7, 8, fontBold);
  safeMerge("I7:Q7"); ws.getCell("I7").value = selected?.operatorName || ""; box(7, 9, 7, 17, fontVal);

  const ft = String(selected?.maintenanceFormType || "");
  const chk = (ok: boolean) => (ok ? "\u2611" : "\u2610");
  ws.getRow(8).height = 32;
  safeMerge("A8:B8"); ws.getCell("A8").value = "Tipo Frota\n\u673a\u961f\u7c7b\u578b"; box(8, 1, 8, 2, fontBold);
  safeMerge("C8:D8"); ws.getCell("C8").value = fleetTypeVal; box(8, 3, 8, 4, fontVal);
  safeMerge("E8:F8"); ws.getCell("E8").value = "Pagto/Res.\n\u4ed8\u6b3e/\u8d23\u4efb"; box(8, 5, 8, 6, fontBold);
  ws.getCell("G8").value = pagtoVal; box(8, 7, 8, 7, fontBold);
  safeMerge("H8:J8"); ws.getCell("H8").value = chk(ft === "normal_repair") + " Reparo Normal"; box(8, 8, 8, 10, fontBold);
  safeMerge("K8:M8"); ws.getCell("K8").value = chk(ft === "accident_repair") + " Repara\u00e7\u00e3o de Acidentes"; box(8, 11, 8, 13, fontBold);
  safeMerge("N8:Q8"); ws.getCell("N8").value = chk(ft === "maintenance") + " Manuten\u00e7\u00e3o"; box(8, 14, 8, 17, fontBold);

  ws.getRow(9).height = 46;
  safeMerge("A9:B9"); ws.getCell("A9").value = "Descri\u00e7\u00e3o\n\u60c5\u51b5\u63cf\u8ff0"; box(9, 1, 9, 2, fontBold);
  safeMerge("C9:Q9"); ws.getCell("C9").value = selected?.description || ""; box(9, 3, 9, 17, fontVal, "left", "top");

  for (let idx = 0; idx < 16; idx++) {
    const r = 12 + idx; const it = (items || [])[idx]; ws.getRow(r).height = 28;
    if (isFallback) { ws.getCell(r, 1).value = idx + 1; safeMerge("B" + r + ":J" + r); safeMerge("M" + r + ":N" + r); safeMerge("P" + r + ":Q" + r); box(r, 1, r, 17, fontVal); }
    ws.getCell("B" + r).value = it ? [it.productService, it.supplierName ? "(" + it.supplierName + ")" : "", it.observation || ""].filter(Boolean).join(" - ") : null;
    ws.getCell("K" + r).value = it ? Number(it.quantityMilli || 0) / 1000 : null;
    ws.getCell("L" + r).value = it ? (it.unit || "UN") : null;
    ws.getCell("M" + r).value = it ? Number(it.unitPriceCents || 0) / 100 : null;
    ws.getCell("O" + r).value = it ? Number(it.discountCents || 0) / 100 : null;
    ws.getCell("P" + r).value = it ? Number(it.totalCents || 0) / 100 : null;
  }
  if (isFallback) {
    safeMerge("A28:O28"); ws.getCell("A28").value = "PRE\u00c7O FINAL"; safeMerge("P28:Q28"); ws.getCell("P28").value = { formula: "SUM(P12:Q27)" }; box(28, 1, 28, 17, fontBold);
    safeMerge("A29:D30"); ws.getCell("A29").value = "Gerente \u7ecf\u7406"; safeMerge("E29:G30"); ws.getCell("E29").value = "Subgerente \u526f\u7ecf\u7406";
    safeMerge("H29:L30"); ws.getCell("H29").value = "Verificador \u5ba1\u6279"; safeMerge("M29:Q30"); ws.getCell("M29").value = "Requerente \u7533\u8bf7\u4eba\n" + (selected?.requestedBy || ""); box(29, 1, 30, 17, fontBold);
    safeMerge("A31:Q32"); ws.getCell("A31").value = "OBSERVA\u00c7\u00c3O: " + (selected?.notes || ""); box(31, 1, 32, 17, fontBold, "left", "top");
  } else { ws.getCell("M29").value = selected?.requestedBy || ""; ws.getCell("A32").value = selected?.notes || ""; }

  const outBuf = await wb.xlsx.writeBuffer();
  const url = URL.createObjectURL(new Blob([outBuf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const a = document.createElement("a"); a.href = url; a.download = "Pedido_Manutencao_OS_" + (selected?.orderNumber || "ficha") + ".xlsx";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
}
