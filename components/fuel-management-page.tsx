"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, Fuel, Plus, Upload, FileSpreadsheet, Search, Truck, X, CheckCircle2, Download, Clock3, Printer, Camera, Pencil, Trash2 } from "lucide-react";
import { offlineRequest } from "@/lib/offline";
import { SpreadsheetImportModal } from "@/components/spreadsheet-import-modal";

type Equipment = { id: string; fleetNumber: string; plate: string | null; description: string; equipmentType?: string | null; serialNumber?: string | null; projectName?: string | null; costCenter?: string | null; operatorName?: string | null; ownerName?: string | null };
type EquipmentOption = Pick<Equipment, "id" | "fleetNumber" | "plate" | "description">;
type Supplier = { id: string; name: string; active?: boolean };
type Location = { id: string; name: string; description?: string | null };
type Credit = { id: string; supplierId: string; supplierName: string; creditNumber: string; issueDate: string; originalCents: number; remainingCents: number };
type Convoy = { id: string; equipmentId: string; convoyNumber: string; maintenanceLocation: string | null; costCenter: string | null; supplierName: string | null; fleetNumber: string; plate: string | null; description: string; capacityMilli: number; openingBalanceMilli: number; balanceMilli: number; percent: number; status: string };
type FuelEntry = { id: string; equipmentId: string | null; systemNumber: number; entryDate: string; entryTime?: string | null; requisitionCoupon?: string | null; rn?: string | null; fleetNumber: string; plate: string | null; description: string; externalIdentifier?: string | null; externalAssetType?: string | null; externalCompanyName?: string | null; externalCompanySupplierId?: string; externalDescription?: string | null; observation?: string | null; driverName?: string | null; kilometer?: number | null; station: string | null; supplierId?: string | null; supplierName?: string | null; maintenanceLocation: string | null; costCenter?: string | null; product: string; productCode?: string | null; litersMilli: number; unitPriceMilli: number; totalCents: number; status: string; transactionType?: string; fuelConvoyId?: string | null; invoiceId?: string | null; receiptObjectKey?: string | null; requisitionPhotoObjectKey?: string | null; couponPhotoObjectKey?: string | null; creditUsedCents?: number };
type StockMovement = { id: string; convoyId: string; convoyNumber: string; movementType: string; movementDate: string; quantityMilli: number; deltaMilli: number; totalCents: number; supplierName: string | null; destinationEquipment: string | null; observation: string | null };

