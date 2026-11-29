import ExcelJS from "exceljs";

export async function exportMaintenanceOrderXlsx(selected: any, items: any[]) {
  const resp = await fetch("/templates/pedido-manutencao.xlsx", { cache: "no-store" });
  if (!resp.ok) throw new Error("Template pedido-manutencao.xlsx nao encontrado.");
  const arrayBuf = await resp.arrayBuffer();

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(arrayBuf);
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

  ws.getCell("N3").value = `No. ${selected?.orderNumber || ""}`;
  ws.getCell("J4").value = String(selected?.startedAt || "").slice(0, 10);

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

  ws.getCell("C6").value = plateVal;
  ws.getCell("H6").value = lessorVal;
  ws.getCell("N6").value = frontVal;
  ws.getCell("C7").value = modelVal;
  ws.getCell("I7").value = driverVal;
  ws.getCell("D8").value = fleetTypeVal;
  ws.getCell("G8").value = pagtoVal;

  const ft = String(selected?.maintenanceFormType || "");
  const chk = (ok: boolean) => (ok ? "\u2611" : "\u2610");
  ws.getCell("H8").value = `${chk(ft === "normal_repair")} Reparo Normal`;
  ws.getCell("K8").value = `${chk(ft === "accident_repair")} Repara\u00e7\u00e3o de Acidentes`;
  ws.getCell("N8").value = `${chk(ft === "maintenance")} Manuten\u00e7\u00e3o`;

  ws.getCell("C9").value = selected?.description || "";

  for (let idx = 0; idx < 16; idx++) {
    const r = 12 + idx;
    const it = (items || [])[idx];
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
  a.click();
  URL.revokeObjectURL(url);
}
