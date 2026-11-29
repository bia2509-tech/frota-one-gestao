import ExcelJS from "exceljs";

export async function exportMaintenanceOrderXlsx(selected: any, items: any[]) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Pedido_Manutencao", {
    pageSetup: {
      paperSize: 9,
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      margins: { left: 0.25, right: 0.25, top: 0.25, bottom: 0.25, header: 0.1, footer: 0.1 },
    },
  });

  ws.columns = [
    { width: 6.5 },  // A: Itens
    { width: 11.5 }, // B: Detalhar
    { width: 11.5 }, // C
    { width: 11.5 }, // D
    { width: 11.5 }, // E
    { width: 11.5 }, // F
    { width: 11.5 }, // G
    { width: 8.5 },  // H: QTDE
    { width: 7.5 },  // I: UNID.
    { width: 8.5 },  // J: Valor unit.
    { width: 8.5 },  // K
    { width: 8.0 },  // L: Desconto
    { width: 8.0 },  // M
    { width: 9.0 },  // N: Valor total
    { width: 9.0 },  // O
    { width: 9.0 },  // P
  ];

  const thin: Partial<ExcelJS.Border> = { style: "thin", color: { argb: "FF000000" } };
  const med: Partial<ExcelJS.Border> = { style: "medium", color: { argb: "FF000000" } };
  const fontBase: Partial<ExcelJS.Font> = { name: "Arial", size: 9.5, color: { argb: "FF000000" } };
  const fontBold: Partial<ExcelJS.Font> = { name: "Arial", size: 9.5, bold: true, color: { argb: "FF000000" } };

  const styleRange = (r1: number, c1: number, r2: number, c2: number, opts: {
    font?: Partial<ExcelJS.Font>; align?: Partial<ExcelJS.Alignment>; fill?: ExcelJS.Fill; border?: Partial<ExcelJS.Borders>; numFmt?: string;
  } = {}) => {
    for (let r = r1; r <= r2; r++) {
      for (let c = c1; c <= c2; c++) {
        const cell = ws.getCell(r, c);
        cell.font = opts.font || fontBase;
        if (opts.align) cell.alignment = opts.align;
        if (opts.fill) cell.fill = opts.fill;
        if (opts.numFmt) cell.numFmt = opts.numFmt;
        cell.border = opts.border || { top: thin, bottom: thin, left: thin, right: thin };
      }
    }
  };

  ws.mergeCells("A1:B2");
  styleRange(1, 1, 2, 2, { border: { top: med, left: med, bottom: thin } });
  try {
    const logoResp = await fetch("/assets/sepco1-logo-template.png");
    if (logoResp.ok) {
      const logoBuf = await logoResp.arrayBuffer();
      const logoId = wb.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(logoId, { tl: { col: 0.12, row: 0.15 }, ext: { width: 112, height: 34 } });
    }
  } catch {}

  ws.mergeCells("C1:P1");
  ws.getCell("C1").value = "Pedido de Manuten\u00e7\u00e3o e Repara\u00e7\u00e3o de Ve\u00edculos";
  ws.getRow(1).height = 24;
  styleRange(1, 3, 1, 16, { font: { name: "Arial", size: 14, bold: true }, align: { horizontal: "center", vertical: "middle" }, border: { top: med, right: med } });

  ws.mergeCells("C2:P2");
  ws.getCell("C2").value = "\u8f66 \u8f86 \u4fdd \u517b \u7ef4 \u4fee \u7533 \u8bf7 \u8868";
  ws.getRow(2).height = 20;
  styleRange(2, 3, 2, 16, { font: { name: "SimSun", size: 11.5, bold: true }, align: { horizontal: "center", vertical: "middle" }, border: { bottom: thin, right: med } });

  ws.mergeCells("A3:H3"); ws.getCell("A3").value = `No. ${selected?.orderNumber || ""}`;
  ws.mergeCells("I3:P3"); ws.getCell("I3").value = `Data da aplica\u00e7\u00e3o:   ${String(selected?.startedAt || "").slice(0, 10)}`;
  ws.getRow(3).height = 22;
  styleRange(3, 1, 3, 8, { font: fontBold, align: { horizontal: "left", vertical: "middle" }, border: { top: thin, bottom: thin, left: med } });
  styleRange(3, 9, 3, 16, { font: fontBold, align: { horizontal: "right", vertical: "middle" }, border: { top: thin, bottom: thin, right: med } });

  const plateVal = selected?.plate || selected?.fleetNumber || "";
  const lessorVal = selected?.lessorName || "";
  const frontVal = selected?.costCenter || "";
  const modelVal = selected?.equipmentModel || selected?.equipmentDescription || "";
  const driverVal = selected?.operatorName || "";
  const fleetTypeVal = selected?.fleetType || (lessorVal ? "Locado / \u79df\u8d41" : "Pr\u00f3prio / \u81ea\u6709");
  const respList = Array.from(new Set((items || []).map((r: any) => String(r.paymentResponsibility || "")).filter(Boolean)));
  const fallbackResp = String(selected?.paymentResponsibility || "");
  const effectiveResp = respList.length ? respList : (fallbackResp ? [fallbackResp] : []);
  const pagtoVal = effectiveResp.includes("lessor")
    ? (effectiveResp.length > 1 ? "REEMBOLSO PARCIAL" : "REEMBOLSO (Locador)")
    : effectiveResp.includes("company_charge_lessor")
      ? "N\u00c3O (Desconto Locador)"
      : "N\u00c3O (Custo Obra)";

  ws.mergeCells("A4:B4"); ws.getCell("A4").value = "PLACA\n\u76d8\u5b50"; ws.mergeCells("C4:E4"); ws.getCell("C4").value = plateVal;
  ws.mergeCells("F4:G4"); ws.getCell("F4").value = "LOCADOR"; ws.mergeCells("H4:K4"); ws.getCell("H4").value = lessorVal;
  ws.mergeCells("L4:M4"); ws.getCell("L4").value = "FRENTE DE\nSERVI\u00c7O"; ws.mergeCells("N4:P4"); ws.getCell("N4").value = frontVal;
  ws.getRow(4).height = 32;
  styleRange(4, 1, 4, 16, { font: fontBold, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(4, 3, 4, 5, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(4, 8, 4, 11, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(4, 14, 4, 16, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });

  ws.mergeCells("A5:B5"); ws.getCell("A5").value = "Modelo\n\u578b\u53f7"; ws.mergeCells("C5:I5"); ws.getCell("C5").value = modelVal;
  ws.mergeCells("J5:K5"); ws.getCell("J5").value = "Motorista\n\u53f8\u673a"; ws.mergeCells("L5:P5"); ws.getCell("L5").value = driverVal;
  ws.getRow(5).height = 28;
  styleRange(5, 1, 5, 16, { font: fontBold, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(5, 3, 5, 9, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(5, 12, 5, 16, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });

  const ft = String(selected?.maintenanceFormType || "");
  const chk = (ok: boolean) => (ok ? "\u2611" : "\u2610");
  ws.mergeCells("A6:B6"); ws.getCell("A6").value = "Tipo Frota\n\u673a\u961f\u7c7b\u578b"; ws.mergeCells("C6:D6"); ws.getCell("C6").value = fleetTypeVal;
  ws.mergeCells("E6:F6"); ws.getCell("E6").value = "Pagto/Res.\n\u4ed8\u6b3e/\u8d23\u4efb"; ws.mergeCells("G6:I6"); ws.getCell("G6").value = pagtoVal;
  ws.mergeCells("J6:K6"); ws.getCell("J6").value = `${chk(ft === "normal_repair")} Reparo Normal`;
  ws.mergeCells("L6:N6"); ws.getCell("L6").value = `${chk(ft === "accident_repair")} Repara\u00e7\u00e3o de Acidentes`;
  ws.mergeCells("O6:P6"); ws.getCell("O6").value = `${chk(ft === "maintenance")} Manuten\u00e7\u00e3o`;
  ws.getRow(6).height = 30;
  styleRange(6, 1, 6, 16, { font: fontBold, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(6, 3, 6, 4, { font: fontBase, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(6, 7, 6, 9, { font: fontBold, align: { horizontal: "center", vertical: "middle", wrapText: true } });

  ws.mergeCells("A7:B9"); ws.getCell("A7").value = "Descri\u00e7\u00e3o\n\u60c5\u51b5\u63cf\u8ff0";
  ws.mergeCells("C7:P9"); ws.getCell("C7").value = selected?.description || "";
  ws.getRow(7).height = 22; ws.getRow(8).height = 22; ws.getRow(9).height = 22;
  styleRange(7, 1, 9, 2, { font: fontBold, align: { horizontal: "center", vertical: "middle", wrapText: true } });
  styleRange(7, 3, 9, 16, { font: fontBase, align: { horizontal: "left", vertical: "top", wrapText: true } });

  ws.mergeCells("A10:P10"); ws.getCell("A10").value = "Itens de manuten\u00e7\u00e3o e or\u00e7amento   \u7ef4\u4fee\u9879\u76ee\u53ca\u4ef7\u683c\u4f30\u7b97"; ws.getRow(10).height = 24;
  styleRange(10, 1, 10, 16, { font: { name: "Arial", size: 10.5, bold: true }, align: { horizontal: "center", vertical: "middle" }, fill: { type: "pattern", pattern: "solid", fgColor: { argb: "FFF2F4F8" } } });

  ws.getCell("A11").value = "Itens"; ws.mergeCells("B11:G11"); ws.getCell("B11").value = "Detalhar";
  ws.getCell("H11").value = "QTDE"; ws.getCell("I11").value = "UNID.";
  ws.mergeCells("J11:K11"); ws.getCell("J11").value = "Valor unit.";
  ws.mergeCells("L11:M11"); ws.getCell("L11").value = "Desconto";
  ws.mergeCells("N11:P11"); ws.getCell("N11").value = "Valor total";
  ws.getRow(11).height = 24;
  styleRange(11, 1, 11, 16, { font: fontBold, align: { horizontal: "center", vertical: "middle" }, fill: { type: "pattern", pattern: "solid", fgColor: { argb: "FFF8FAFC" } } });

  for (let idx = 0; idx < 16; idx++) {
    const r = 12 + idx;
    const it = items[idx];
    ws.getRow(r).height = 30;
    ws.getCell(r, 1).value = idx + 1;
    ws.mergeCells(r, 2, r, 7); ws.mergeCells(r, 10, r, 11); ws.mergeCells(r, 12, r, 13); ws.mergeCells(r, 14, r, 16);
    styleRange(r, 1, r, 16, { font: fontBase, align: { horizontal: "center", vertical: "middle" } });
    styleRange(r, 2, r, 7, { font: fontBase, align: { horizontal: "left", vertical: "middle", wrapText: true } });
    if (it) {
      const det = [it.productService, it.supplierName ? `(${it.supplierName})` : "", it.observation || ""].filter(Boolean).join(" - ");
      ws.getCell(r, 2).value = det;
      ws.getCell(r, 8).value = Number(it.quantityMilli || 0) / 1000;
      ws.getCell(r, 8).numFmt = "#,##0.###";
      ws.getCell(r, 9).value = it.unit || "UN";
      ws.getCell(r, 10).value = Number(it.unitPriceCents || 0) / 100;
      ws.getCell(r, 12).value = Number(it.discountCents || 0) / 100;
      ws.getCell(r, 14).value = Number(it.totalCents || 0) / 100;
    }
    styleRange(r, 10, r, 16, { font: fontBase, align: { horizontal: "right", vertical: "middle" }, numFmt: '"R$" #,##0.00' });
  }

  ws.mergeCells("A28:M28"); ws.getCell("A28").value = "PRE\u00c7O FINAL";
  ws.mergeCells("N28:P28"); ws.getCell("N28").value = { formula: "SUM(N12:N27)" };
  ws.getRow(28).height = 25;
  styleRange(28, 1, 28, 13, { font: { name: "Arial", size: 10.5, bold: true }, align: { horizontal: "right", vertical: "middle" } });
  styleRange(28, 14, 28, 16, { font: { name: "Arial", size: 10.5, bold: true }, align: { horizontal: "right", vertical: "middle" }, numFmt: '"R$" #,##0.00' });

  ws.mergeCells("A29:D31"); ws.getCell("A29").value = "Gerente\n\u7ecf\u7406";
  ws.mergeCells("E29:H31"); ws.getCell("E29").value = "Subgerente\n\u526f\u7ecf\u7406";
  ws.mergeCells("I29:L31"); ws.getCell("I29").value = "Verificador\n\u5ba1\u6279";
  ws.mergeCells("M29:P31"); ws.getCell("M29").value = `Requerente\n\u7533\u8bf7\u4eba\n${selected?.requestedBy || ""}`;
  ws.getRow(29).height = 20; ws.getRow(30).height = 20; ws.getRow(31).height = 20;
  styleRange(29, 1, 31, 16, { font: fontBold, align: { horizontal: "center", vertical: "bottom", wrapText: true } });

  ws.mergeCells("A32:P33"); ws.getCell("A32").value = `OBSERVA\u00c7\u00c3O: ${selected?.notes || ""}`;
  ws.getRow(32).height = 20; ws.getRow(33).height = 20;
  styleRange(32, 1, 33, 16, { font: fontBold, align: { horizontal: "left", vertical: "top", wrapText: true } });

  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Pedido_Manutencao_OS_${selected?.orderNumber || "ficha"}.xlsx`;
  a.click();
  URL.revokeObjectURL(url);
}