const today = new Date().toISOString().slice(0, 10);
const monthStart = `${today.slice(0, 8)}01`;
const externalAssetTypes = ["Motosserra", "Motor vibrador", "Equipamento de empresa terceirizada", "Prensa", "Roçadeira", "Motor bomba", "Motores - oficina / almoxarifado", "Compactador", "Outro equipamento externo"];
const emptyForm = () => ({ assetKind: "fleet" as "fleet" | "external", externalAssetType: "", externalIdentifier: "", externalCompanyName: "", externalCompanySupplierId: "", externalDescription: "", driverName: "", kilometer: "", observation: "", entryDate: today, entryTime: "", requisitionCoupon: "", equipmentId: "", supplierId: "", maintenanceLocationId: "", costCenter: "", product: "ÓLEO DIESEL S10", productCode: "000002", liters: "", unitPrice: "", invoiceId: "", creditNoteId: "", creditAmount: "", receiptObjectKey: "", requisitionPhotoObjectKey: "", couponPhotoObjectKey: "" });
const currency = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format((Number(cents) || 0) / 100);
const liters = (milli: number) => `${(Number(milli || 0) / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} L`;
const isConvoyAsset = (e: Equipment) => /COMBOIO/i.test(`${e.equipmentType || ""} ${e.description || ""}`);
const normalizeCostCenterName = (value: string) => value.trim().replace(/\s*-\s*/g, " - ").replace(/\s+/g, " ");
const costCenterKey = (value: string) => normalizeCostCenterName(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
const escapeHtml = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

export default function FuelManagementPage() {
  const [companyId, setCompanyId] = useState("");
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [drivers, setDrivers] = useState<{ id: string; name: string; active?: boolean }[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [costCenters, setCostCenters] = useState<{ id: string; name: string; active?: boolean }[]>([]);
  const [credits, setCredits] = useState<Credit[]>([]);
  const [convoys, setConvoys] = useState<Convoy[]>([]);
  const [movementHistory, setMovementHistory] = useState<StockMovement[]>([]);
  const [history, setHistory] = useState<FuelEntry[]>([]);
  const [nextSystemNumber, setNextSystemNumber] = useState(1);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [openForm, setOpenForm] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState("");
  const [openImport, setOpenImport] = useState(false);
  const [creditAnswer, setCreditAnswer] = useState<"yes" | "no" | "">("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [filters, setFilters] = useState({ from: monthStart, to: today, supplierId: "", convoyId: "", equipmentId: "", costCenter: "" });
  const [assetSearchFilter, setAssetSearchFilter] = useState("");
  const [detail, setDetail] = useState<Convoy | null>(null);
  const [openConvoyList, setOpenConvoyList] = useState(false);
  const [alertList, setAlertList] = useState(false);
  const [showCreditDetails, setShowCreditDetails] = useState(false);
  const [configureEquipmentId, setConfigureEquipmentId] = useState("");
  const [configure, setConfigure] = useState({ locationId: "", capacity: "", openingBalance: "", supplierId: "", costCenter: "" });
  const [movement, setMovement] = useState({ type: "distribution", equipmentId: "", date: today, liters: "", adjustment: "", reason: "" });
  const [importReport, setImportReport] = useState<{ imported: number; rejected: number; duplicates: number; errors: { row: number; error: string }[] } | null>(null);

  async function load(id = companyId) {
    if (!id) return;
    const params = new URLSearchParams({ companyId: id, from: filters.from, to: filters.to });
    if (filters.supplierId) params.set("supplierId", filters.supplierId);
    if (filters.convoyId) params.set("convoyId", filters.convoyId);
    if (filters.equipmentId) params.set("equipmentId", filters.equipmentId);
    const [fuelRes, stockRes, equipmentRes, supplierRes, locationRes, invoiceRes, costCenterRes, driverRes] = await Promise.all([
      fetch(`/api/fuel?${params}`), fetch(`/api/fuel/stock?companyId=${encodeURIComponent(id)}`),
      fetch(`/api/equipment?companyId=${encodeURIComponent(id)}&dailyList=1&consumer=fuel`), fetch(`/api/suppliers?companyId=${encodeURIComponent(id)}&purpose=fuel`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=local_manutencao`), fetch(`/api/invoices?companyId=${encodeURIComponent(id)}`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=centro_custo`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=profissional`),
    ]);
    const [fuelData, stockData, equipmentData, supplierData, locationData, invoiceData, costCenterData, driverData] = await Promise.all([fuelRes.json(), stockRes.json(), equipmentRes.json(), supplierRes.json(), locationRes.json(), invoiceRes.json(), costCenterRes.json(), driverRes.json()]);
    setEquipment(equipmentRes.ok ? equipmentData.equipment || [] : []);
    setDrivers(driverRes.ok ? (driverData.records || []).filter((row: { active?: boolean }) => row.active !== false) : []);
    setSuppliers(supplierRes.ok ? (supplierData.suppliers || []).filter((s: Supplier) => s.active !== false) : []);
    setLocations(locationRes.ok ? (locationData.records || []).filter((x: Location & { active?: boolean }) => x.active !== false) : []);
    setCostCenters(costCenterRes.ok ? (costCenterData.records || []).filter((x: any) => x.active !== false) : []);
    setInvoices(invoiceRes.ok ? invoiceData.invoices || [] : []);
    setHistory(fuelRes.ok ? fuelData.entries || [] : []);
    setNextSystemNumber(fuelRes.ok ? Number(fuelData.nextSystemNumber || 1) : 1);
    setConvoys(stockRes.ok ? stockData.convoys || [] : []);
    setCredits(stockRes.ok ? stockData.credits || [] : []);
    setMovementHistory(stockRes.ok ? stockData.history || [] : []);
    const failure = !equipmentRes.ok ? equipmentData.error : !supplierRes.ok ? supplierData.error : !fuelRes.ok ? fuelData.error : !stockRes.ok ? stockData.error : "";
    if (failure) { setError(true); setMessage(failure || "Não foi possível concluir a operação."); }
  }

  function changeCompany(id: string) {
    setError(false); setMessage(""); setCompanyId(id); setForm(emptyForm()); setEditingEntryId(""); setCreditAnswer("");
    setFilters((current) => ({ ...current, supplierId: "", convoyId: "", equipmentId: "", costCenter: "" }));
    setAssetSearchFilter("");
    setConfigureEquipmentId(""); setDetail(null);
  }

  useEffect(() => {
    fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); const id = rows[0]?.id || ""; setCompanyId(id); }).catch(() => { setError(true); setMessage("Não foi possível carregar as empresas."); });
  }, []);
  useEffect(() => { if (companyId) load(); }, [filters.from, filters.to, filters.supplierId, filters.convoyId, filters.equipmentId, companyId]);

  const filteredHistory = useMemo(() => {
    const query = assetSearchFilter.trim().toLocaleLowerCase("pt-BR");
    return history.filter((row) => {
      if (filters.costCenter && costCenterKey(row.costCenter || "") !== costCenterKey(filters.costCenter)) return false;
      if (!query) return true;
      return [row.fleetNumber, row.plate, row.externalIdentifier, row.externalAssetType, row.externalCompanyName, row.externalDescription, row.description]
        .some((value) => String(value || "").toLocaleLowerCase("pt-BR").includes(query));
    });
  }, [history, filters.costCenter, assetSearchFilter]);
  const purchases = filteredHistory.filter((x) => x.transactionType !== "distribution");
  const totalLiters = purchases.reduce((s, x) => s + x.litersMilli, 0);
  const totalValue = purchases.reduce((s, x) => s + x.totalCents, 0);
  const alertConvoys = convoys.filter((x) => x.capacityMilli > 0 && x.percent < 40);
  const costRows = useMemo(() => {
    const map = new Map<string, number>();
    filteredHistory.filter((x) => x.transactionType !== "stock_receipt").forEach((x) => { const name = normalizeCostCenterName(x.costCenter || x.maintenanceLocation || "Sem canteiro"); map.set(name, (map.get(name) || 0) + x.totalCents); });
    return [...map].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [filteredHistory]);
  const equipmentRows = useMemo(() => {
    const map = new Map<string, { label: string; total: number }>();
    filteredHistory.filter((x) => x.transactionType !== "stock_receipt").forEach((x) => { const key = x.equipmentId || `external:${x.externalIdentifier || x.id}`; const current = map.get(key); map.set(key, { label: x.equipmentId ? `${x.fleetNumber} ${x.plate || x.description}` : `${x.externalIdentifier || x.fleetNumber} · ${x.externalAssetType || x.externalDescription || "Externo"}`, total: (current?.total || 0) + x.totalCents }); });
    return [...map.values()].sort((a, b) => b.total - a.total).slice(0, 5);
  }, [filteredHistory]);
  const monthlyRows = useMemo(() => {
    const map = new Map<string, { value: number; volume: number }>();
    purchases.forEach((x) => { const key = x.entryDate.slice(0, 7); const old = map.get(key) || { value: 0, volume: 0 }; map.set(key, { value: old.value + x.totalCents, volume: old.volume + x.litersMilli }); });
    return [...map].sort((a, b) => a[0].localeCompare(b[0])).slice(-6);
  }, [purchases]);
  const supplierCredits = credits.filter((x) => x.supplierId === form.supplierId && x.remainingCents > 0);
  const selectedCredit = supplierCredits.find((x) => x.id === form.creditNoteId);
  const selectedEquipment = equipment.find((x) => x.id === form.equipmentId);
  const comboioCandidates = equipment.filter(isConvoyAsset);
  const costCenterOptions = (() => {
    const unique = new Map<string, string>();
    for (const raw of [...costCenters.map((row) => row.name), ...equipment.map((row) => row.costCenter || row.projectName).filter(Boolean) as string[]]) {
      const name = normalizeCostCenterName(raw);
      const key = costCenterKey(name);
      if (name && !unique.has(key)) unique.set(key, name);
    }
    return [...unique.values()].sort((a, b) => a.localeCompare(b, "pt-BR"));
  })();

  function selectEquipment(id: string) {
    const found = equipment.find((e) => e.id === id);
    const equipmentCostCenter = found?.costCenter || found?.projectName;
    setForm((current) => ({ ...current, equipmentId: id, driverName: current.driverName || found?.operatorName || "", costCenter: equipmentCostCenter ? normalizeCostCenterName(equipmentCostCenter) : current.costCenter, maintenanceLocationId: current.maintenanceLocationId || "" }));
  }

  function editFuelEntry(row: FuelEntry) {
    const externalSupplier = suppliers.find((supplier) => supplier.name === row.externalCompanyName);
    setEditingEntryId(row.id);
    setForm({ ...emptyForm(), assetKind: row.equipmentId ? "fleet" : "external", externalAssetType: row.externalAssetType || "", externalIdentifier: row.externalIdentifier || "", externalCompanyName: row.externalCompanyName || "", externalCompanySupplierId: externalSupplier?.id || "", externalDescription: row.externalDescription || "", observation: row.observation || "", entryDate: row.entryDate, entryTime: row.entryTime || "", requisitionCoupon: row.requisitionCoupon || row.rn || "", equipmentId: row.equipmentId || "", supplierId: row.supplierId || "", maintenanceLocationId: locations.find((location) => location.name === row.maintenanceLocation)?.id || "", costCenter: row.costCenter || "", product: row.product, productCode: row.productCode || "", liters: String((row.litersMilli || 0) / 1000), unitPrice: String((row.unitPriceMilli || 0) / 1000), invoiceId: row.invoiceId || "", creditNoteId: "", creditAmount: "", receiptObjectKey: row.receiptObjectKey || "", requisitionPhotoObjectKey: row.requisitionPhotoObjectKey || "", couponPhotoObjectKey: row.couponPhotoObjectKey || "", driverName: row.driverName || "", kilometer: row.kilometer == null ? "" : String(row.kilometer) });
    setCreditAnswer("");
    setOpenForm(true);
  }

  async function requestFuelEntryAction(row: FuelEntry, action: "reopen" | "delete") {
    const isReopen = action === "reopen";
    const reason = window.prompt(isReopen ? "Descreva por que este abastecimento precisa ser corrigido (mínimo 10 caracteres):" : "Informe por que este abastecimento deve ser excluído (mínimo 10 caracteres):")?.trim() || "";
    if (reason.length < 10) { setError(true); setMessage("A justificativa precisa ter pelo menos 10 caracteres."); return; }
    setBusy(true); setError(false);
    try {
      const response = await fetch("/api/deletion-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, module: "fuel", entityType: isReopen ? "reopen_fuel_entry" : "fuel_entry", entityId: row.id, entityLabel: `Abastecimento ${String(row.systemNumber).padStart(6, "0")} - ${row.fleetNumber} - ${row.entryDate}`, reason, snapshot: row }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível registrar a solicitação.");
      setMessage(data.message || (isReopen ? "Solicitação de correção enviada." : "Solicitação de exclusão enviada."));
      await load();
    } catch (error) { setError(true); setMessage(error instanceof Error ? error.message : "Falha ao registrar a solicitação."); }
    setBusy(false);
  }

  function printFuelReport() {
    const companyName = companies.find((company) => company.id === companyId)?.tradeName || "SEPCO1";
    const totalAmount = filteredHistory.reduce((sum, row) => sum + row.totalCents, 0);
    const fuelGroup = (product: string) => /gasolina/i.test(product) ? 2 : /s10/i.test(product) ? 1 : 0;
    const rows = filteredHistory.map((row) => {
      const asset = equipment.find((item) => item.id === row.equipmentId), external = !row.equipmentId;
      const values = [0,1,2].map((group) => group === fuelGroup(row.product) ? `<td class="num">${escapeHtml(liters(row.litersMilli))}</td><td class="num">${escapeHtml(currency(Math.round(row.unitPriceMilli / 10)))}</td><td class="num">${escapeHtml(currency(row.totalCents))}</td>` : "<td></td><td></td><td></td>").join("");
      return `<tr><td>${escapeHtml(external ? row.externalIdentifier || "" : row.fleetNumber)}</td><td>${escapeHtml(external ? "" : row.plate || "")}</td><td>${escapeHtml(asset?.serialNumber || "")}</td><td>${escapeHtml(row.driverName || asset?.operatorName || "")}</td><td>${escapeHtml(external ? row.externalCompanyName || "" : asset?.ownerName || "")}</td><td>${escapeHtml(external ? row.externalAssetType || "" : asset?.equipmentType || row.description)}</td><td>${escapeHtml(row.entryDate.split("-").reverse().join("/"))}</td><td>${escapeHtml(String(row.systemNumber || ""))}</td><td>${escapeHtml(row.requisitionCoupon || row.rn || "")}</td><td>${escapeHtml(row.kilometer ?? "")}</td><td>${escapeHtml(companyName)}</td>${values}<td class="num">${escapeHtml(currency(row.totalCents))}</td><td>${escapeHtml(row.costCenter || row.maintenanceLocation || "")}</td></tr>`;
    }).join("");
    const photoAttachments = filteredHistory.flatMap((row) => {
      const external = !row.equipmentId;
      const assetLabel = external ? row.externalIdentifier || row.externalDescription || "Equipamento externo" : `${row.fleetNumber} ${row.plate || row.description}`;
      const documents = [
        { key: row.requisitionPhotoObjectKey, label: "Requisição" },
        { key: row.couponPhotoObjectKey, label: "Cupom fiscal" },
        { key: row.receiptObjectKey, label: "Comprovante" },
      ].filter((item): item is { key: string; label: string } => Boolean(item.key && /\.(jpe?g|png|webp)$/i.test(item.key)));
      return documents.map(({ key, label }) => {
        const imageUrl = `/api/fuel/receipt?companyId=${encodeURIComponent(companyId)}&key=${encodeURIComponent(key)}&inline=1`;
        return `<figure><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(label)} do abastecimento ${escapeHtml(row.systemNumber)}"><figcaption>${escapeHtml(label)} | Abastecimento ${escapeHtml(String(row.systemNumber || ""))} | ${escapeHtml(row.entryDate.split("-").reverse().join("/"))} | ${escapeHtml(assetLabel)} | ${escapeHtml(row.supplierName || row.station || "")}</figcaption></figure>`;
      });
    }).join("");
    const popup = window.open("", "_blank");
    if (!popup) { setError(true); setMessage("O navegador bloqueou a janela de impressão. Permita pop-ups para imprimir o relatório."); return; }
    const supplier = filters.supplierId ? suppliers.find((item) => item.id === filters.supplierId)?.name || "" : "Todos";
    const from = filters.from.split("-").reverse().join("/"), to = filters.to.split("-").reverse().join("/");
    const totalVolume = filteredHistory.reduce((sum, row) => sum + row.litersMilli, 0);
    popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Fornecimento de combustível</title><style>@page{size:A4 landscape;margin:8mm}*{box-sizing:border-box}body{font:10px Arial,sans-serif;color:#111;margin:0}header{display:flex;justify-content:space-between}header img{width:105px;max-height:34px;object-fit:contain}.number{text-align:right}h1{text-align:center;font-size:13px;margin:4px 0 7px}.project{text-align:center;font-weight:bold;margin-bottom:6px}.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 10px;border:1px solid #222;padding:5px;margin-bottom:7px}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #333;padding:3px 2px;vertical-align:middle;overflow-wrap:anywhere}thead th{text-align:center;font-size:9px}.fuel-common{background:#e8eef7}.fuel-s10{background:#e4f4ee}.fuel-gasoline{background:#fff1dc}.num{text-align:right;white-space:nowrap}.total{text-align:right;font-weight:bold;margin-top:6px}.approval{margin-top:15px}.approval-title{text-align:center;font-weight:bold;margin-bottom:20px}.signatures{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;text-align:center}.signatures div{border-top:1px solid #222;padding-top:3px}.cn{display:block;font-size:7px}.photo-appendix{page-break-before:always;break-before:page}.photo-appendix h2{text-align:center;font-size:14px;margin:0 0 8mm}.photo-appendix figure{page-break-after:always;break-after:page;text-align:center;margin:0}.photo-appendix img{display:block;max-width:100%;max-height:235mm;margin:0 auto;object-fit:contain}.photo-appendix figcaption{font-size:10px;margin-top:3mm}</style></head><body><header><img src="/assets/sepco1-logo-template.png" alt="SEPCO1"><div class="number"><b>RELATÓRIO Nº</b> ${escapeHtml(filteredHistory[0]?.systemNumber || "")} &nbsp; <b>DATA:</b> ${escapeHtml(new Date().toLocaleDateString("pt-BR"))}</div></header><h1>RELATÓRIO DE FORNECIMENTO DE COMBUSTÍVEL</h1><div class="project">TRECHO 3 - LT 800 kV GRAÇA ARANHA SILVÂNIA</div><div class="meta"><span><b>FORNECEDOR Nº / NOME:</b> ${escapeHtml(supplier)}</span><span><b>CENTRO DE CUSTO:</b> ${escapeHtml(filters.costCenter || "Todos")}</span><span><b>MEDIÇÃO GERAL:</b> ${escapeHtml(from)} a ${escapeHtml(to)}</span><span><b>TOTAL R$:</b> ${escapeHtml(currency(totalAmount))}</span><span><b>EMPRESA:</b> ${escapeHtml(companyName)}</span><span><b>LANÇAMENTOS:</b> ${filteredHistory.length}</span><span><b>VOLUME:</b> ${escapeHtml(liters(totalVolume))}</span></div><table><thead><tr><th colspan="11">VEÍCULO / USUÁRIO</th><th class="fuel-common" colspan="3">ÓLEO DIESEL COMUM</th><th class="fuel-s10" colspan="3">ÓLEO DIESEL S10</th><th class="fuel-gasoline" colspan="3">GASOLINA</th><th rowspan="2">TOTAL</th><th rowspan="2">C. CUSTO</th></tr><tr><th>ID</th><th>Placa</th><th>Série</th><th>Motorista</th><th>Proprietário</th><th>Tipo Equipamento</th><th>Data</th><th>O.S.</th><th>Requisição</th><th>Total KM</th><th>Empresa</th><th>Quant.</th><th>Preço Unit.</th><th>Valor</th><th>Quant.</th><th>Preço Unit.</th><th>Valor</th><th>Quant.</th><th>Preço Unit.</th><th>Valor</th></tr></thead><tbody>${rows || `<tr><td colspan="22">Nenhum abastecimento no período.</td></tr>`}</tbody></table><div class="total">TOTAL GERAL: ${escapeHtml(currency(totalAmount))}</div><div class="approval"><div class="approval-title">CONFERIDO E APROVADO POR:</div><div class="signatures"><div>Gerente</div><div>Subgerente</div><div>Verificador</div></div></div>${photoAttachments ? `<section class="photo-appendix"><h2>FOTOS DOS COMPROVANTES</h2>${photoAttachments}</section>` : ""}<script>const imgs=[...document.images];Promise.all(imgs.map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=img.onerror=resolve;}))).then(()=>window.print())<\/script></body></html>`);
    popup.document.close(); } async function exportFuelExcel() { try { const mod: any = await import("exceljs"); const ExcelJS = mod.default || mod; const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet("Combustivel"); const companyName = companies.find((c) => c.id === companyId)?.tradeName || "SEPCO1"; const supplier = suppliers.find((s) => s.id === filters.supplierId)?.name || "Todos"; const totalAmount = filteredHistory.reduce((sum, r) => sum + r.totalCents, 0); ws.addRow(["RELATÓRIO DE FORNECIMENTO DE COMBUSTÍVEL - TRECHO 3 – LT 800 kV GRAÇA ARANHA SILVÂNIA"]); ws.addRow([`Empresa: ${companyName}`, `Fornecedor: ${supplier}`, `Centro de Custo: ${filters.costCenter || "Todos"}`, `Período: ${filters.from} a ${filters.to}`, `Lançamentos: ${filteredHistory.length}`, `Volume Total (L): ${Number((totalVolume / 1000).toFixed(3))}`, `Total R$: ${Number((totalAmount / 100).toFixed(2))}`]); ws.addRow([]); const hdr = ws.addRow(["ID","Placa","Série","Motorista","Proprietário","Tipo Equipamento","Data","O.S.","Requisição","Total KM","Empresa","Diesel Comum (L)","Diesel Comum Unit.","Diesel Comum R$","Diesel S10 (L)","Diesel S10 Unit.","Diesel S10 R$","Gasolina (L)","Gasolina Unit.","Gasolina R$","Total R$","C. Custo"]); hdr.eachCell((cell) => { cell.font = { bold: true }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE2E8F0" } }; }); const fuelGroup = (p: string) => /gasolina/i.test(p) ? 2 : /s10/i.test(p) ? 1 : 0; for (const row of filteredHistory) { const asset = equipment.find((item) => item.id === row.equipmentId), ext = !row.equipmentId, g = fuelGroup(row.product); const lVal = Number(((row.litersMilli || 0) / 1000).toFixed(3)), uVal = Number(((row.unitPriceMilli || 0) / 1000).toFixed(3)), tVal = Number(((row.totalCents || 0) / 100).toFixed(2)); const gCols = [0, 1, 2].flatMap((idx) => idx === g ? [lVal, uVal, tVal] : [0, 0, 0]); ws.addRow([ext ? (row.externalIdentifier || "") : row.fleetNumber, ext ? "" : (row.plate || ""), asset?.serialNumber || "", row.driverName || asset?.operatorName || "", ext ? (row.externalCompanyName || "") : (asset?.ownerName || ""), ext ? (row.externalAssetType || "") : (asset?.equipmentType || row.description), row.entryDate.split("-").reverse().join("/"), String(row.systemNumber || ""), row.requisitionCoupon || row.rn || "", row.kilometer ?? "", companyName, ...gCols, tVal, row.costCenter || row.maintenanceLocation || ""]); } const totRow = ws.addRow(["","","","","","","","","","","TOTAL GERAL", Number((totalVolume / 1000).toFixed(3)), "", "", "", "", "", "", "", "", Number((totalAmount / 100).toFixed(2)), ""]); totRow.font = { bold: true }; ws.pageSetup = { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, printTitlesRow: "1:4" }; const buf = await wb.xlsx.writeBuffer(); const url = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), a = document.createElement("a"); a.href = url; a.download = `Relatorio_Combustivel_${filters.from}_a_${filters.to}.xlsx`; a.click(); URL.revokeObjectURL(url); } catch (err) { setMessage(err instanceof Error ? err.message : "Erro ao gerar Excel."); setError(true); }
  }
  async function attachReceipt(kind: "requisitionPhotoObjectKey" | "couponPhotoObjectKey", file?: File) {
    if (!file || !companyId) return;
    const payload = new FormData(); payload.set("companyId", companyId); payload.set("file", file);
    setBusy(true);
    try { const res = await fetch("/api/fuel/receipt", { method: "POST", body: payload }); const data = await res.json(); if (!res.ok) throw new Error(data.error || "Falha ao anexar o comprovante."); setForm((current) => ({ ...current, [kind]: data.objectKey })); setMessage(`${kind === "requisitionPhotoObjectKey" ? "Foto da requisição" : "Foto do cupom"} anexada: ${data.fileName}`); setError(false); }
    catch (e) { setMessage(e instanceof Error ? e.message : "Falha ao anexar o comprovante."); setError(true); }
    setBusy(false);
  }
  async function save(event: React.FormEvent) {
    event.preventDefault(); if (!companyId) return;
    setBusy(true); setMessage(""); setError(false);
    const payload = { ...form, companyId, id: editingEntryId || undefined, strict: true, source: "manual", liters: Number(form.liters), unitPrice: Number(form.unitPrice), total: Number(form.liters) * Number(form.unitPrice), kilometer: form.kilometer === "" ? null : Number(form.kilometer), creditAmount: creditAnswer === "yes" ? Number(form.creditAmount || 0) : 0, creditNoteId: creditAnswer === "yes" ? form.creditNoteId : "" };
    const res = editingEntryId
      ? await fetch("/api/fuel", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) })
      : await offlineRequest("/api/fuel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json(); setBusy(false);
    if (!res.ok) { setError(true); setMessage(data.error || "Não foi possível salvar o abastecimento."); return; }
    const savedNumber = Number(data.entries?.[0]?.systemNumber || history.find((row) => row.id === editingEntryId)?.systemNumber || 0);
    if (savedNumber > 0) setNextSystemNumber(savedNumber + 1);
    setMessage(data.queued ? data.message : editingEntryId ? `Abastecimento ${String(savedNumber).padStart(6, "0")} corrigido; o relatório usará os dados atualizados.` : `Abastecimento ${String(savedNumber || nextSystemNumber).padStart(6, "0")} registrado e integrado ao histórico.`); setOpenForm(false); setForm(emptyForm()); setEditingEntryId(""); setCreditAnswer("");
    if (!data.queued) load();
  }

  async function importFile(file?: File) {
    if (!file) return;
    setBusy(true); setImportReport(null); setMessage(""); setError(false);
    try {
      const XLSX = await import("xlsx");
      const workbook = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
      const sheetName = workbook.SheetNames.find((n) => n.toUpperCase().includes("ABASTEC")) || workbook.SheetNames[0];
      const matrix = XLSX.utils.sheet_to_json<any[]>(workbook.Sheets[sheetName], { header: 1, defval: "", raw: true });
      const headerIndex = matrix.findIndex((row) => row.some((v) => /^data$/i.test(String(v).trim())) && row.some((v) => /placa|id/i.test(String(v).trim())));
      if (headerIndex < 0) throw new Error("Cabeçalho padrão não encontrado. Baixe e use o modelo do sistema.");
      const headers = matrix[headerIndex].map((v) => String(v).trim().toLocaleLowerCase("pt-BR"));
      const pick = (row: any[], aliases: string[]) => { const i = headers.findIndex((h) => aliases.some((name) => h === name.toLocaleLowerCase("pt-BR"))); return i < 0 ? "" : row[i]; };
      const toDate = (value: any) => typeof value === "number" ? new Date(Math.round((value - 25569) * 86400 * 1000)).toISOString().slice(0, 10) : value instanceof Date ? value.toISOString().slice(0, 10) : String(value).includes("/") ? String(value).split("/").reverse().join("-") : String(value).slice(0, 10);
      const rows = matrix.slice(headerIndex + 1).filter((r) => r.some(Boolean)).map((row, i) => ({
        entryDate: toDate(pick(row, ["Data"])), entryTime: String(pick(row, ["Hora"])),
        requisitionCoupon: String(pick(row, ["Requisição", "Requisicao", "Cupom", "Requisição / Cupom"])),
        fleetNumber: String(pick(row, ["ID", "Frota"])), plate: String(pick(row, ["Placa"])),
        driverName: String(pick(row, ["Motorista/Operador", "Motorista / Operador", "Motorista", "Pessoa que abasteceu"])),
        station: String(pick(row, ["Posto", "Fornecedor", "Posto / Fornecedor"])),
        maintenanceLocation: String(pick(row, ["Local de manutenção", "Local de manutencao"])),
        costCenter: String(pick(row, ["Canteiro", "Centro de custo"])),
        product: String(pick(row, ["Produto", "Combustível", "Combustivel"]) || "ÓLEO DIESEL S10"),
        productCode: String(pick(row, ["Código", "Codigo"])),
        liters: Number(pick(row, ["Litros abastecidos", "Litros"])),
        unitPrice: Number(pick(row, ["Preço por litro", "Preco por litro", "Valor por litro"])),
        total: Number(pick(row, ["Custo total R$", "Valor total", "Total"])),
        kilometer: Number(pick(row, ["Km Atual", "KM"])) || null,
        hourmeter: Number(pick(row, ["Horímetro Atual", "Horimetro", "Horímetro"])) || null,
        originalExternalId: String(pick(row, ["Nº Comboio", "ID externo", "Identificação externa"])),
        observation: String(pick(row, ["Observação", "Observacao"])),
        rowNumber: i + headerIndex + 2,
      }));
      const res = await offlineRequest("/api/fuel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, source: "spreadsheet", strict: false, fileName: file.name, entries: rows }) });
      const data = await res.json();
      if (!res.ok) { const errors = data.errors || [{ row: 0, error: data.error || "Importação rejeitada." }]; const duplicates = errors.filter((x: any) => /duplicad|repetid/i.test(x.error)).length; setImportReport({ imported: 0, rejected: rows.length, duplicates, errors }); setError(true); setMessage("A planilha não foi gravada. Revise as linhas rejeitadas."); }
      else { const errs = data.errors || []; const dups = Number(data.duplicates || 0); const rej = Number(data.rejected || errs.length); setImportReport({ imported: Number(data.imported || 0), rejected: rej, duplicates: dups, errors: errs }); setError(rej > 0); setMessage(`${data.imported} importado(s)${rej ? ` · ${rej} com erro/duplicado (veja abaixo)` : "."}`); load(); }
    } catch (e) { setError(true); setMessage(e instanceof Error ? e.message : "Planilha inválida."); }
    setBusy(false);
  }

  async function configureConvoy(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError(false);
    const res = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, action: "configure-convoy", equipmentId: configureEquipmentId, maintenanceLocationId: configure.locationId, capacity: Number(configure.capacity), openingBalance: Number(configure.openingBalance), supplierId: configure.supplierId || undefined, costCenter: configure.costCenter }) });
    const data = await res.json(); setBusy(false);
    if (!res.ok) { setError(true); setMessage(data.error || "Não foi possível configurar o comboio."); return; }
    setMessage(`Comboio ${data.convoy.convoyNumber} configurado. A identificação foi gerada e não pode ser alterada manualmente.`); setConfigureEquipmentId(""); setConfigure({ locationId: "", capacity: "", openingBalance: "", supplierId: "", costCenter: "" }); load();
  }

  async function saveMovement(event: React.FormEvent) {
    event.preventDefault(); if (!detail) return; setBusy(true); setError(false);
    const action = movement.type === "distribution" ? "distribution" : "adjustment";
    const res = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, action, convoyId: detail.id, destinationEquipmentId: movement.equipmentId, movementDate: movement.date, quantity: Number(movement.liters), delta: Number(movement.adjustment), observation: movement.reason, referenceKey: crypto.randomUUID() }) });
    const data = await res.json(); setBusy(false);
    if (!res.ok) { setError(true); setMessage(data.error || "Movimentação não realizada."); return; }
    setMessage(action === "distribution" ? "Distribuição registrada; o saldo do comboio e a apropriação foram atualizados." : "Ajuste autorizado registrado no histórico do comboio."); setMovement({ type: "distribution", equipmentId: "", date: today, liters: "", adjustment: "", reason: "" }); setDetail(null); load();
  }

  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-xl font-bold text-slate-900">Painel de abastecimento</h2><p className="text-sm text-slate-500">Compras, estoque individual dos comboios e histórico rastreável.</p></div>
      <div className="flex flex-wrap gap-2"><button className="btn-primary" onClick={() => { setForm(emptyForm()); setEditingEntryId(""); setCreditAnswer(""); setOpenForm(true); }}><Plus size={16}/> Novo abastecimento</button><button className="btn-secondary" onClick={() => setOpenImport((x) => !x)}><Upload size={16}/> Importar planilha</button><a className="btn-secondary" href="/templates/modelo-abastecimento.xlsx" download="1.CONTROLE_DE_ABASTECIMENTO.xlsx"><FileSpreadsheet size={16}/> Planilha padrão</a></div>
    </div>

    {message && <div className={`rounded-xl border p-3 text-sm font-semibold ${error ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>{message}</div>}

    <section className="panel grid items-end gap-3 border-blue-200 bg-blue-50/60 p-4 md:grid-cols-[minmax(16rem,24rem)_1fr]">
      <label className="text-sm font-bold text-slate-700">Empresa ativa no Abastecimento<select required className="input mt-1 bg-white" value={companyId} onChange={(e) => changeCompany(e.target.value)}><option value="">Selecione a empresa</option>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select></label>
    </section>

    <section className="panel grid gap-3 p-4 md:grid-cols-3 xl:grid-cols-6">
      <label className="text-xs font-semibold text-slate-600">Período inicial<input className="input mt-1" type="date" value={filters.from} onChange={(e) => setFilters({ ...filters, from: e.target.value })}/></label>
      <label className="text-xs font-semibold text-slate-600">Período final<input className="input mt-1" type="date" value={filters.to} onChange={(e) => setFilters({ ...filters, to: e.target.value })}/></label>
      <label className="text-xs font-semibold text-slate-600">Fornecedor<select className="input mt-1" value={filters.supplierId} onChange={(e) => setFilters({ ...filters, supplierId: e.target.value })}><option value="">Todos</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label className="text-xs font-semibold text-slate-600">Comboio<select className="input mt-1" value={filters.convoyId} onChange={(e) => setFilters({ ...filters, convoyId: e.target.value })}><option value="">Todos</option>{convoys.map((c) => <option key={c.id} value={c.id}>Comboio {c.convoyNumber} · {c.fleetNumber}</option>)}</select></label>
      <div><label className="text-xs font-semibold text-slate-600">Equipamento da frota</label><EquipmentPicker items={equipment} value={filters.equipmentId} onChange={(value) => setFilters({ ...filters, equipmentId: value })} emptyLabel="Todos" className="input mt-1" /></div>
      <label className="text-xs font-semibold text-slate-600">Centro de custo / Canteiro<select className="input mt-1" value={filters.costCenter} onChange={(e) => setFilters({ ...filters, costCenter: e.target.value })}><option value="">Todos</option>{costCenterOptions.map((x) => <option key={x}>{x}</option>)}</select></label>
    </section>

    <section className="panel flex flex-wrap items-end justify-between gap-3 p-4"><label className="min-w-64 flex-1 text-sm font-semibold">Buscar equipamento / maquinário por ID, placa ou tipo<input className="input mt-1" value={assetSearchFilter} onChange={(e) => setAssetSearchFilter(e.target.value)} placeholder="Ex.: placa, Motosserra, Roçadeira ou empresa terceirizada"/></label><div className="flex flex-wrap gap-2"><button type="button" className="btn-secondary" onClick={exportFuelExcel} disabled={!filteredHistory.length}><Printer size={16}/>Exportar Excel (.xlsx)</button><button type="button" className="btn-secondary" onClick={printFuelReport} disabled={!filteredHistory.length}><Printer size={16}/>Imprimir relatório</button></div></section>

    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="text-sm font-semibold text-blue-900">VOLUME TOTAL (LT)</div><div className="mt-2 text-2xl font-black text-blue-950">{liters(totalLiters)}</div><div className="mt-1 text-xs text-blue-700">Entradas de combustível no período</div></div>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="text-sm font-semibold text-blue-900">VALOR TOTAL (R$)</div><div className="mt-2 text-2xl font-black text-blue-950">{currency(totalValue)}</div><div className="mt-1 text-xs text-blue-700">Compras sem somar distribuições novamente</div></div>
      <button className="rounded-xl border border-red-200 bg-red-50 p-4 text-left" onClick={() => setOpenConvoyList(true)}><div className="text-sm font-semibold text-red-800">TOTAL COMBOIO (SALDO ATUAL)</div><div className="mt-2 text-2xl font-black text-red-900">{liters(convoys.reduce((s, c) => s + c.balanceMilli, 0))}</div><div className="mt-1 text-xs text-red-700">Clique para detalhar os comboios</div></button>
      <button className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-left" onClick={() => setAlertList(true)}><div className="text-sm font-semibold text-amber-900">SALDO EM ALERTA</div><div className="mt-2 text-2xl font-black text-amber-950">{alertConvoys.length}</div><div className="mt-1 text-xs text-amber-800">Comboios abaixo de 40% da capacidade</div></button>
    </div>

    {configureEquipmentId && <section className="panel p-4"><div className="mb-3 flex justify-between"><div><h3 className="font-bold">Configurar comboio</h3><p className="text-sm text-slate-500">A identificação é criada pelo sistema e preservada no cadastro.</p></div><button className="btn-secondary" onClick={() => setConfigureEquipmentId("")}><X size={16}/></button></div><form onSubmit={configureConvoy} className="grid gap-3 md:grid-cols-5">
      <div><label className="text-sm font-semibold">Equipamento</label><EquipmentPicker items={comboioCandidates} value={configureEquipmentId} onChange={setConfigureEquipmentId} required placeholder="Digite ID ou placa do comboio" className="input mt-1" /></div>
      <label className="text-sm font-semibold">Local de manutenção<select required className="input mt-1" value={configure.locationId} onChange={(e) => setConfigure({ ...configure, locationId: e.target.value })}><option value="">Selecione</option>{locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Capacidade (L)<input required min="0.001" step="0.001" type="number" className="input mt-1" value={configure.capacity} onChange={(e) => setConfigure({ ...configure, capacity: e.target.value })}/></label>
      <label className="text-sm font-semibold">Saldo inicial (L)<input min="0" step="0.001" type="number" className="input mt-1" value={configure.openingBalance} onChange={(e) => setConfigure({ ...configure, openingBalance: e.target.value })}/></label>
      <div className="flex items-end"><button disabled={busy} className="btn-primary w-full">Salvar comboio</button></div>
    </form></section>}

    <SpreadsheetImportModal open={openImport} onClose={() => setOpenImport(false)} title="Atualizar Abastecimentos por Planilha" subtitle="Importa lançamentos de abastecimento sem duplicar cupons/requisições já lançados no sistema." confirmLabel="IMPORTAR ABASTECIMENTOS" fields={[{key:"entryDate",label:"Data",aliases:["data"],required:true},{key:"requisitionCoupon",label:"Requisição / Cupom",aliases:["requisicao","cupom"]},{key:"fleetNumber",label:"ID / Frota",aliases:["id","frota"],required:true},{key:"plate",label:"Placa",aliases:["placa"]},{key:"station",label:"Posto / Fornecedor",aliases:["posto","fornecedor"],required:true},{key:"maintenanceLocation",label:"Local de manutenção",aliases:["local de manutencao"]},{key:"costCenter",label:"Canteiro",aliases:["canteiro","centro de custo"]},{key:"product",label:"Produto",aliases:["produto","combustivel"]},{key:"liters",label:"Litros abastecidos",aliases:["litros"],required:true},{key:"unitPrice",label:"Preço por litro",aliases:["preco por litro"]},{key:"total",label:"Custo total R$",aliases:["custo total","valor total"]}]} onDownloadTemplate={() => { const a = document.createElement("a"); a.href = "/templates/modelo-abastecimento.xlsx"; a.download = "1.CONTROLE_DE_ABASTECIMENTO.xlsx"; a.click(); }} analyzeFile={async (file: File) => { const XLSX = await import("xlsx"); const wb = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true }); const sn = wb.SheetNames.find((n) => n.toUpperCase().includes("ABASTEC")) || wb.SheetNames[0]; const mx = XLSX.utils.sheet_to_json<any[]>(wb.Sheets[sn], { header: 1, defval: "", raw: true }); const hIdx = Math.max(0, mx.findIndex((r) => r.some((v) => /^data$/i.test(String(v).trim())) && r.some((v) => /placa|id/i.test(String(v).trim())))); const hd = mx[hIdx].map((v) => String(v).trim()); const hLow = hd.map((v) => v.toLocaleLowerCase("pt-BR")); const pick = (r: any[], ks: string[]) => { const i = hLow.findIndex((h) => ks.some((k) => h === k || h.includes(k))); return i < 0 ? "" : r[i]; }; const toDt = (v: any) => typeof v === "number" && v > 20000 ? new Date(Math.round((v - 25569) * 86400 * 1000)).toISOString().slice(0, 10) : v instanceof Date ? v.toISOString().slice(0, 10) : String(v).includes("/") ? String(v).split("/").reverse().join("-").slice(0, 10) : String(v).slice(0, 10); const items = mx.slice(hIdx + 1).filter((r) => r.some(Boolean)).map((r, i) => { const entryDate = toDt(pick(r, ["data"])), fleetNumber = String(pick(r, ["id", "frota"])).trim(), plate = String(pick(r, ["placa"])).trim().toUpperCase(), coupon = String(pick(r, ["requisição", "requisicao", "cupom"])).trim(), liters = Number(pick(r, ["litros"])) || 0, unitPrice = Number(pick(r, ["preço", "preco", "valor por litro"])) || 0, total = Number(pick(r, ["custo total", "valor total", "total"])) || Number((liters * unitPrice).toFixed(2)), station = String(pick(r, ["posto", "fornecedor"])).trim(), costCenter = String(pick(r, ["canteiro", "centro de custo"])).trim(), product = String(pick(r, ["produto", "combustível", "combustivel"]) || "ÓLEO DIESEL S10").trim(); const dup = (history || []).some((ex: any) => (coupon && String(ex.requisitionCoupon || "").trim() === coupon) || (ex.entryDate === entryDate && (ex.fleetNumber === fleetNumber || (plate && ex.plate === plate)) && Math.abs(Number(ex.liters || 0) - liters) < 0.01)); const invalid = !entryDate || (!fleetNumber && !plate) || liters <= 0; return { rowNumber: hIdx + i + 2, code: fleetNumber || plate || `L${hIdx + i + 2}`, title: `${plate || fleetNumber} · ${entryDate}`, action: invalid ? "error" as const : dup ? "duplicate" as const : "new" as const, reason: invalid ? "Data, ID/Placa ou Litros inválidos" : dup ? "Abastecimento já lançado" : undefined, changes: [{ field: "Data", before: "", after: entryDate }, { field: "Litros", before: "", after: `${liters.toLocaleString("pt-BR", { maximumFractionDigits: 3 })} L` }, { field: "Posto", before: "", after: station || "—" }], summaryCols: { Data: entryDate, Frota: fleetNumber || plate, Placa: plate || "—", Litros: liters.toLocaleString("pt-BR", { maximumFractionDigits: 3 }), Total: total.toFixed(2) }, payload: { entryDate, entryTime: String(pick(r, ["hora"]) || ""), requisitionCoupon: coupon, fleetNumber, plate, driverName: String(pick(r, ["motorista", "operador"]) || ""), station, maintenanceLocation: String(pick(r, ["local de manutenção", "local de manutencao"]) || ""), costCenter, product, productCode: String(pick(r, ["código", "codigo"]) || ""), liters, unitPrice, total, kilometer: Number(pick(r, ["km"])) || null, hourmeter: Number(pick(r, ["horímetro", "horimetro"])) || null, originalExternalId: String(pick(r, ["comboio", "externo"]) || ""), observation: String(pick(r, ["observação", "observacao"]) || ""), rowNumber: hIdx + i + 2 } }; }); return { sheetName: sn, headerRow: hIdx + 1, mappedColumns: hd.filter(Boolean).map((h) => ({ source: h, target: h.toUpperCase() })), items }; }} onConfirmImport={async (validItems: any[]) => { const res = await offlineRequest("/api/fuel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, source: "spreadsheet", strict: false, fileName: "planilha.xlsx", entries: validItems.map((v) => v.payload) }) }); const data = await res.json(); await load(); const errs = data.errors || []; return { total: validItems.length, inserted: Number(data.imported || 0), updated: 0, unchanged: 0, duplicates: Number(data.duplicates || 0), conflicts: 0, errors: errs.length, details: errs.map((er: any) => ({ code: `Linha ${er.row}`, title: "Rejeitado", info: er.error })) }; }} />

    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_370px]">
      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-3">
          <Chart title="Gastos por canteiro" rows={costRows.map(([label, value]) => ({ label, value }))}/>
          <Chart title="Equipamentos com maior gasto" rows={equipmentRows}/>
          <Chart title="Evolução mensal · compras" rows={monthlyRows.map(([label, v]) => ({ label, value: v.value, sub: liters(v.volume) }))}/>
        </div>
        <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Histórico de abastecimentos</h3><p>{filteredHistory.length} lançamento(s) · integra com a apropriação</p></div><Search size={18}/></div><div className="overflow-x-auto"><table className="min-w-[1350px]"><thead><tr><th>Código</th><th>Data / Hora</th><th>ID / Placa</th><th>Motorista</th><th>KM</th><th>Origem</th><th>Litros</th><th>Valor</th><th>Req. / Cupom</th><th>Observação</th><th>Situação</th><th>Fotos / documentos</th><th>Ações</th></tr></thead><tbody>{filteredHistory.length ? filteredHistory.map((e) => <tr key={e.id}><td className="font-bold text-blue-800">{String(e.systemNumber || "-").padStart(6, "0")}</td><td>{e.entryDate?.split("-").reverse().join("/")}{e.entryTime ? ` · ${e.entryTime}` : ""}</td><td><div>{e.fleetNumber} · {e.plate || "-"}</div>{!e.equipmentId && <div className="text-xs text-slate-500">{e.externalAssetType}{e.externalCompanyName ? ` · ${e.externalCompanyName}` : ""}</div>}</td><td>{e.driverName || "-"}</td><td>{e.kilometer == null ? "-" : Number(e.kilometer).toLocaleString("pt-BR")}</td><td>{e.transactionType === "stock_receipt" ? `Comboio ${convoys.find((c) => c.id === e.fuelConvoyId)?.convoyNumber || ""}` : e.station || e.maintenanceLocation || "-"}</td><td>{liters(e.litersMilli)}</td><td>{currency(e.totalCents)}</td><td>{e.requisitionCoupon || e.rn || "-"}</td><td className="max-w-56 whitespace-normal">{e.observation || "-"}</td><td>{e.status === "confirmed" ? "Confirmado" : e.status}</td><td>{[{ key: e.requisitionPhotoObjectKey, label: "Req." }, { key: e.couponPhotoObjectKey, label: "Cupom" }, { key: e.receiptObjectKey, label: "Comprovante" }].filter((document) => document.key).map((document) => <a key={document.key} className="mr-2 text-blue-700 underline" target="_blank" href={"/api/fuel/receipt?companyId=" + encodeURIComponent(companyId) + "&key=" + encodeURIComponent(document.key!)}>{document.label}</a>)}</td><td><div className="flex flex-col gap-1">{e.status === "draft" ? <button type="button" disabled={busy} onClick={() => editFuelEntry(e)} className="row-action"><Pencil size={14}/>Editar</button> : <button type="button" disabled={busy} onClick={() => void requestFuelEntryAction(e, "reopen")} className="row-action">Solicitar correção</button>}<button type="button" disabled={busy} onClick={() => void requestFuelEntryAction(e, "delete")} className="row-action text-red-700"><Trash2 size={14}/>Solicitar exclusão</button></div></td></tr>) : <tr><td colSpan={13} className="py-8 text-center text-slate-500">Nenhum lançamento no período selecionado.</td></tr>}</tbody></table></div></section>
      </div>
      <aside className="space-y-4">
        <section className="panel p-4"><div className="flex items-center justify-between"><div><h3 className="font-bold">Comboios</h3><p className="text-xs text-slate-500">Saldo calculado por movimentação</p></div><button className="btn-secondary" onClick={() => setConfigureEquipmentId(comboioCandidates[0]?.id || "")} disabled={!comboioCandidates.length}><Truck size={15}/>Configurar</button></div><div className="mt-3 space-y-2">{convoys.map((c) => <button key={c.id} onClick={() => { setDetail(c); setAlertList(false); }} className="w-full rounded-lg border p-3 text-left hover:bg-slate-50"><div className="flex justify-between"><span className="font-bold">Comboio {c.convoyNumber} · {c.fleetNumber}</span><span className={`font-bold ${c.percent <= 20 ? "text-red-700" : c.percent < 40 ? "text-amber-700" : "text-emerald-700"}`}>{c.capacityMilli ? `${c.percent.toFixed(1)}%` : "Configurar capacidade"}</span></div><div className="mt-1 flex justify-between text-sm text-slate-600"><span>{c.maintenanceLocation || "Local não definido"}</span><span>{liters(c.balanceMilli)}</span></div></button>)}{!convoys.length && <p className="py-4 text-center text-sm text-slate-500">Nenhum comboio configurado.</p>}</div></section>
        {openForm && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"><form onSubmit={save} className="max-h-[90vh] w-full max-w-3xl space-y-3 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-center justify-between"><h3 className="font-bold">{editingEntryId ? "Corrigir abastecimento" : "Novo abastecimento"}</h3><button type="button" onClick={() => { setOpenForm(false); setEditingEntryId(""); setForm(emptyForm()); }}><X size={18}/></button></div>
          <label className="block text-sm font-semibold">Código automático<input readOnly inputMode="numeric" className="input mt-1 bg-slate-50 font-bold text-blue-900" value={String(nextSystemNumber).padStart(6, "0")}/><span className="mt-1 block text-xs font-normal text-slate-500">Prévia do próximo número; o código confirmado aparece no histórico.</span></label>
          <label className="block text-sm font-semibold">Requisição / Cupom<input className="input mt-1" value={form.requisitionCoupon} onChange={(e) => setForm({ ...form, requisitionCoupon: e.target.value })}/></label>
          <label className="block text-sm font-semibold">Local de manutenção<select required className="input mt-1" value={form.maintenanceLocationId} onChange={(e) => setForm({ ...form, maintenanceLocationId: e.target.value })}><option value="">Selecione</option>{locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
          <div className="grid grid-cols-2 gap-2"><label className="text-sm font-semibold">Data<input required type="date" className="input mt-1" value={form.entryDate} onChange={(e) => setForm({ ...form, entryDate: e.target.value })}/></label><label className="text-sm font-semibold">Hora<input type="time" className="input mt-1" value={form.entryTime} onChange={(e) => setForm({ ...form, entryTime: e.target.value })}/></label></div>
          <label className="block text-sm font-semibold">Origem do equipamento<select className="input mt-1" value={form.assetKind} onChange={(e) => setForm((current) => ({ ...current, assetKind: e.target.value as "fleet" | "external", equipmentId: "", externalIdentifier: "", externalAssetType: "", externalCompanyName: "", externalCompanySupplierId: "", externalDescription: "" }))}><option value="fleet">Equipamento da frota</option><option value="external">Equipamento / veículo externo autorizado</option></select></label>
          {form.assetKind === "fleet" ? <div className="space-y-2"><label className="block text-sm font-semibold">ID / Placa da frota</label><EquipmentPicker items={equipment} value={form.equipmentId} onChange={(id) => { selectEquipment(id); const eq = equipment.find((x) => x.id === id); const autoCredit = Boolean(eq && /COMBOIO|\bCOMB[-\s]?\d/i.test(`${eq.fleetNumber || ""} ${eq.equipmentType || ""} ${eq.description || ""}`)); setForm((c: any) => ({ ...c, equipmentId: id, isConvoyCredit: autoCredit })); }} required placeholder="Digite o ID ou a placa" className="input mt-1" /><button type="button" onClick={() => setForm((c: any) => ({ ...c, isConvoyCredit: !c.isConvoyCredit }))} className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${(form as any).isConvoyCredit ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"}`}><span>⛽ {(form as any).isConvoyCredit ? "✓ Crédito de Comboio ATIVO — entra no saldo deste comboio para distribuir na frota" : "Marcar como Crédito de Comboio (entrada no tanque para distribuir na frota)"}</span><span className="ml-2 shrink-0 rounded-lg bg-white px-2 py-1 font-bold shadow-sm">{(form as any).isConvoyCredit ? "Crédito Sim" : "Marcar Crédito"}</span></button></div> : <div className="space-y-2 rounded-xl border border-blue-200 bg-blue-50/60 p-3"><p className="text-xs text-blue-900">Este lançamento fica separado do cadastro e do quantitativo da frota.</p><label className="block text-sm font-semibold">Tipo do equipamento externo<select required className="input mt-1 bg-white" value={form.externalAssetType} onChange={(e) => setForm({ ...form, externalAssetType: e.target.value, externalCompanyName: "", externalCompanySupplierId: "" })}><option value="">Selecione</option>{externalAssetTypes.map((type) => <option key={type}>{type}</option>)}</select></label><label className="block text-sm font-semibold">Identificação (ID, placa ou patrimônio)<input required className="input mt-1 bg-white" value={form.externalIdentifier} onChange={(e) => setForm({ ...form, externalIdentifier: e.target.value })} placeholder="Ex.: placa, patrimônio ou código interno"/></label><label className="block text-sm font-semibold">Descrição / modelo<input required className="input mt-1 bg-white" value={form.externalDescription} onChange={(e) => setForm({ ...form, externalDescription: e.target.value })} placeholder="Ex.: Motosserra Stihl MS 250"/></label><label className="block text-sm font-semibold">Empresa terceirizada / fornecedora (cadastro de fornecedores)<select required={form.externalAssetType === "Equipamento de empresa terceirizada"} className="input mt-1 bg-white" value={form.externalCompanySupplierId || ""} onChange={(e) => { const selected = suppliers.find((item) => item.id === e.target.value); setForm({ ...form, externalCompanySupplierId: e.target.value, externalCompanyName: selected?.name || "" }); }}><option value="">Selecione o fornecedor</option>{suppliers.map((supplier) => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}</select></label></div>}
          <div className="grid gap-3 sm:grid-cols-2"><label className="block text-sm font-semibold">Motorista / pessoa que abasteceu<input list="fuel-driver-options" className="input mt-1" value={form.driverName} onChange={(e) => setForm({ ...form, driverName: e.target.value })} placeholder="Selecione da lista ou digite um nome avulso"/><datalist id="fuel-driver-options">{drivers.map((driver) => <option key={driver.id} value={driver.name}/>)}</datalist></label><label className="block text-sm font-semibold">KM no abastecimento<input type="number" min="0" step="1" className="input mt-1" value={form.kilometer} onChange={(e) => setForm({ ...form, kilometer: e.target.value })} placeholder="Informe o KM"/></label></div>
          <label className="block text-sm font-semibold">Obra / canteiro (centro de custo)<select required className="input mt-1" value={form.costCenter} onChange={(e) => setForm({ ...form, costCenter: e.target.value })}><option value="">Selecione</option>{costCenterOptions.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
          <label className="block text-sm font-semibold">Observação<textarea rows={3} className="input mt-1 min-h-20 resize-y" value={form.observation} onChange={(e) => setForm({ ...form, observation: e.target.value })} placeholder="Informe detalhes importantes do abastecimento"/></label>

          <label className="block text-sm font-semibold">Posto / Fornecedor<select required className="input mt-1" value={form.supplierId} onChange={(e) => { setForm({ ...form, supplierId: e.target.value, creditNoteId: "", creditAmount: "" }); setCreditAnswer(""); }}><option value="">Selecione</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          {!editingEntryId && supplierCredits.length > 0 && <div className="rounded-lg border-2 border-red-300 bg-red-50 p-3 text-sm text-red-900"><div className="font-bold">Há nota(s) de crédito disponível(is) para {supplierCredits[0].supplierName}.</div><button type="button" className="mt-1 font-bold underline" onClick={() => setShowCreditDetails(true)}>Ver detalhes</button><p className="mt-1">Deseja utilizar uma Nota de Crédito neste abastecimento?</p><div className="mt-2 flex gap-2"><button type="button" className="btn-primary" onClick={() => { setCreditAnswer("yes"); setForm({ ...form, creditNoteId: supplierCredits[0].id, creditAmount: ((supplierCredits[0].remainingCents / 100)).toFixed(2) }); }}>Sim</button><button type="button" className="btn-secondary" onClick={() => { setCreditAnswer("no"); setForm({ ...form, creditNoteId: "", creditAmount: "" }); }}>Não</button></div>{creditAnswer === "yes" && <div className="mt-2 space-y-2"><select required className="input" value={form.creditNoteId} onChange={(e) => setForm({ ...form, creditNoteId: e.target.value, creditAmount: ((supplierCredits.find((c) => c.id === e.target.value)?.remainingCents || 0) / 100).toFixed(2) })}>{supplierCredits.map((c) => <option key={c.id} value={c.id}>NF {c.creditNumber} · disponível {currency(c.remainingCents)}</option>)}</select><div className="text-xs">Valor original: {currency(selectedCredit?.originalCents || 0)} · já usado: {currency((selectedCredit?.originalCents || 0) - (selectedCredit?.remainingCents || 0))} · saldo: {currency(selectedCredit?.remainingCents || 0)}</div><label className="block text-xs font-semibold">Valor a utilizar<input required min="0.01" step="0.01" type="number" className="input mt-1" value={form.creditAmount} onChange={(e) => setForm({ ...form, creditAmount: e.target.value })}/></label></div>}</div>}
          <label className="block text-sm font-semibold">Nota fiscal existente (opcional)<select className="input mt-1" value={form.invoiceId} onChange={(e) => setForm({ ...form, invoiceId: e.target.value })}><option value="">Sem vínculo</option>{invoices.filter((i) => !form.supplierId || i.supplierId === form.supplierId).map((i) => <option key={i.id} value={i.id}>{i.invoiceNumber} · {i.supplierName}</option>)}</select></label>
          <label className="block text-sm font-semibold">Combustível<select className="input mt-1" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}><option>ÓLEO DIESEL S10</option><option>ÓLEO DIESEL S500</option><option>GASOLINA</option><option>ARLA 32</option></select></label>
          <div className="grid grid-cols-2 gap-2"><label className="text-sm font-semibold">Litros<input required min="0.001" step="0.001" type="number" className="input mt-1" value={form.liters} onChange={(e) => setForm({ ...form, liters: e.target.value })}/></label><label className="text-sm font-semibold">Valor por litro<input required min="0.001" step="0.001" type="number" className="input mt-1" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}/></label></div>
          <div className="rounded-lg bg-slate-50 p-3 text-sm font-bold">Valor total: {currency(Math.round(Number(form.liters || 0) * Number(form.unitPrice || 0) * 100))}</div>
          <div className="space-y-3"><span className="block text-sm font-semibold">Fotos da requisição e do cupom (opcional)</span>{([{ key: "requisitionPhotoObjectKey", label: "Foto da requisição" }, { key: "couponPhotoObjectKey", label: "Foto do cupom fiscal" }] as const).map((document) => <div key={document.key} className="rounded-lg border border-slate-200 p-3"><span className="block text-sm font-medium">{document.label}</span><div className="mt-2 grid grid-cols-2 gap-2"><label className="btn-secondary cursor-pointer justify-center"><Camera size={16}/>Tirar foto<input className="hidden" type="file" accept="image/*" capture="environment" disabled={busy} onChange={(e) => { const file = e.target.files?.[0]; if (file) void attachReceipt(document.key, file); e.target.value = ""; }}/></label><label className="btn-secondary cursor-pointer justify-center"><Upload size={16}/>Escolher arquivo<input className="hidden" type="file" accept="image/*" disabled={busy} onChange={(e) => { const file = e.target.files?.[0]; if (file) void attachReceipt(document.key, file); e.target.value = ""; }}/></label></div>{form[document.key] && <span className="mt-2 block text-xs font-semibold text-emerald-700">Anexado a este lançamento.</span>}</div>)}<span className="text-xs font-normal text-slate-500">Cada comprovante fica vinculado ao lançamento e aparece identificado no relatório impresso. Imagem JPG, PNG ou WEBP até 15 MB.</span></div>
          <button disabled={busy || !companyId} className="btn-primary w-full">{busy ? "Salvando..." : editingEntryId ? "Atualizar abastecimento" : "Salvar abastecimento"}</button>
        </form></div>}
      </aside>
    </div>

    {showCreditDetails && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"><section className="max-h-[80vh] w-full max-w-xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-xl font-black">Créditos disponíveis · {supplierCredits[0]?.supplierName}</h3><button onClick={() => setShowCreditDetails(false)}><X/></button></div><div className="mt-4 space-y-2">{supplierCredits.map((c) => <div key={c.id} className="rounded-lg border border-red-200 bg-red-50 p-3"><b>Nota {c.creditNumber}</b><div className="mt-1 text-sm">Emissão: {c.issueDate} · Original: {currency(c.originalCents)} · Utilizado: {currency(c.originalCents - c.remainingCents)} · Saldo disponível: {currency(c.remainingCents)}</div></div>)}</div></section></div>}
    {openConvoyList && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"><section className="max-h-[85vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-xl font-black">Detalhamento dos comboios</h3><button onClick={() => setOpenConvoyList(false)}><X/></button></div><div className="mt-4 space-y-2">{convoys.map((c) => <button key={c.id} onClick={() => { setOpenConvoyList(false); setDetail(c); }} className="w-full rounded-lg border p-3 text-left hover:bg-slate-50"><div className="flex flex-wrap justify-between gap-2"><b>Comboio {c.convoyNumber} / {c.fleetNumber}</b><b className={c.percent <= 20 ? "text-red-700" : c.percent < 40 ? "text-amber-700" : "text-emerald-700"}>{c.percent.toFixed(1)}% / {liters(c.balanceMilli)}</b></div><div className="mt-1 text-sm text-slate-600">Local: {c.maintenanceLocation || "não definido"} / Canteiro: {c.costCenter || "não definido"} / Fornecedor: {c.supplierName || "não definido"} / Capacidade: {liters(c.capacityMilli)}</div></button>)}{!convoys.length && <p className="py-6 text-center text-slate-500">Nenhum comboio cadastrado.</p>}</div></section></div>}
    {detail && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"><section className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"><div className="flex justify-between"><div><h3 className="text-xl font-black">Comboio {detail.convoyNumber} · {detail.fleetNumber}</h3><p className="text-sm text-slate-500">{detail.maintenanceLocation} · {detail.costCenter || "Canteiro não definido"} · Fornecedor: {detail.supplierName || "não definido"}</p></div><button onClick={() => setDetail(null)}><X/></button></div><div className="mt-4 grid gap-3 sm:grid-cols-4"><Mini label="Capacidade" value={liters(detail.capacityMilli)}/><Mini label="Saldo atual" value={liters(detail.balanceMilli)}/><Mini label="Saldo percentual" value={detail.capacityMilli ? `${detail.percent.toFixed(1)}%` : "Sem capacidade"}/><Mini label="Situação" value={detail.percent <= 20 ? "Crítico" : detail.percent < 40 ? "Atenção" : "Normal"}/></div>{error && message && <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">{message}</div>}<form onSubmit={saveMovement} className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-4"><label className="text-sm font-semibold">Movimentação<select className="input mt-1" value={movement.type} onChange={(e) => setMovement({ ...movement, type: e.target.value })}><option value="distribution">Distribuição para equipamento</option><option value="adjustment">Ajuste autorizado</option></select></label><label className="text-sm font-semibold">Data<input required type="date" className="input mt-1" value={movement.date} onChange={(e) => setMovement({ ...movement, date: e.target.value })}/></label>{movement.type === "distribution" ? <label className="text-sm font-semibold">Equipamento destino<select required className="input mt-1" value={movement.equipmentId} onChange={(e) => setMovement({ ...movement, equipmentId: e.target.value })}><option value="">Selecione</option>{equipment.filter((x) => x.id !== detail.equipmentId).map((e) => <option key={e.id} value={e.id}>{e.fleetNumber} · {e.plate || e.description}</option>)}</select></label> : <label className="text-sm font-semibold">Variação (L, + ou −)<input required type="number" step="0.001" className="input mt-1" value={movement.adjustment} onChange={(e) => setMovement({ ...movement, adjustment: e.target.value })}/></label>}{movement.type === "distribution" && <label className="text-sm font-semibold">Litros<input required min="0.001" step="0.001" type="number" className="input mt-1" value={movement.liters} onChange={(e) => setMovement({ ...movement, liters: e.target.value })}/></label>}<label className="text-sm font-semibold md:col-span-2">Motivo / observação<input required={movement.type === "adjustment"} className="input mt-1" value={movement.reason} onChange={(e) => setMovement({ ...movement, reason: e.target.value })}/></label><div className="flex items-end"><button disabled={busy} className="btn-primary w-full">Registrar movimentação</button></div></form><h4 className="mt-5 font-bold">Movimentações recentes</h4><div className="mt-2 max-h-56 overflow-auto"><table className="w-full text-sm"><thead><tr><th>Data</th><th>Tipo</th><th>Quantidade</th><th>Valor</th><th>Destino / fornecedor</th><th>Ação</th></tr></thead><tbody>{movementHistory.filter((h) => h.convoyId === detail.id).map((h) => <tr key={h.id}><td>{h.movementDate}</td><td>{h.movementType}</td><td>{liters(h.quantityMilli)}</td><td>{currency(h.totalCents)}</td><td>{h.destinationEquipment || h.supplierName || "-"}</td><td><button type="button" className="btn-secondary !px-2 !py-1 text-xs text-red-700" onClick={async () => { if (!window.confirm("Excluir e estornar esta movimentação do saldo do comboio?")) return; const r = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, action: "delete-movement", movementId: h.id }) }); if (r.ok) { await load(); setDetail((cur: any) => cur ? { ...cur, balanceMilli: Math.max(0, Number(cur.balanceMilli || 0) - Number(h.deltaMilli ?? h.quantityMilli ?? 0)) } : null); } }}>Excluir</button></td></tr>)}</tbody></table></div></section></div>}
    {alertList && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"><section className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-xl font-black">Comboios em atenção ou situação crítica</h3><button onClick={() => setAlertList(false)}><X/></button></div><div className="mt-4 space-y-2">{alertConvoys.map((c) => <button key={c.id} onClick={() => { setAlertList(false); setDetail(c); }} className="w-full rounded-lg border border-amber-200 bg-amber-50 p-3 text-left"><b>Comboio {c.convoyNumber} · {c.fleetNumber}</b><span className="float-right">{c.percent.toFixed(1)}% · {liters(c.balanceMilli)}</span><div className="text-sm">{c.maintenanceLocation} · {c.costCenter}</div></button>)}{!alertConvoys.length && <div className="p-4 text-center text-slate-500">Nenhum comboio abaixo de 40%.</div>}</div></section></div>}
  </div>;
}

function EquipmentPicker({ items, value, onChange, required = false, placeholder = "Digite o ID ou a placa", className = "", emptyLabel }: { items: EquipmentOption[]; value: string; onChange: (value: string) => void; required?: boolean; placeholder?: string; className?: string; emptyLabel?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const selected = items.find((item) => item.id === value);
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
  const matches = items.filter((item) => normalize(`${item.fleetNumber} ${item.plate || ""} ${item.description}`).includes(normalize(query.trim()))).slice(0, 80);

  useEffect(() => {
    if (selected) setQuery(`${selected.fleetNumber} • ${selected.plate || selected.description}`);
  }, [value, selected?.id, items]);

  function choose(item: EquipmentOption) {
    onChange(item.id);
    setQuery(`${item.fleetNumber} • ${item.plate || item.description}`);
    setOpen(false);
    inputRef.current?.setCustomValidity("");
  }

  return <div className="relative">
    <input ref={inputRef} required={required} className={className} value={query} placeholder={placeholder} autoComplete="off" onFocus={() => setOpen(true)} onBlur={() => window.setTimeout(() => setOpen(false), 120)} onChange={(event) => { setQuery(event.target.value); onChange(""); setOpen(true); inputRef.current?.setCustomValidity(required && event.target.value ? "Selecione um equipamento da lista." : ""); }} onKeyDown={(event) => { if (event.key === "Enter" && open) { event.preventDefault(); if (matches[0]) choose(matches[0]); } if (event.key === "Escape") setOpen(false); }} />
    {open && <div className="absolute z-40 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
      {emptyLabel && <button type="button" className="block w-full px-3 py-2 text-left text-sm hover:bg-blue-50" onMouseDown={(event) => event.preventDefault()} onClick={() => { onChange(""); setQuery(""); setOpen(false); }}>{emptyLabel}</button>}
      {matches.map((item) => <button type="button" key={item.id} className="block w-full px-3 py-2 text-left text-sm hover:bg-blue-50" onMouseDown={(event) => event.preventDefault()} onClick={() => choose(item)}><span className="font-semibold">{item.fleetNumber}</span><span> • {item.plate || item.description}</span>{item.plate && <span className="block pl-1 text-xs text-slate-500">{item.description}</span>}</button>)}
      {!matches.length && <div className="px-3 py-2 text-sm text-slate-500">Nenhum equipamento encontrado.</div>}
    </div>}
  </div>;
}

function Mini({ label, value }: { label: string; value: string }) { return <div className="rounded-lg border p-3"><div className="text-xs font-semibold text-slate-500">{label}</div><div className="mt-1 font-bold">{value}</div></div>; }
function Chart({ title, rows }: { title: string; rows: { label: string; value: number; sub?: string }[] }) { const max = Math.max(1, ...rows.map((r) => r.value)); return <section className="panel p-4"><h3 className="font-bold">{title}</h3><div className="mt-3 space-y-3">{rows.length ? rows.map((r) => <div key={r.label}><div className="mb-1 flex justify-between gap-2 text-xs"><span className="truncate">{r.label}</span><b>{currency(r.value)}{r.sub ? ` · ${r.sub}` : ""}</b></div><div className="h-2 rounded bg-slate-100"><div className="h-2 rounded bg-blue-700" style={{ width: `${Math.max(4, r.value / max * 100)}%` }}/></div></div>) : <p className="py-3 text-sm text-slate-500">Sem dados no período.</p>}</div></section>; }

