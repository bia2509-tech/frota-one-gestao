import ExcelJS from "exceljs";
ï»¿import { exportMaintenanceOrderXlsx } from "@/lib/exportMaintenanceOrderXlsx";
"use client";
const selectedType = '';

const getVal = (..._keys: string[]) => '';

const safeStr = (v: any) => (v === null || v === undefined ? '' : String(v));
const parseNum = (v: any) => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const s = String(v ?? '').trim(); if (!s) return 0; const normalized = s.includes(',') && s.includes('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(',', '.'); const n = Number(normalized.replace(/[^\d.-]/g, '')); return Number.isFinite(n) ? n : 0; };

function FieldFuel({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700"><span>{label}</span>{children}</label>;
}

import { useEffect, useMemo, useRef, useState } from "react";
import FuelManagementPage from "@/components/fuel-management-page";
import { SpreadsheetImportModal } from "@/components/spreadsheet-import-modal";
import { countContractMonthsInclusive } from "@/lib/contracts-finance";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  BarChart3,
  AlertTriangle,
  Bell,
  Building2,
  CalendarClock,
  CarFront,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Fuel,
  Gauge,
  HardHat,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Package,
  Tags,
  MapPin,
  Users,
  Pencil,
  Trash2,
  ShieldCheck,
  Truck,
  Upload,
  Mail,
  Printer,
  Wrench,
  DatabaseBackup,
  Download,
  RefreshCw,
  Wifi,
  WifiOff,
  X,
  DollarSign,
} from "lucide-react";

const countContractBillableDays = (startsAt: string, endsAt: string) => countContractMonthsInclusive(startsAt, endsAt) * 30;

function downloadStandardTemplate(path: string, fileName: string) {
  const link = document.createElement("a");
  link.href = path;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function chineseUppercaseMoney(cents: number) {
  const digits = ["é›¶", "å£¹", "è´°", "å", "è‚†", "ä¼", "é™†", "æŸ’", "æŒ", "çŽ–"];
  const units = ["", "æ‹¾", "ä½°", "ä»Ÿ"];
  const groups = ["", "ä¸‡", "äº¿", "å…†"];
  const integerToChinese = (value: number) => {
    if (value === 0) return "é›¶";
    let result = "", groupIndex = 0, pendingZero = false;
    while (value > 0) {
      const group = value % 10000;
      if (group) {
        let text = "", localZero = false;
        for (let index = 0, part = group; index < 4; index += 1, part = Math.floor(part / 10)) {
          const digit = part % 10;
          if (digit) { text = digits[digit] + units[index] + (localZero ? "é›¶" : "") + text; localZero = false; }
          else if (text) localZero = true;
        }
        result = text.replace(/é›¶+$/g, "") + groups[groupIndex] + (pendingZero && result ? "é›¶" : "") + result;
        pendingZero = group < 1000;
      } else if (result) pendingZero = true;
      value = Math.floor(value / 10000); groupIndex += 1;
    }
    return result.replace(/é›¶+/g, "é›¶").replace(/é›¶$/g, "");
  };
  const safe = Math.max(0, Math.round(Number(cents) || 0));
  const integer = Math.floor(safe / 100), jiao = Math.floor((safe % 100) / 10), fen = safe % 10;
  return `é›·äºšå°”${integerToChinese(integer)}å…ƒ${jiao ? `${digits[jiao]}è§’` : fen ? "é›¶" : "æ•´"}${fen ? `${digits[fen]}åˆ†` : ""}`;
}
import { flushOfflineQueue, offlineQueueCount, offlineRequest } from "@/lib/offline";
type Screen =
  | "VisÃ£o geral"
  | "Contratos"
  | "Equipamentos"
  | "ManutenÃ§Ã£o"
  | "Ordens de ServiÃ§o"
  | "ServiÃ§os rÃ¡pidos"
  | "Partes diÃ¡rias"
  | "Abastecimento"
  | "Notas fiscais"
  | "ApropriaÃ§Ã£o"
  | "RelatÃ³rios"
  | "Obras e serviÃ§os"
  | "Empresas"
  | "Central administrativa"
  | "UsuÃ¡rios e permissÃµes"
  | "Backup e sincronizaÃ§Ã£o"
  | "Cadastros";
type Language = "pt" | "zh" | "bilingual";

const zh: Record<string, string> = {
  "VisÃ£o geral": "æ€»è§ˆ",
  Contratos: "åˆåŒ",
  Equipamentos: "è®¾å¤‡",
  ManutenÃ§Ã£o: "ç»´ä¿®",
  "Ordens de ServiÃ§o": "å·¥å•",
  "Ordem de ServiÃ§os": "å·¥å•ç®¡ç†",
  "GestÃ£o de manutenÃ§Ã£o, peÃ§as e serviÃ§os": "ç»´ä¿®ã€é…ä»¶ä¸ŽæœåŠ¡ç®¡ç†",
  "Detalhes da Ordem de ServiÃ§o": "å·¥å•è¯¦æƒ…",
  "Alterar / editar": "ä¿®æ”¹ / ç¼–è¾‘",
  "NÃºmero da O.S.": "å·¥å•ç¼–å·",
  "Abertura": "ç”³è¯·æ—¥æœŸ",
  "Encerramento": "å®Œå·¥æ—¥æœŸ",
  "Em aberto": "è¿›è¡Œä¸­",
  "Status da O.S.": "å·¥å•çŠ¶æ€",
  "SituaÃ§Ã£o do fluxo": "æµç¨‹çŠ¶æ€",
  "Tipo de manutenÃ§Ã£o": "ç»´ä¿®ç±»åž‹",
  "Tipo de serviÃ§o": "æœåŠ¡ç±»åž‹",
  "ClassificaÃ§Ã£o da Ficha": "ç»´ä¿®æ€§è´¨",
  "Centro de custo": "æˆæœ¬ä¸­å¿ƒ",
  "ResponsÃ¡vel": "ç”³è¯·äºº",
  "HorÃ­metro": "å°æ—¶è¡¨",
  "DescriÃ§Ã£o": "æƒ…å†µæè¿°",
  "Total da O.S.": "å·¥å•æ€»é¢",
  "Voltar Ã  lista": "è¿”å›žåˆ—è¡¨",
  "Exportar PDF / Ficha": "å¯¼å‡º PDF / ç”³è¯·è¡¨",
  "Exportar Excel (.xlsx)": "å¯¼å‡º Excel (.xlsx)",
  "Solicitar aprovaÃ§Ã£o da Ficha": "æäº¤å®¡æ‰¹",
  "Fluxo da Ordem de ServiÃ§o": "å·¥å•æµç¨‹",
  "Regra financeira": "è´¢åŠ¡è§„åˆ™",
  "PeÃ§as e ServiÃ§os â€” Adicionar Item": "é…ä»¶ä¸ŽæœåŠ¡ â€” æ·»åŠ é¡¹ç›®",
  "Tipo *": "ç±»åž‹ *",
  "Produto / ServiÃ§o *": "é¡¹ç›®åç§° *",
  "Quantidade *": "æ•°é‡ *",
  "Vlr. UnitÃ¡rio (R$) *": "å•ä»· (R$) *",
  "Desconto (R$)": "æŠ˜æ‰£ (R$)",
  "Total do Item": "é¡¹ç›®æ€»é¢ (R$)",
  "Quando houver compra": "æ¶‰åŠé‡‡è´­æ—¶",
  "PeÃ§as compradas ou serviÃ§os terceirizados devem ser registrados na O.S. Compra e serviÃ§os, vinculada a esta manutenÃ§Ã£o.": "å¤–è´­é…ä»¶æˆ–å¤–åŒ…æœåŠ¡é¡»ç™»è®°åœ¨å…³è”æœ¬ç»´ä¿®å•çš„é‡‡è´­ä¸ŽæœåŠ¡å·¥å•ä¸­ã€‚",
  "Nenhum equipamento vinculado.": "æš‚æ— å…³è”è®¾å¤‡ã€‚",
  "1. TIPO DE CONTRATO :": "1. åˆåŒç±»åž‹ï¼š",
  "Modalidade de cobranÃ§a": "è®¡è´¹æ–¹å¼",
  "Total Geral": "æ€»è®¡",
  "ADITIVO I": "è¡¥å……åè®® I",
  "Data de InÃ­cio": "å¼€å§‹æ—¥æœŸ",
  "Valor UnitÃ¡rio": "å•ä»·",
  "Tempo de Contrato": "åˆåŒæœŸé™",
  "Tempo Aditivo": "è¡¥å……æœŸé™",
  "Quant. Total": "æ€»æ•°é‡",
  "Valor Un+mob/desmob": "å•ä»·+è¿›é€€åœºè´¹",
  "VALOR TOTAL DO ANEXO :": "é™„ä»¶æ€»é‡‘é¢ï¼š",
  "Acompanhamento da formalizaÃ§Ã£o": "åˆåŒç­¾ç½²è¿›åº¦è·Ÿè¸ª",
  "Acompanhe o envio ao JurÃ­dico e as pendÃªncias atÃ© a conclusÃ£o.": "è·Ÿè¸ªæ³•åŠ¡å®¡æ ¸è¿›åº¦åŠå¾…åŠžäº‹é¡¹ç›´è‡³å®Œæˆã€‚",
  "NÃ£o informado": "æœªå¡«å†™",
  "Em preparaÃ§Ã£o": "å‡†å¤‡ä¸­",
  "Pendente no JurÃ­dico": "æ³•åŠ¡å¾…å¤„ç†",
  "Aguardando documentos": "ç­‰å¾…èµ„æ–™",
  "PendÃªncia / observaÃ§Ã£o": "å¾…åŠž / å¤‡æ³¨",
  "DiÃ¡ria": "æŒ‰æ—¥è®¡è´¹",
  "QuilÃ´metro": "æŒ‰å…¬é‡Œè®¡è´¹",
  "PerÃ­odo individual": "ç‹¬ç«‹å‘¨æœŸ",
  "Documentos do contrato": "åˆåŒæ–‡ä»¶",
  "Anexe a proposta assinada e o Anexo I. Outros documentos fica opcional para anexos adicionais.": "è¯·ä¸Šä¼ å·²ç­¾ç½²çš„æŠ¥ä»·å•åŠé™„ä»¶ Iï¼Œå…¶ä»–æ–‡ä»¶ä½œä¸ºè¡¥å……é™„ä»¶é€‰å¡«ã€‚",
  "Proposta assinada": "å·²ç­¾ç½²æŠ¥ä»·å•",
  "Anexo I": "é™„ä»¶ I",
  "Outros documentos": "å…¶ä»–æ–‡ä»¶",
  "Enviado em": "å‘é€æ—¥æœŸ",
  "Nenhum documento anexado a este contrato.": "æœ¬åˆåŒå°šæœªä¸Šä¼ ä»»ä½•é™„ä»¶ã€‚",
  "UsuÃ¡rio": "æ“ä½œäºº",
  "O botÃ£o": "è¯¥æŒ‰é’®",
  "permite escolher entre primeiro contrato ou aditivo e incluir vÃ¡rios equipamentos com datas e valores individuais.": "å¯é€‰æ‹©é¦–ä»½åˆåŒæˆ–è¡¥å……åè®®ï¼Œå¹¶å½•å…¥å¤šå°è®¾å¤‡åŠå„è‡ªçš„èµ·æ­¢æ—¥æœŸä¸Žå•ä»·ã€‚",
  "VigÃªncia": "æœ‰æ•ˆæœŸ",
  "IdentificaÃ§Ã£o": "åŸºæœ¬è¯†åˆ«",
  "ReferÃªncia": "å‚è€ƒç¼–å·",
  "InformaÃ§Ã£o": "ä¿¡æ¯",
  "MÃ³dulo": "æ¨¡å—",
  "DecisÃ£o": "å®¡æ‰¹å†³å®š",
  "Dados cadastrais e histÃ³rico completo da manutenÃ§Ã£o": "åŸºç¡€æ¡£æ¡ˆåŠå®Œæ•´ç»´ä¿®åŽ†å²",
  "Dados do equipamento": "è®¾å¤‡åŸºæœ¬èµ„æ–™",
  "ManutenÃ§Ã£o preventiva e corretiva": "é¢„é˜²æ€§ä¿å…»ä¸Žæ•…éšœç»´ä¿®",
  "ElÃ©trico": "ç”µåŠ¨",
  "HÃ­brido": "æ··åˆåŠ¨åŠ›",
  "ProprietÃ¡rio": "è‡ªæœ‰è®¾å¤‡",
  "Selecione um fornecedor cadastrado": "é€‰æ‹©å·²ç™»è®°ä¾›åº”å•†",
  "Aguardando mobilizaÃ§Ã£o": "å¾…è¿›åœº",
  "DisponÃ­vel": "å¯ç”¨",
  "Os anexos estÃ£o liberados. Ao escolher o primeiro arquivo, o sistema salvarÃ¡ automaticamente o equipamento como": "é™„ä»¶ä¸Šä¼ å·²è§£é”ã€‚é€‰æ‹©é¦–ä¸ªæ–‡ä»¶åŽï¼Œç³»ç»Ÿå°†è‡ªåŠ¨ä¿å­˜è®¾å¤‡çŠ¶æ€ä¸º",
  "Informe antes o NÂº da frota/ID e o Equipamento.": "è¯·å…ˆå¡«å†™è½¦é˜Ÿç¼–å·/IDåŠè®¾å¤‡åç§°ã€‚",
  "Leitura automÃ¡tica:": "è‡ªåŠ¨è¯†åˆ«ï¼š",
  "Frente de serviÃ§o": "ä½œä¸šé¢",
  "Selecione uma frente cadastrada": "é€‰æ‹©å·²ç™»è®°ä½œä¸šé¢",
  "Selecione um centro de custo": "é€‰æ‹©æˆæœ¬ä¸­å¿ƒ",
  "Selecione um profissional cadastrado": "é€‰æ‹©å·²ç™»è®°äººå‘˜",
  "ObservaÃ§Ãµes": "å¤‡æ³¨",
  "KM/HorÃ­metro": "å…¬é‡Œæ•° / å°æ—¶è¡¨",
  "Nenhuma manutenÃ§Ã£o registrada para este equipamento.": "è¯¥è®¾å¤‡æš‚æ— ç»´ä¿®è®°å½•ã€‚",
  "Em manutenÃ§Ã£o": "ç»´ä¿®ä¸­",
  "Ordenar: Placa": "æŽ’åºï¼šè½¦ç‰Œå·",
  "Ordenar: Equipamento": "æŽ’åºï¼šè®¾å¤‡åç§°",
  "Ordenar: Marca": "æŽ’åºï¼šå“ç‰Œ",
  "Importar O.S. operacional": "å¯¼å…¥è¿è¥ç»´ä¿®å·¥å•",
  "Cria os cÃ³digos da O.S. para vincular por equipamento e data": "ç”Ÿæˆå·¥å•ç¼–å·ä»¥ä¾¿æŒ‰è®¾å¤‡å’Œæ—¥æœŸå…³è”",
  "Aceita XLSX, XLS ou CSV. Localiza o equipamento pelo ID/Frota ou pela placa.": "æ”¯æŒ XLSXã€XLS æˆ– CSV æ–‡ä»¶ï¼ŒæŒ‰ ID/è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰ŒåŒ¹é…è®¾å¤‡ã€‚",
  "Colunas reconhecidas: Data, ID/Frota, Placa, SituaÃ§Ã£o, O.S., horÃ­metro e KM": "è¯†åˆ«åˆ—åï¼šæ—¥æœŸã€ID/è½¦é˜Ÿç¼–å·ã€è½¦ç‰Œã€çŠ¶æ€ã€å·¥å•å·ã€å°æ—¶è¡¨åŠå…¬é‡Œæ•°",
  "Importar manutenÃ§Ã£o operacional do FrotaManu.com": "ä»Ž FrotaManu.com å¯¼å…¥è¿è¥ç»´ä¿®è®°å½•",
  "Mapeamento da planilha": "è¡¨æ ¼åˆ—æ˜ å°„",
  "NÃ£o mapear": "ä¸æ˜ å°„",
  "PrÃ©via e validaÃ§Ã£o automÃ¡tica": "é¢„è§ˆä¸Žè‡ªåŠ¨æ ¡éªŒ",
  "ValidaÃ§Ã£o pelo cadastro": "æŒ‰åŸºç¡€æ¡£æ¡ˆæ ¡éªŒ",
  "Resultado / erro": "ç»“æžœ / é”™è¯¯",
  "Linhas com erro ficam fora da importaÃ§Ã£o; vocÃª poderÃ¡ corrigir o mapeamento antes de confirmar.": "é”™è¯¯è¡Œå°†ä¸ä¼šå¯¼å…¥ï¼›ç¡®è®¤å‰å¯å…ˆä¿®æ­£åˆ—æ˜ å°„ã€‚",
  "Scanner da importaÃ§Ã£o": "å¯¼å…¥æ‰«ææ£€æŸ¥",
  "ConferÃªncia linha por linha do que entrou e do que precisa de correÃ§Ã£o.": "é€è¡Œæ ¸å¯¹å·²å¯¼å…¥æ•°æ®åŠéœ€ä¿®æ­£é¡¹ã€‚",
  "Baixar relatÃ³rio de conferÃªncia": "ä¸‹è½½æ ¸å¯¹æŠ¥å‘Š",
  "Tipo de erro": "é”™è¯¯ç±»åž‹",
  "A empresa selecionada fica disponÃ­vel neste computador mesmo sem internet.": "æ‰€é€‰å…¬å¸èµ„æ–™å·²ç¼“å­˜è‡³æœ¬ç”µè„‘ï¼Œç¦»çº¿çŠ¶æ€ä¸‹ä¹Ÿå¯æ­£å¸¸ä½¿ç”¨ã€‚",
  "Se ainda nÃ£o existir, serÃ¡ criada como referÃªncia operacional para posterior ficha de aprovaÃ§Ã£o.": "è‹¥å°šä¸å­˜åœ¨ï¼Œå°†ä½œä¸ºè¿è¥å‚è€ƒå·¥å•åˆ›å»ºï¼Œä¾›åŽç»­å®¡æ‰¹ç”³è¯·è¡¨å…³è”ã€‚",
  "Existe O.S. operacional neste perÃ­odo": "æœ¬å‘¨æœŸå†…å­˜åœ¨è¿è¥ç»´ä¿®å·¥å•",
  "Confira os dados e confirme se esta Parte DiÃ¡ria deve ser lanÃ§ada como M â€” ManutenÃ§Ã£o.": "è¯·æ ¸å¯¹æ•°æ®å¹¶ç¡®è®¤æœ¬æ¡æ—¥æŠ¥æ˜¯å¦æŒ‰ M â€” ç»´ä¿®å½•å…¥ã€‚",
  "AtÃ©": "è‡³",
  "24 horas": "24å°æ—¶",
  "1 dia": "1å¤©",
  "48 horas": "48å°æ—¶",
  "2 dias": "2å¤©",
  "72 horas": "72å°æ—¶",
  "3 dias": "3å¤©",
  "Todos os cadastros": "å…¨éƒ¨åŸºç¡€æ¡£æ¡ˆ",
  "Importar Excel do efetivo": "å¯¼å…¥èŠ±åå†Œ Excel",
  "lanÃ§amento(s) salvo(s) neste aparelho e ainda nÃ£o confirmado(s) na base": "æ¡è®°å½•å·²æš‚å­˜æœ¬æœºï¼Œå°šæœªåŒæ­¥è‡³äº‘ç«¯æ•°æ®åº“",
  "Nenhum alerta real identificado para a SEPCO1.": "æš‚æœªå‘çŽ° SEPCO1 å¼‚å¸¸é¢„è­¦ã€‚",
  "Os registros desta empresa permanecem isolados das demais empresas administradas.": "æœ¬å…¬å¸æ•°æ®ä¸Žå…¶ä»–å—ç®¡å…¬å¸å®Œå…¨éš”ç¦»ã€‚",
  "O acesso aos mÃ³dulos Ã© definido em": "å„æ¨¡å—è®¿é—®æƒé™è®¾ç½®ä½ç½®ï¼š",
  "usam o mesmo critÃ©rio: valor do equipamento + valor do operador/mÃ£o de obra.": "é‡‡ç”¨ç›¸åŒè®¡è´¹æ ‡å‡†ï¼šè®¾å¤‡ç§Ÿèµè´¹ + æ“ä½œæ‰‹/äººå·¥è´¹ã€‚",
  "Somente se nÃ£o estiver na O.S.": "ä»…å½“æœªå½•å…¥å·¥å•æ—¶å¡«å†™",
  "Preenchido pela O.S.": "ç”±å·¥å•è‡ªåŠ¨å¡«å……",
  "DescriÃ§Ã£o do material, serviÃ§o ou necessidade": "ç‰©æ–™ã€æœåŠ¡æˆ–éœ€æ±‚æè¿°",
  "CondiÃ§Ãµes especiais, escopo, justificativas ou informaÃ§Ãµes para a aprovaÃ§Ã£o": "ç‰¹æ®Šæ¡æ¬¾ã€æœåŠ¡èŒƒå›´ã€è¯´æ˜Žç†ç”±æˆ–å®¡æ‰¹å‚è€ƒä¿¡æ¯",
  "Selecione um profissional": "è¯·é€‰æ‹©äººå‘˜",
"Imprimir RelatÃ³rio Executivo": "æ‰“å°æ‰§è¡ŒæŠ¥å‘Š",
"Equipamentos Gerenciados": "åœ¨ç®¡è®¾å¤‡",
"O.S. em Andamento": "è¿›è¡Œä¸­å·¥å•",
"Custos Adicionais": "é™„åŠ è´¹ç”¨",
"SituaÃ§Ã£o da Frota": "è½¦é˜ŸçŠ¶æ€",
"Volume Total": "æ€»åŠ æ²¹é‡",
"Valor Total": "æ€»é‡‘é¢",
"Exibir consumo prÃ³prio de comboio": "æ˜¾ç¤ºåŠ æ²¹è½¦è‡ªç”¨æ¶ˆè€—",
"VisÃ£o geral e vigÃªncia": "æ€»è§ˆä¸Žæœ‰æ•ˆæœŸ",
"Total de lanÃ§amentos no perÃ­odo": "æœ¬æœŸå¡«æŠ¥æ€»æ•°",
"Preventiva e corretiva": "é¢„é˜²æ€§ä¸Žçº æ­£æ€§",
"MTTR (tempo mÃ©dio)": "MTTRï¼ˆå¹³å‡ä¿®å¤æ—¶é—´ï¼‰",
"Equip. em atraso": "é€¾æœŸè®¾å¤‡",
"Tempo mÃ©dio manut.": "å¹³å‡ç»´ä¿®æ—¶é•¿",
"Vencem em atÃ© 30 dias": "30å¤©å†…åˆ°æœŸ",
"adicionais": "é™„åŠ ",
"desmob.": "å·²é€€åœº",
"ativos": "åœ¨ç”¨",
"alertas": "æ¡é¢„è­¦",
"dias": "å¤©",
"Painel Operacional da Frota": "è½¦é˜Ÿè¿è¥æ€»è§ˆ",
"GestÃ£o integrada de equipamentos, contratos, manutenÃ§Ã£o, abastecimento e custos.": "è®¾å¤‡ã€åˆåŒã€ç»´ä¿®ã€åŠ æ²¹ä¸Žæˆæœ¬ä¸€ä½“åŒ–ç®¡ç†ã€‚",
"Ordens de ServiÃ§o (O.S.)": "ç»´ä¿®å·¥å• (O.S.)",
"Em operaÃ§Ã£o": "è¿è¡Œä¸­",
"Desmobilizados": "å·²é€€åœº",
"Reservas / Outros": "å¤‡ç”¨ / å…¶ä»–",
"Em aberto": "å¾…å¤„ç†",
"Aguard. aprovaÃ§Ã£o": "å¾…å®¡æ‰¹",
"ConcluÃ­das (perÃ­odo)": "å·²å®Œæˆï¼ˆæœ¬æœŸï¼‰",
"Atrasadas": "å·²é€¾æœŸ",
"LanÃ§amento de Partes DiÃ¡rias": "æ—¥æŠ¥å¡«æŠ¥",
"Registros reais confirmados no perÃ­odo": "æœ¬æœŸå·²ç¡®è®¤å®žé™…è®°å½•",
"Principais Indicadores (PerÃ­odo)": "æ ¸å¿ƒæŒ‡æ ‡ï¼ˆæœ¬æœŸï¼‰",
"EvoluÃ§Ã£o do Consumo de CombustÃ­vel (L)": "ç‡ƒæ²¹æ¶ˆè€—è¶‹åŠ¿ (L)",
"Custo Mensal por Categoria (R$)": "å„ç±»åˆ«æœˆåº¦æˆæœ¬ (R$)",
"Alertas Operacionais": "è¿è¥é¢„è­¦",
"AÃ§Ãµes RÃ¡pidas": "å¿«æ·æ“ä½œ",
"Nova Parte DiÃ¡ria": "æ–°å»ºæ—¥æŠ¥",
"Novo Abastecimento": "æ–°å»ºåŠ æ²¹",
"Novo Contrato": "æ–°å»ºåˆåŒ",
"Importar Planilha": "å¯¼å…¥è¡¨æ ¼",
"Gerar ApropriaÃ§Ã£o": "ç”Ÿæˆåˆ†æ‘Š",
"Administrativo": "è¡Œæ”¿ç®¡ç†",
"OperaÃ§Ã£o": "è¿è¥ç®¡ç†",
"Total de equipamentos": "è®¾å¤‡æ€»æ•°",
"Contratos Ativos": "æœ‰æ•ˆåˆåŒ",
"O.S. em Aberto": "æœªç»“å·¥å•",
"Consumo (PerÃ­odo)": "æœ¬æœŸæ²¹è€—",
"Custo Aditivado": "é™„åŠ è´¹ç”¨",
"Saldo Contratual": "åˆåŒä½™é¢",
"Disponibilidade": "è®¾å¤‡å®Œå¥½çŽ‡",
"Tempo mÃ©dio": "å¹³å‡æ—¶é•¿",
"Custo / equipamento": "å•å°è®¾å¤‡æˆæœ¬",
"Consumo mÃ©dio / eq.": "å•å°å¹³å‡æ²¹è€—",
"Ativos / Operando": "åœ¨ç”¨ / è¿è¡Œ",
"ManutenÃ§Ã£o / Parados": "ç»´ä¿® / åœæœº",
"Pendentes": "å¾…å¤„ç†",
"ConcluÃ­das": "å·²å®Œæˆ",
"Equipamentos em atraso": "é€¾æœŸè®¾å¤‡",
"Vence em atÃ© 30 dias": "30å¤©å†…åˆ°æœŸ",
"Vencidos": "å·²åˆ°æœŸ",
"Saldo a aplicar": "å¯ç”¨ä½™é¢",
"Consumo": "æ¶ˆè€—é‡",
"LocaÃ§Ã£o / Contratos": "ç§Ÿèµ / åˆåŒ",
"Notas Fiscais pendentes de apropriaÃ§Ã£o": "å¼ å‘ç¥¨å¾…åˆ†æ‘Š",
"Importar Lista": "å¯¼å…¥åå•",
"Obras e Frentes": "å·¥ç¨‹ä¸Žä½œä¸šé¢",
  "Selecione um local": "è¯·é€‰æ‹©åœ°ç‚¹",
  "Informe a observaÃ§Ã£o geral da ordem de serviÃ§o": "å¡«å†™ç»´ä¿®å·¥å•æ€»ä½“å¤‡æ³¨",
  "Detalhes do item, justificativa ou aplicaÃ§Ã£o...": "æ˜Žç»†è¯´æ˜Žã€ç†ç”±æˆ–ç”¨é€”...",
  "Selecione ou descreva": "é€‰æ‹©æˆ–è¾“å…¥æè¿°",
  "Ex.: falta documento ou assinatura": "ä¾‹ï¼šç¼ºå°‘é™„ä»¶æˆ–ç­¾å­—",
  "Digite cÃ³digo, placa ou nome...": "è¾“å…¥ç¼–å·ã€è½¦ç‰Œæˆ–åç§°...",
  "ID, placa, equipamento, marca, modelo, locador, obra ou operador": "IDã€è½¦ç‰Œã€è®¾å¤‡ã€å“ç‰Œã€åž‹å·ã€å‡ºç§Ÿæ–¹ã€å·¥ç¨‹æˆ–æ“ä½œæ‰‹",
  "Digite o ID/frota ou a placa": "è¾“å…¥ ID/è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œ",
  "Descreva o serviÃ§o executado": "æè¿°å·²æ‰§è¡Œçš„æœåŠ¡å†…å®¹",
  "Selecione um fornecedor": "è¯·é€‰æ‹©ä¾›åº”å•†",
  "Selecione um condutor": "è¯·é€‰æ‹©é©¾é©¶å‘˜",
  "Separe por vÃ­rgula": "è¯·ç”¨é€—å·åˆ†éš”",
  "Explique por que os valores da mediÃ§Ã£o foram corrigidos.": "è¯·è¯´æ˜Žè®¡é‡é‡‘é¢è°ƒæ•´åŽŸå› ã€‚",
  "RestriÃ§Ãµes, qualificaÃ§Ãµes, afastamentos ou informaÃ§Ãµes adicionais do profissional": "é™åˆ¶æ¡ä»¶ã€èµ„è´¨è¯ä¹¦ã€ä¼‘å‡æˆ–äººå‘˜è¡¥å……ä¿¡æ¯",
  "Informe o nÃºmero, placa ou descriÃ§Ã£o": "è¾“å…¥ç¼–å·ã€è½¦ç‰Œæˆ–æè¿°",
  "InformaÃ§Ãµes adicionais": "è¡¥å……ä¿¡æ¯",
  "Buscar por razÃ£o social, nome fantasia ou CNPJ...": "æŒ‰å…¬å¸å…¨ç§°ã€ç®€ç§°æˆ– CNPJ æœç´¢...",
  "Sair da conta": "é€€å‡ºç™»å½•",
  "Empresa ativa": "å½“å‰å…¬å¸",
  "AÃ§Ã£o exclusiva do Administrador Master": "ä»…é™æ€»ç®¡ç†å‘˜æ“ä½œ",
  "Analisar solicitaÃ§Ãµes": "å®¡æ‰¹ç”³è¯·",
  "Vencimento": "åˆ°æœŸæ—¥",
  "ExclusÃµes aguardando aprovaÃ§Ã£o": "å¾…å®¡æ‰¹çš„åˆ é™¤ç”³è¯·",
  "Nenhum alerta real identificado.": "æš‚æœªå‘çŽ°å¼‚å¸¸é¢„è­¦ã€‚",
  "Aceita XLSX ou CSV no padrÃ£o do sistema. A importaÃ§Ã£o sÃ³ Ã© gravada se todas as linhas forem vÃ¡lidas.": "æ”¯æŒç³»ç»Ÿæ ‡å‡† XLSX æˆ– CSV æ–‡ä»¶ï¼Œä»…åœ¨æ‰€æœ‰è¡Œå‡æœ‰æ•ˆæ—¶æ‰ä¿å­˜å¯¼å…¥ã€‚",
  "NÃºmero do bloco encaminhado ao posto.": "å‘é€è‡³åŠ æ²¹ç«™çš„æ²¹ç¥¨æœ¬ç¼–å·ã€‚",
  "Preenchido pelo equipamento, mas pode ser alterado pela lista.": "æ ¹æ®æ‰€é€‰è®¾å¤‡è‡ªåŠ¨å¡«å……ï¼Œä¹Ÿå¯ä»Žåˆ—è¡¨ä¸­ä¿®æ”¹ã€‚",
  "Usa o cadastro existente de Locais de manutenÃ§Ã£o.": "ä½¿ç”¨å·²ç™»è®°çš„ç»´ä¿®åœ°ç‚¹èµ„æ–™ã€‚",
  "Ã“LEO DIESEL S10": "S10 æŸ´æ²¹",
  "Ã“LEO DIESEL S500": "S500 æŸ´æ²¹",
  "GASOLINA": "æ±½æ²¹",
  "ARLA 32": "è½¦ç”¨å°¿ç´  ARLA 32",
  "RequisiÃ§Ã£o": "é¢†æ–™/åŠ æ²¹å•å·",
  "Placa": "è½¦ç‰Œå·",
  "Total": "åˆè®¡",
  "Alterar": "ä¿®æ”¹",
  "EmissÃ£o": "å¼€ç¥¨æ—¥æœŸ",
  "Pedido": "è®¢å•å·",
  "Imprimir FATURA": "æ‰“å°è´¦å•",
  "Sem O.S. / lanÃ§amento direto": "æ— å·¥å• / ç›´æŽ¥å½•å…¥",
  "Retirada": "å‡ºåº“é¢†ç”¨",
  "Uso direto / vinculado Ã  O.S.": "ç›´æŽ¥ä½¿ç”¨ / å…³è”å·¥å•",
  "Entrada no estoque": "å…¥åº“ç™»è®°",
  "Categoria": "ç±»åˆ«",
  "Frete": "è¿è´¹",
  "Parcelamento": "åˆ†æœŸä»˜æ¬¾",
  "Boleto": "é“¶è¡Œä»˜æ¬¾å• (Boleto)",
  "CartÃ£o": "é“¶è¡Œå¡",
  "Inclua todos os objetos e marque um ou mais fornecedores premiados.": "å½•å…¥æ‰€æœ‰è¯¢ä»·é¡¹ç›®å¹¶å‹¾é€‰ä¸€å®¶æˆ–å¤šå®¶å®šæ ‡ä¾›åº”å•†ã€‚",
  "Fechar": "å…³é—­",
  "Objetos / necessidades a cotar": "å¾…è¯¢ä»·ç‰©æ–™ / éœ€æ±‚",
  "O mesmo mapa pode reunir vÃ¡rios materiais ou serviÃ§os.": "åŒä¸€æŠ¥ä»·å•å¯æ±‡æ€»å¤šé¡¹ææ–™æˆ–æœåŠ¡ã€‚",
  "Adicionar objeto": "æ·»åŠ è¯¢ä»·é¡¹",
  "Premiado": "å·²å®šæ ‡",
  "Validade": "æœ‰æ•ˆæœŸ",
  "Compra direta â€” sem origem": "ç›´æŽ¥é‡‡è´­ â€” æ— å…³è”æ¥æº",
  "Sem mapa â€” justificar no processo": "æ— æŠ¥ä»·å• â€” éœ€åœ¨æµç¨‹ä¸­è¯´æ˜ŽåŽŸå› ",
  "Selecione a causa": "é€‰æ‹©ç»´ä¿®åŽŸå› ",
  "AVARIA (Erro de operaÃ§Ã£o / Batida)": "äººä¸ºæŸåï¼ˆæ“ä½œå¤±è¯¯ / ç¢°æ’žï¼‰",
  "DESGASTE NORMAL (Uso diÃ¡rio / PeÃ§a gasta)": "æ­£å¸¸ç£¨æŸï¼ˆæ—¥å¸¸ä½¿ç”¨ / é›¶ä»¶è€åŒ–ï¼‰",
  "DANOS POR ACESSO (Pista ruim / Buracos / Poeira)": "è·¯å†µæŸåï¼ˆè·¯å†µå·® / å‘æ´¼ / æ‰¬å°˜ï¼‰",
  "FALHA INTERNA/DEFEFEITO (PeÃ§a que quebra sozinha / Defeito de fÃ¡brica)": "å†…éƒ¨æ•…éšœ / è´¨é‡ç¼ºé™·ï¼ˆé›¶ä»¶è‡ªæŸ / å‡ºåŽ‚ç¼ºé™·ï¼‰",
  "Em andamento": "è¿›è¡Œä¸­",
  "ConcluÃ­da": "å·²å®Œæˆ",
  "Selecione o tipo de serviÃ§o": "é€‰æ‹©æœåŠ¡ç±»åž‹",
  "Ficha de Pedido:": "é‡‡è´­ç”³è¯·å•ï¼š",
  "Preparar aviso por e-mail ao locador": "ç”Ÿæˆå‘é€ç»™å‡ºç§Ÿæ–¹çš„é‚®ä»¶é€šçŸ¥",
  "O.S. nÂº:": "å·¥å•ç¼–å·ï¼š",
  "Data:": "æ—¥æœŸï¼š",
  "PeÃ§a | ServiÃ§o": "é…ä»¶ | æœåŠ¡",
  "Selecione um item...": "è¯·é€‰æ‹©é¡¹ç›®...",
  "Compra direta para esta O.S.": "æœ¬å·¥å•ç›´æŽ¥é‡‡è´­",
  "Retirada do estoque": "ä»“åº“é¢†æ–™",
  "Compra pelo locador Â· reembolso": "å‡ºç§Ÿæ–¹åž«ä»˜ Â· æŠ¥é”€",
  "Empresa paga Â· custo da obra": "å…¬å¸æ”¯ä»˜ Â· é¡¹ç›®æˆæœ¬",
  "Locador paga Â· reembolso na mediÃ§Ã£o": "å‡ºç§Ÿæ–¹æ”¯ä»˜ Â· è®¡é‡æŠ¥é”€",
  "Empresa paga Â· descontar do locador": "å…¬å¸æ”¯ä»˜ Â· ä»Žå‡ºç§Ÿæ–¹æ‰£æ¬¾",
  "Tipo": "ç±»åž‹",
  "Qtd.": "æ•°é‡",
  "Vlr. Unit. (R$)": "å•ä»· (R$)",
  "Vlr. Item (R$)": "é¡¹ç›®é‡‘é¢ (R$)",
  "Pagamento": "ä»˜æ¬¾æ–¹",
  "Nenhum item lanÃ§ado ainda.": "å°šæœªå½•å…¥ä»»ä½•æ˜Žç»†é¡¹ã€‚",
  "ConcluÃ­das": "å·²å®Œæˆ",
  "Encerramento / saÃ­da": "å®Œå·¥ / å‡ºåŽ‚æ—¥æœŸ",
  "Aguardando Assinatura": "å¾…ç­¾å­—",
  "Aguardando AprovaÃ§Ã£o": "å¾…å®¡æ‰¹",
  "Em compra / cotaÃ§Ã£o": "é‡‡è´­ / è¯¢ä»·ä¸­",
  "Em execuÃ§Ã£o": "æ‰§è¡Œä¸­",
  "ConcluÃ­do": "å·²å®Œæˆ",
  "Cancelado": "å·²å–æ¶ˆ",
  "Ordem de serviÃ§o": "ç»´ä¿®å·¥å•",
  "Abertura direta â€” sem O.S. operacional": "ç›´æŽ¥å¼€å• â€” æ— å…³è”ç»´ä¿®å•",
  "Vinculada Ã  manutenÃ§Ã£o": "å·²å…³è”ç»´ä¿®å·¥å•",
  "Compra ou serviÃ§o direto, sem alterar a situaÃ§Ã£o operacional do equipamento.": "ç›´æŽ¥é‡‡è´­æˆ–æœåŠ¡ï¼Œä¸å˜æ›´è®¾å¤‡å½“å‰è¿è¡ŒçŠ¶æ€ã€‚",
  "ObservaÃ§Ã£o": "å¤‡æ³¨",
  "RevisÃ£o preventiva e substituiÃ§Ã£o de filtros.": "é¢„é˜²æ€§ä¿å…»åŠæ›´æ¢æ»¤èŠ¯ã€‚",
  "Adicionar peÃ§as e serviÃ§os": "æ·»åŠ é…ä»¶ä¸ŽæœåŠ¡",
  "Preventiva": "é¢„é˜²æ€§ä¿å…»",
  "Corretiva": "æ•…éšœç»´ä¿®",
  "Avaria": "äº‹æ•…/æŸå",
  "Incluir item": "æ·»åŠ æ˜Žç»†",
  "Destino na apropriaÃ§Ã£o": "åˆ†æ‘ŠåŽ»å‘",
  "Itens da O.S. aberta nÃ£o entram na apropriaÃ§Ã£o.": "æœªå®Œå·¥å·¥å•çš„é¡¹ç›®ä¸è®¡å…¥æˆæœ¬åˆ†æ‘Šã€‚",
  "Fluxo financeiro": "è´¢åŠ¡æµå‘",
  "Regra do locador": "å‡ºç§Ÿæ–¹è§„åˆ™",
  "Nova O.S. diÃ¡ria": "æ–°å»ºæ—¥æŠ¥å·¥å•",
  "Parte DiÃ¡ria deve ser lanÃ§ada como M â€” ManutenÃ§Ã£o.": "æ—¥æŠ¥çŠ¶æ€åº”å½•å…¥ä¸º M â€” ç»´ä¿®ã€‚",
  "Dia 31 â€” serÃ¡ mantido no histÃ³rico, mas nÃ£o serÃ¡ contabilizado financeiramente.": "31æ—¥ â€” ä»…ä¿ç•™åœ¨åŽ†å²è®°å½•ä¸­ï¼Œä¸è®¡å…¥è´¢åŠ¡ç»“ç®—ã€‚",
  "Cancelar ediÃ§Ã£o": "å–æ¶ˆç¼–è¾‘",
  "Todos os equipamentos": "å…¨éƒ¨è®¾å¤‡",
  "Exportar Excel": "å¯¼å‡º Excel",
  "Voltar aos dias": "è¿”å›žæŒ‰æ—¥è§†å›¾",
  "Novo lanÃ§amento": "æ–°å¢žè®°å½•",
  "Detalhes": "è¯¦æƒ…",
  "Nenhum lanÃ§amento neste perÃ­odo.": "è¯¥æœŸé—´å†…æš‚æ— è®°å½•ã€‚",
  "Frota": "è½¦é˜Ÿç¼–å·",
  "Adicionar veÃ­culo neste dia": "æ·»åŠ å½“æ—¥è½¦è¾†",
  "Checklist mÃ³vel": "ç§»åŠ¨ç«¯æ£€æŸ¥è¡¨",
  "Preenchimento rÃ¡pido pelo celular.": "æ”¯æŒæ‰‹æœºç«¯å¿«é€Ÿå¡«æŠ¥ã€‚",
  "Motorista:": "é©¾é©¶å‘˜ï¼š",
  "Entrada": "è¿›åœº",
  "InspeÃ§Ã£o periÃ³dica": "å®šæœŸæ£€æŸ¥",
  "IncidÃªncia em uso": "ä½¿ç”¨ä¸­å¼‚å¸¸",
  "SaÃ­da/desmobilizaÃ§Ã£o": "é€€åœº / æ’¤åœº",
  "Rascunho": "è‰ç¨¿",
  "Aprovado": "å·²æ‰¹å‡†",
  "Reprovado": "å·²é©³å›ž",
  "Conforme": "åˆæ ¼",
  "Fornecimentos gerais": "ç»¼åˆæœåŠ¡ä¾›åº”",
  "RELATÃ“RIO NÂº": "æŠ¥å‘Šç¼–å·",
  "RELATÃ“RIO DE FORNECIMENTO DE SERVIÃ‡OS GERAIS": "ç»¼åˆæœåŠ¡ä¾›åº”ç»“ç®—æŠ¥å‘Š",
  "FORNECEDOR:": "ä¾›åº”å•†ï¼š",
  "CENTRO DE CUSTO:": "æˆæœ¬ä¸­å¿ƒï¼š",
  "MEDIÃ‡ÃƒO GERAL:": "æ€»è®¡é‡ï¼š",
  "VALOR DA NOTA:": "å‘ç¥¨é‡‘é¢ï¼š",
  "EMPRESA:": "å…¬å¸ï¼š",
  "LANÃ‡AMENTOS:": "è®°å½•ç¬”æ•°ï¼š",
  "VEÃCULO / USUÃRIO": "è½¦è¾† / ä½¿ç”¨äºº",
  "SÃ©rie": "åºåˆ—å·",
  "Motorista": "é©¾é©¶å‘˜",
  "Tipo equipamento": "è®¾å¤‡ç±»åž‹",
  "C. Custo": "æˆæœ¬ä¸­å¿ƒ",
  "CONFERIDO E APROVADO POR:": "æ ¸å¯¹åŠæ‰¹å‡†äººï¼š",
  "Verificador": "æ ¸å¯¹äºº",
  "Requerente": "ç”³è¯·äºº",
  "Fechamento de fornecimentos gerais": "ç»¼åˆæœåŠ¡æœˆç»“æ±‡æ€»",
  "Use o modelo de fornecedor para borracharia, lava-jato e outros serviÃ§os rÃ¡pidos.": "ä½¿ç”¨ä¾›åº”å•†æ ‡å‡†æ¨¡æ¿æ±‡æ€»è¡¥èƒŽã€æ´—è½¦åŠå…¶ä»–å¿«æ·æœåŠ¡ã€‚",
  "Todos os fornecedores": "å…¨éƒ¨ä¾›åº”å•†",
  "PDF / imprimir": "PDF / æ‰“å°",
  "Escolher planilha de serviÃ§os rÃ¡pidos": "é€‰æ‹©å¿«æ·æœåŠ¡è¡¨æ ¼",
  "IdentificaÃ§Ã£o por ID/frota ou placa": "æŒ‰ ID / è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰ŒæŸ¥æ‰¾",
  "Digite ou selecione o ID/frota ou a placa cadastrada.": "è¾“å…¥æˆ–é€‰æ‹©å·²ç™»è®°çš„ ID / è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œã€‚",
  "Selecione uma categoria de serviÃ§o": "é€‰æ‹©æœåŠ¡ç±»åˆ«",
  "Outro serviÃ§o recorrente": "å…¶ä»–å¸¸è§„æœåŠ¡",
  "Empresa Â· custo da obra": "å…¬å¸æ‰¿æ‹… Â· é¡¹ç›®æˆæœ¬",
  "Cadastro da obra / projeto": "å·¥ç¨‹ / é¡¹ç›®ç™»è®°",
  "Ativa": "è¿›è¡Œä¸­",
  "Suspensa": "å·²æš‚åœ",
  "Cadastrar obra": "æ–°å»ºå·¥ç¨‹",
  "Cliente": "å®¢æˆ·",
  "LocalizaÃ§Ã£o": "ä½ç½®",
  "DIA": "æ—¥æœŸ",
  "SEM.": "æ˜ŸæœŸ",
  "TRAB.": "å·¥ä½œ",
  "INICIAL": "èµ·å§‹",
  "FINAL": "ç»“æŸ",
  "TOTAL": "åˆè®¡",
  "UNIT.": "å•ä»·",
  "LOCAL": "åœ°ç‚¹",
  "DISCRIMINAÃ‡ÃƒO": "æ˜Žç»†è¯´æ˜Ž",
  "PAGTO": "ä»˜æ¬¾æ–¹",
  "TOTAL DE DIAS": "æ€»å¤©æ•°",
  "MÃ‰DIA HO / KM": "å¹³å‡æ²¹è€—ï¼ˆå°æ—¶/å…¬é‡Œï¼‰",
  "BORRACHARIA / LAVAJATO / LUBRIFICAÃ‡ÃƒO": "è¡¥èƒŽ / æ´—è½¦ / æ¶¦æ»‘ä¿å…»",
  "Regra de manutenÃ§Ã£o da empresa": "å…¬å¸ç»´ä¿®å…æ‰£è§„åˆ™",
  "Sem abono": "æ— å…æ‰£å¤©æ•°",
  "Tela para CorreÃ§Ã£o Manual de MediÃ§Ã£o": "æ‰‹åŠ¨è°ƒæ•´è®¡é‡ç•Œé¢",
  "Ajuste valor medido, mobilizaÃ§Ã£o, reembolso, desconto e observaÃ§Ãµes antes de imprimir.": "æ‰“å°å‰å¯è°ƒæ•´è®¡é‡é‡‘é¢ã€è¿›é€€åœºè´¹ã€æŠ¥é”€ã€æ‰£æ¬¾åŠå¤‡æ³¨ã€‚",
  "Imprimir": "æ‰“å°",
  "PerÃ­odo": "å‘¨æœŸ",
  "TolerÃ¢ncia": "å…æ‰£å®½é™",
  "Descontados": "å·²æ‰£æ¬¾å¤©æ•°",
  "Sem ocorrÃªncia de manutenÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æ— ç»´ä¿®è®°å½•ã€‚",
  "PeÃ§as, serviÃ§os, reembolsos e descontos das O.S.": "å·¥å•é…ä»¶ã€æœåŠ¡ã€æŠ¥é”€åŠæ‰£æ¬¾æ˜Žç»†",
  "Nenhuma O.S. financeira concluÃ­da nesta competÃªncia.": "æœ¬è´¦æœŸå†…æš‚æ— å·²å®Œå·¥è´¢åŠ¡å·¥å•ã€‚",
  "Abastecimento e serviÃ§os rÃ¡pidos": "åŠ æ²¹ä¸Žå¿«æ·æœåŠ¡",
  "ConciliaÃ§Ã£o automÃ¡tica": "è‡ªåŠ¨å¯¹è´¦æ±‡æ€»",
  "RelatÃ³rio de mediÃ§Ã£o por locadora": "æŒ‰å‡ºç§Ÿæ–¹ç”Ÿæˆè®¡é‡æŠ¥å‘Š",
  "FaÃ§a os ajustes finais e emita no padrÃ£o oficial SEPCO1.": "å®Œæˆæœ€ç»ˆè°ƒæ•´å¹¶æŒ‰ SEPCO1 å®˜æ–¹æ ‡å‡†æ ¼å¼å¯¼å‡ºã€‚",
  "Gerar": "ç”Ÿæˆ",
  "PerÃ­odo:": "å‘¨æœŸï¼š",
  "TIPO EQUIPAMENTO": "è®¾å¤‡ç±»åž‹",
  "DIAS TRAB": "å·¥ä½œå¤©æ•°",
  "VALOR MEDIDO": "è®¡é‡é‡‘é¢",
  "MOB/DESMOB": "è¿›é€€åœºè´¹",
  "REEMBOLSO": "æŠ¥é”€é‡‘é¢",
  "DESCONTO": "æ‰£æ¬¾é‡‘é¢",
  "OBSERVAÃ‡ÃƒO": "å¤‡æ³¨",
  "Totais": "åˆè®¡",
  "VALOR A SER FATURADO": "åº”å¼€ç¥¨æ€»é‡‘é¢",
  "Salvar correÃ§Ãµes": "ä¿å­˜è°ƒæ•´",
  "Imprimir / salvar PDF": "æ‰“å° / ä¿å­˜ PDF",
  "HistÃ³rico de correÃ§Ãµes para auditoria": "å®¡è®¡ä¿®æ”¹åŽ†å²è®°å½•",
  "Registros permanentes da competÃªncia, com responsÃ¡vel e justificativa.": "æœ¬è´¦æœŸæ°¸ä¹…ç•™ç—•è®°å½•ï¼ˆå«æ“ä½œäººåŠä¿®æ”¹è¯´æ˜Žï¼‰ã€‚",
  "Campo": "å­—æ®µ",
  "Antes": "ä¿®æ”¹å‰",
  "Depois": "ä¿®æ”¹åŽ",
  "Justificativa": "ä¿®æ”¹è¯´æ˜Ž",
  "Nenhum cadastro encontrado.": "æœªæ‰¾åˆ°ç›¸å…³è®°å½•ã€‚",
  "LANÃ‡AMENTO DE PARTE DIÃRIA": "æ—¥æŠ¥å½•å…¥",
  "MediÃ§Ã£o â€” dia 21 ao dia 20": "è®¡é‡å‘¨æœŸ â€” æ¯æœˆ21æ—¥è‡³æ¬¡æœˆ20æ—¥",
  "MÃªs civil â€” dia 01 ao Ãºltimo dia": "è‡ªç„¶æœˆ â€” æ¯æœˆ1æ—¥è‡³æœˆæœ«",
  "Personalizado": "è‡ªå®šä¹‰æ—¥æœŸ",
  "Por tipo de equipamento": "æŒ‰è®¾å¤‡ç±»åž‹",
  "Por equipamento": "æŒ‰å•å°è®¾å¤‡",
  "Gere o relatÃ³rio para exibir os lanÃ§amentos; ajuste os filtros por equipamento e canteiro acima.": "è¯·ç‚¹å‡»ç”ŸæˆæŠ¥è¡¨ä»¥æŸ¥çœ‹è®°å½•ï¼›å¯åœ¨ä¸Šæ–¹æŒ‰è®¾å¤‡å’Œå·¥åœ°ç­›é€‰ã€‚",
  "Painel executivo da frota": "è½¦é˜Ÿç®¡ç†æ‰§è¡Œçœ‹æ¿",
  "Sem despesas registradas no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— è´¹ç”¨è®°å½•ã€‚",
  "Nenhum equipamento cadastrado.": "å°šæœªç™»è®°ä»»ä½•è®¾å¤‡ã€‚",
  "Sem despesas de manutenÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— ç»´ä¿®è´¹ç”¨ã€‚",
  "Sem mediÃ§Ãµes de locaÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— ç§Ÿèµè®¡é‡è®°å½•ã€‚",
  "Sem custos vinculados a equipamentos no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— è®¾å¤‡å…³è”æˆæœ¬ã€‚",
  "ManutenÃ§Ã£o direta SEPCO1": "SEPCO1 ç›´æŽ¥ç»´ä¿®è´¹ç”¨",
  "Pago pela empresa e nÃ£o descontado do locador": "ç”±å…¬å¸ç›´æŽ¥æ”¯ä»˜ä¸”ä¸ä»Žå‡ºç§Ÿæ–¹æ‰£æ¬¾",
  "Escolha o relatÃ³rio, consulte, imprima ou exporte.": "é€‰æ‹©æŠ¥è¡¨ç±»åž‹è¿›è¡ŒæŸ¥è¯¢ã€æ‰“å°æˆ–å¯¼å‡ºã€‚",
  "Frota / placa": "è½¦é˜Ÿç¼–å· / è½¦ç‰Œ",
  "Pneu anterior": "åŽŸè£…è½®èƒŽ",
  "Pneu atual": "å½“å‰è½®èƒŽ",
  "CondiÃ§Ã£o": "çŠ¶æ€",
  "Destino": "åŽ»å‘",
  "Certificado": "åˆæ ¼è¯",
  "Nota fiscal": "å‘ç¥¨",
  "EficiÃªncia": "å‡ºå‹¤æ•ˆçŽ‡",
  "ManutenÃ§Ã£o direta": "ç›´æŽ¥ç»´ä¿®",
  "LocaÃ§Ã£o": "ç§Ÿèµè´¹",
  "Grupo": "åˆ†ç»„",
  "ComposiÃ§Ã£o": "è´¹ç”¨æž„æˆ",
  "Tratamento": "å¤„ç†æ–¹å¼",
  "MediÃ§Ã£o mensal dos contratos": "åˆåŒæœˆåº¦è®¡é‡",
  "Custo da obra": "é¡¹ç›®æˆæœ¬",
  "PeÃ§as e serviÃ§os pagos diretamente": "ç›´æŽ¥æ”¯ä»˜çš„é…ä»¶ä¸ŽæœåŠ¡",
  "SEPCO1 + avarias + reembolsos": "SEPCO1 è´¹ç”¨ + æŸå + æŠ¥é”€",
  "Regra financeira:": "è´¢åŠ¡è§„åˆ™ï¼š",
  "RelatÃ³rios ativos para consulta, impressÃ£o e exportaÃ§Ã£o.": "å¯ç”¨äºŽæŸ¥è¯¢ã€æ‰“å°å’Œå¯¼å‡ºçš„å¸¸ç”¨æŠ¥è¡¨ã€‚",
  "RelatÃ³rio selecionado": "å½“å‰æ‰€é€‰æŠ¥è¡¨",
  "Imprimir / PDF": "æ‰“å° / PDF",
  "Acessar": "è¿›å…¥",
  "Importa todos os profissionais que tenham nome na planilha do efetivo.": "æ‰¹é‡å¯¼å…¥èŠ±åå†Œè¡¨æ ¼ä¸­åŒ…å«å§“åçš„æ‰€æœ‰äººå‘˜ã€‚",
  "MatrÃ­cula": "å·¥å·",
  "Nome do profissional": "äººå‘˜å§“å",
  "Contato": "è”ç³»æ–¹å¼",
  "FunÃ§Ã£o": "å²—ä½èŒåŠ¡",
  "AdmissÃ£o": "å…¥èŒæ—¥æœŸ",
  "Exames": "ä½“æ£€",
  "IntegraÃ§Ã£o 1": "å…¥åœºåŸ¹è®­ 1",
  "IntegraÃ§Ã£o 2": "å…¥åœºåŸ¹è®­ 2",
  "IntegraÃ§Ã£o 3": "å…¥åœºåŸ¹è®­ 3",
  "DemissÃ£o": "ç¦»èŒæ—¥æœŸ",
  "NÃºmero da CNH": "é©¾é©¶è¯å·",
  "Validade da CNH": "é©¾é©¶è¯æœ‰æ•ˆæœŸ",
  "Status atual": "å½“å‰çŠ¶æ€",
  "Apto": "åˆæ ¼ä¸Šå²—",
  "Falta exame mÃ©dico": "ç¼ºå°‘ä½“æ£€æŠ¥å‘Š",
  "IntegraÃ§Ã£o pendente": "å¾…å®Œæˆå®‰å…¨åŸ¹è®­",
  "CNH vencida": "é©¾é©¶è¯å·²è¿‡æœŸ",
  "Demitido": "å·²ç¦»èŒ",
  "Inativos": "åœç”¨äººå‘˜",
  "Modo de ediÃ§Ã£o ativo. Confira os dados abaixo e clique em Atualizar.": "å·²è¿›å…¥ç¼–è¾‘æ¨¡å¼ï¼Œè¯·æ ¸å¯¹ä¸‹æ–¹ä¿¡æ¯åŽç‚¹å‡»æ›´æ–°ã€‚",
  "Produto": "äº§å“åç§°",
  "Unidade": "å•ä½",
  "AplicaÃ§Ã£o": "é€‚ç”¨èŒƒå›´",
  "Excluir": "åˆ é™¤",
  "Nenhum produto encontrado.": "æœªæ‰¾åˆ°ç›¸å…³äº§å“ã€‚",
  "Outro": "å…¶ä»–",
  "Optante": "é€‚ç”¨ç¨Žåˆ¶",
  "Ordenar: RazÃ£o social": "æŽ’åºï¼šå…¬å¸å…¨ç§°",
  "Ordenar: Nome fantasia": "æŽ’åºï¼šå…¬å¸ç®€ç§°",
  "Ordenar: CNPJ/CPF": "æŽ’åºï¼šç¨Žå· CNPJ/CPF",
  "Ordenar: Cidade": "æŽ’åºï¼šåŸŽå¸‚",
  "Ordenar: Pagamento": "æŽ’åºï¼šä»˜æ¬¾æ–¹å¼",
  "Telefone": "ç”µè¯",
  "Nenhum fornecedor encontrado.": "æœªæ‰¾åˆ°ç›¸å…³ä¾›åº”å•†ã€‚",
  "Motivo dos lanÃ§amentos ainda pendentes": "æœªé—­çŽ¯è®°å½•åŽŸå› è¯´æ˜Ž",
  "Os dados continuam protegidos neste aparelho e nÃ£o foram apagados.": "æ•°æ®ä»å®‰å…¨ä¿å­˜åœ¨æœ¬è®¾å¤‡ä¸­ï¼Œæœªè¢«åˆ é™¤ã€‚",
  "Administrador": "ç®¡ç†å‘˜",
  "Gestor": "é¡¹ç›®ç»ç†",
  "Consulta": "åªè¯»æŸ¥è¯¢",
  "Nome": "å§“å",
  "Perfil": "æƒé™è§’è‰²",
  "Editar perfil": "ç¼–è¾‘è§’è‰²",
  "Nenhum usuÃ¡rio cadastrado nesta empresa.": "æœ¬å…¬å¸å°šæœªç™»è®°ä»»ä½•ç”¨æˆ·ã€‚",
  "Selecione o usuÃ¡rio": "é€‰æ‹©ç”¨æˆ·",
  "Visualizar": "æŸ¥çœ‹",
  "Incluir": "æ–°å¢ž",
  "Reabrir": "é‡æ–°æ‰“å¼€",
  "Link de primeiro acesso (vÃ¡lido por 48 horas)": "é¦–æ¬¡ç™»å½•æ¿€æ´»é“¾æŽ¥ï¼ˆ48å°æ—¶å†…æœ‰æ•ˆï¼‰",
  "Copiar link do convite": "å¤åˆ¶é‚€è¯·é“¾æŽ¥",
  "UsuÃ¡rios, empresas, fornecedores, obras, centros de custo, equipamentos, marcas e modelos.": "ç”¨æˆ·ã€å…¬å¸ã€ä¾›åº”å•†ã€å·¥ç¨‹ã€æˆæœ¬ä¸­å¿ƒã€è®¾å¤‡ã€å“ç‰ŒåŠåž‹å·ç®¡ç†ã€‚",
  "Consulta e alteraÃ§Ã£o total, incluindo aprovaÃ§Ã£o, cancelamento e reabertura com auditoria.": "å®Œæ•´æŸ¥è¯¢ä¸Žä¿®æ”¹æƒé™ï¼Œå«å®¡æ‰¹ã€å–æ¶ˆåŠå¸¦å®¡è®¡ç•™ç—•çš„é‡æ–°æ‰“å¼€ã€‚",
  "EmissÃ£o de todos os relatÃ³rios operacionais, financeiros e gerenciais.": "ç”Ÿæˆæ‰€æœ‰è¿è¥ã€è´¢åŠ¡åŠç®¡ç†åˆ†æžæŠ¥è¡¨ã€‚",
  "Consultando alertas reais...": "æ­£åœ¨å®žæ—¶æ£€æµ‹å¼‚å¸¸é¢„è­¦...",
  "Consulte o mÃ³dulo Contratos para abrir os dados reais do contrato selecionado.": "è¯·å‰å¾€åˆåŒæ¨¡å—æŸ¥çœ‹æ‰€é€‰åˆåŒçš„è¯¦ç»†èµ„æ–™ã€‚",
  "Dados da empresa": "å…¬å¸åŸºæœ¬èµ„æ–™",
  "IdentificaÃ§Ã£o da empresa administrada e seu vÃ­nculo de acesso.": "å—ç®¡å…¬å¸è¯†åˆ«ä¿¡æ¯åŠè®¿é—®æƒé™å…³è”ã€‚",
  "Alterar informaÃ§Ãµes": "ä¿®æ”¹èµ„æ–™",
  "Excluir empresa": "åˆ é™¤å…¬å¸",
  "Fechar detalhes": "å…³é—­è¯¦æƒ…",
  "Ordenar: CNPJ": "æŽ’åºï¼šç¨Žå· CNPJ",
  "Ordenar: Perfil": "æŽ’åºï¼šè§’è‰²",
  "Nenhuma empresa encontrada.": "æœªæ‰¾åˆ°ç›¸å…³å…¬å¸ã€‚",
  "Carregando empresas...": "æ­£åœ¨åŠ è½½å…¬å¸åˆ—è¡¨...",
  "Primeiro contrato": "æ–°å»ºé¦–ä»½åˆåŒ",
  "Selecione um cadastro": "è¯·é€‰æ‹©ä¸€é¡¹åŸºç¡€èµ„æ–™",
  "LocaÃ§Ã£o + MÃ£o de obra": "è®¾å¤‡ç§Ÿèµ + äººå·¥æœåŠ¡",
  "PrestaÃ§Ã£o de serviÃ§os": "çº¯æœåŠ¡æä¾›",
  "Cadastro rÃ¡pido de locador/fornecedor": "å¿«é€Ÿç™»è®°å‡ºç§Ÿæ–¹ / ä¾›åº”å•†",
  "O cadastro ficarÃ¡ disponÃ­vel tambÃ©m para contratos, notas fiscais, cotaÃ§Ãµes e ordens de serviÃ§o.": "ä¿å­˜åŽå°†åŒæ­¥å¯ç”¨äºŽåˆåŒã€å‘ç¥¨ã€è¯¢ä»·å•åŠç»´ä¿®å·¥å•ã€‚",
  "Marca/modelo:": "å“ç‰Œ / åž‹å·ï¼š",
  "Chassi:": "è½¦æž¶å·ï¼š",
  "Renavam:": "è½¦è¾†ç™»è®°å· (Renavam)ï¼š",
  "Valor total calculado para o Anexo I": "é™„ä»¶ I è®¡ç®—æ€»é‡‘é¢",
  "LocaÃ§Ã£o de equipamento": "çº¯è®¾å¤‡ç§Ÿèµ",
  "Comodato": "æ— å¿å€Ÿç”¨ (Comodato)",
  "ComposiÃ§Ã£o do valor mensal": "æœˆç§Ÿé‡‘æž„æˆ",
  "Valor mensal da locaÃ§Ã£o": "è®¾å¤‡æœˆç§Ÿé‡‘",
  "Valor mensal da mÃ£o de obra": "äººå·¥æœˆè´¹ç”¨",
  "Acidente": "äº‹æ•…",
  "Notas de crÃ©dito de combustÃ­vel": "ç‡ƒæ²¹é¢„ä»˜ä¿¡ç”¨å•",
  "Cadastre cada crÃ©dito aqui uma vez. O abastecimento apenas registra seu uso e saldo.": "åœ¨æ­¤ç™»è®°ä¸€æ¬¡ä¿¡ç”¨é¢åº¦ï¼Œæ—¥å¸¸åŠ æ²¹å°†è‡ªåŠ¨æ‰£å‡å¹¶ç»Ÿè®¡ä½™é¢ã€‚",
  "Cadastrar nota de crÃ©dito": "ç™»è®°ç‡ƒæ²¹ä¿¡ç”¨å•",
  "Valor original (R$)": "åŽŸå§‹é‡‘é¢ (R$)",
  "Nota": "å•æ®ç¼–å·",
  "Original": "åŽŸå§‹é¢åº¦",
  "Utilizado": "å·²ä½¿ç”¨",
  "Nenhuma nota de crÃ©dito cadastrada.": "å°šæœªç™»è®°ä»»ä½•ç‡ƒæ²¹ä¿¡ç”¨å•ã€‚",
  "Origem / Movimento *": "é‡‡è´­æ¥æº *",
  "Fornecedor *": "ä¾›åº”å•† *",
  "Pagamento / Responsabilidade *": "ä»˜æ¬¾ / è´£ä»» *",
  "ObservaÃ§Ã£o do Item": "é¡¹ç›®å¤‡æ³¨",
  "Adicionar Item": "æ·»åŠ é¡¹ç›®",
  "Itens da Ordem de ServiÃ§os": "å·¥å•é¡¹ç›®æ˜Žç»†",
  "Totais da OS": "å·¥å•åˆè®¡",
  "Total Bruto": "æ€»é‡‘é¢",
  "Total Desconto": "æ€»æŠ˜æ‰£",
  "Total da Ordem de ServiÃ§os": "å·¥å•æœ€ç»ˆæ€»é¢",
  "Abertura da Ordem de ServiÃ§o": "æ–°å»ºå·¥å•",
  "Editar Ordem de ServiÃ§o": "ç¼–è¾‘å·¥å•",
  "Preencha os dados para formalizaÃ§Ã£o da O.S.": "å¡«å†™å·¥å•ç”³è¯·ä¿¡æ¯",
  "Data de abertura": "ç”³è¯·æ—¥æœŸ",
  "Tipo da O.S.": "å·¥å•ç±»åž‹",
  "O.S. operacional de origem": "å…³è”ç»´ä¿®å•",
  "Mapa de cotaÃ§Ã£o aprovado": "æ‰¹å‡†æŠ¥ä»·å•",
  "Causa": "ç»´ä¿®åŽŸå› ",
  "Elaborador / mecÃ¢nico": "åˆ¶å• / ç»´ä¿®å‘˜",
  "Local da manutenÃ§Ã£o": "ç»´ä¿®åœ°ç‚¹",
  "ClassificaÃ§Ã£o para a Ficha": "ç”³è¯·è¡¨åˆ†ç±»",
  "Reparo normal": "æ­£å¸¸ç»´ä¿®",
  "Conserto de quebras ou desgaste natural de uso.": "æ­£å¸¸ä½¿ç”¨ç£¨æŸæˆ–è‡ªç„¶æ•…éšœç»´ä¿®ã€‚",
  "Batidas, sinistros, avarias ou danos por mau uso.": "ç¢°æ’žã€äº‹æ•…ã€æŸåæˆ–ä¸å½“ä½¿ç”¨é€ æˆçš„æ•…éšœã€‚",
  "RevisÃ£o programada, troca de Ã³leo e filtros.": "å®šæœŸä¿å…»ã€æ›´æ¢æœºæ²¹åŠæ»¤èŠ¯ã€‚",
  "ReparaÃ§Ã£o de acidentes": "äº‹æ•…ç»´ä¿®",
  "ObservaÃ§Ã£o / descriÃ§Ã£o da necessidade ou defeito": "å¤‡æ³¨ / æ•…éšœæˆ–éœ€æ±‚æè¿°",
  "Abrir O.S.": "æäº¤å·¥å•",
  "Voltar": "è¿”å›ž",
  "Cancelar": "å–æ¶ˆ",
  "Empresa": "å…¬å¸",
  "Mapa de cotaÃ§Ã£o": "æŠ¥ä»·å•æ±‡æ€»",
  "Nova ordem de serviÃ§o": "æ–°å»ºå·¥å•",
  "Fila de Ordens de ServiÃ§o": "å·¥å•åˆ—è¡¨",
  "Somente pendÃªncias": "ä»…æ˜¾ç¤ºå¾…å¤„ç†",
  "1. SolicitaÃ§Ã£o e orÃ§amento": "1. ç”³è¯·ä¸Žé¢„ç®—",
  "2. Ficha aprovada": "2. ç”³è¯·è¡¨å·²å®¡æ‰¹",
  "3. O.S. e execuÃ§Ã£o": "3. å·¥å•æ‰§è¡Œä¸­",
  "4. Pagamento": "4. ä»˜æ¬¾å¤„ç†",
  "5. ApropriaÃ§Ã£o": "5. æˆæœ¬åˆ†æ‘Š",
  "Ficha de Pedido: abra a O.S. primeiro, lance todos os produtos e serviÃ§os com seus respectivos fornecedores e somente depois solicite a aprovaÃ§Ã£o da Ficha.": "é‡‡è´­ç”³è¯·è¡¨ï¼šè¯·å…ˆåˆ›å»ºå·¥å•ï¼Œå½•å…¥æ‰€æœ‰é…ä»¶ã€æœåŠ¡åŠå¯¹åº”ä¾›åº”å•†åŽï¼Œå†æäº¤ç”³è¯·è¡¨å®¡æ‰¹ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra como reembolso somente depois da conferÃªncia e conclusÃ£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra automaticamente como reembolso na linha 41 da ApropriaÃ§Ã£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "1. SolicitaÃ§Ã£o e orÃ§amento": "1. ç”³è¯·ä¸Žé¢„ç®—",
  "2. Ficha aprovada": "2. ç”³è¯·è¡¨å·²å®¡æ‰¹",
  "3. O.S. e execuÃ§Ã£o": "3. å·¥å•æ‰§è¡Œä¸­",
  "4. Pagamento": "4. ä»˜æ¬¾å¤„ç†",
  "5. ApropriaÃ§Ã£o": "5. æˆæœ¬åˆ†æ‘Š",
  "Ficha de Pedido: abra a O.S. primeiro, lance todos os produtos e serviÃ§os com seus respectivos fornecedores e somente depois solicite a aprovaÃ§Ã£o da Ficha.": "é‡‡è´­ç”³è¯·è¡¨ï¼šè¯·å…ˆåˆ›å»ºå·¥å•ï¼Œå½•å…¥æ‰€æœ‰é…ä»¶ã€æœåŠ¡åŠå¯¹åº”ä¾›åº”å•†åŽï¼Œå†æäº¤ç”³è¯·è¡¨å®¡æ‰¹ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra como reembolso somente depois da conferÃªncia e conclusÃ£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra automaticamente como reembolso na linha 41 da ApropriaÃ§Ã£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Editar Ordem de ServiÃ§o": "ç¼–è¾‘å·¥å•",
  "Ordem de ServiÃ§os": "å·¥å•ç®¡ç†",
  "GestÃ£o de manutenÃ§Ã£o, peÃ§as e serviÃ§os": "ç»´ä¿®ã€é…ä»¶ä¸ŽæœåŠ¡ç®¡ç†",
  "Detalhes da Ordem de ServiÃ§o": "å·¥å•è¯¦æƒ…",
  "Alterar / editar": "ä¿®æ”¹ / ç¼–è¾‘",
  "NÃºmero da O.S.": "å·¥å•ç¼–å·",
  "Abertura": "ç”³è¯·æ—¥æœŸ",
  "Encerramento": "å®Œå·¥æ—¥æœŸ",
  "Em aberto": "è¿›è¡Œä¸­",
  "Status da O.S.": "å·¥å•çŠ¶æ€",
  "SituaÃ§Ã£o do fluxo": "æµç¨‹çŠ¶æ€",
  "Tipo de manutenÃ§Ã£o": "ç»´ä¿®ç±»åž‹",
  "Tipo de serviÃ§o": "æœåŠ¡ç±»åž‹",
  "ClassificaÃ§Ã£o da Ficha": "ç»´ä¿®æ€§è´¨",
  "Centro de custo": "æˆæœ¬ä¸­å¿ƒ",
  "ResponsÃ¡vel": "ç”³è¯·äºº",
  "HorÃ­metro": "å°æ—¶è¡¨",
  "DescriÃ§Ã£o": "æƒ…å†µæè¿°",
  "Total da O.S.": "å·¥å•æ€»é¢",
  "Voltar Ã  lista": "è¿”å›žåˆ—è¡¨",
  "Exportar PDF / Ficha": "å¯¼å‡º PDF / ç”³è¯·è¡¨",
  "Exportar Excel (.xlsx)": "å¯¼å‡º Excel (.xlsx)",
  "Solicitar aprovaÃ§Ã£o da Ficha": "æäº¤å®¡æ‰¹",
  "Fluxo da Ordem de ServiÃ§o": "å·¥å•æµç¨‹",
  "Regra financeira": "è´¢åŠ¡è§„åˆ™",
  "PeÃ§as e ServiÃ§os â€” Adicionar Item": "é…ä»¶ä¸ŽæœåŠ¡ â€” æ·»åŠ é¡¹ç›®",
  "Tipo *": "ç±»åž‹ *",
  "Produto / ServiÃ§o *": "é¡¹ç›®åç§° *",
  "Quantidade *": "æ•°é‡ *",
  "Vlr. UnitÃ¡rio (R$) *": "å•ä»· (R$) *",
  "Desconto (R$)": "æŠ˜æ‰£ (R$)",
  "Total do Item": "é¡¹ç›®æ€»é¢ (R$)",
  "Quando houver compra": "æ¶‰åŠé‡‡è´­æ—¶",
  "PeÃ§as compradas ou serviÃ§os terceirizados devem ser registrados na O.S. Compra e serviÃ§os, vinculada a esta manutenÃ§Ã£o.": "å¤–è´­é…ä»¶æˆ–å¤–åŒ…æœåŠ¡é¡»ç™»è®°åœ¨å…³è”æœ¬ç»´ä¿®å•çš„é‡‡è´­ä¸ŽæœåŠ¡å·¥å•ä¸­ã€‚",
  "Nenhum equipamento vinculado.": "æš‚æ— å…³è”è®¾å¤‡ã€‚",
  "1. TIPO DE CONTRATO :": "1. åˆåŒç±»åž‹ï¼š",
  "Modalidade de cobranÃ§a": "è®¡è´¹æ–¹å¼",
  "Total Geral": "æ€»è®¡",
  "ADITIVO I": "è¡¥å……åè®® I",
  "Data de InÃ­cio": "å¼€å§‹æ—¥æœŸ",
  "Valor UnitÃ¡rio": "å•ä»·",
  "Tempo de Contrato": "åˆåŒæœŸé™",
  "Tempo Aditivo": "è¡¥å……æœŸé™",
  "Quant. Total": "æ€»æ•°é‡",
  "Valor Un+mob/desmob": "å•ä»·+è¿›é€€åœºè´¹",
  "VALOR TOTAL DO ANEXO :": "é™„ä»¶æ€»é‡‘é¢ï¼š",
  "Acompanhamento da formalizaÃ§Ã£o": "åˆåŒç­¾ç½²è¿›åº¦è·Ÿè¸ª",
  "Acompanhe o envio ao JurÃ­dico e as pendÃªncias atÃ© a conclusÃ£o.": "è·Ÿè¸ªæ³•åŠ¡å®¡æ ¸è¿›åº¦åŠå¾…åŠžäº‹é¡¹ç›´è‡³å®Œæˆã€‚",
  "NÃ£o informado": "æœªå¡«å†™",
  "Em preparaÃ§Ã£o": "å‡†å¤‡ä¸­",
  "Pendente no JurÃ­dico": "æ³•åŠ¡å¾…å¤„ç†",
  "Aguardando documentos": "ç­‰å¾…èµ„æ–™",
  "PendÃªncia / observaÃ§Ã£o": "å¾…åŠž / å¤‡æ³¨",
  "DiÃ¡ria": "æŒ‰æ—¥è®¡è´¹",
  "QuilÃ´metro": "æŒ‰å…¬é‡Œè®¡è´¹",
  "PerÃ­odo individual": "ç‹¬ç«‹å‘¨æœŸ",
  "Documentos do contrato": "åˆåŒæ–‡ä»¶",
  "Anexe a proposta assinada e o Anexo I. Outros documentos fica opcional para anexos adicionais.": "è¯·ä¸Šä¼ å·²ç­¾ç½²çš„æŠ¥ä»·å•åŠé™„ä»¶ Iï¼Œå…¶ä»–æ–‡ä»¶ä½œä¸ºè¡¥å……é™„ä»¶é€‰å¡«ã€‚",
  "Proposta assinada": "å·²ç­¾ç½²æŠ¥ä»·å•",
  "Anexo I": "é™„ä»¶ I",
  "Outros documentos": "å…¶ä»–æ–‡ä»¶",
  "Enviado em": "å‘é€æ—¥æœŸ",
  "Nenhum documento anexado a este contrato.": "æœ¬åˆåŒå°šæœªä¸Šä¼ ä»»ä½•é™„ä»¶ã€‚",
  "UsuÃ¡rio": "æ“ä½œäºº",
  "O botÃ£o": "è¯¥æŒ‰é’®",
  "permite escolher entre primeiro contrato ou aditivo e incluir vÃ¡rios equipamentos com datas e valores individuais.": "å¯é€‰æ‹©é¦–ä»½åˆåŒæˆ–è¡¥å……åè®®ï¼Œå¹¶å½•å…¥å¤šå°è®¾å¤‡åŠå„è‡ªçš„èµ·æ­¢æ—¥æœŸä¸Žå•ä»·ã€‚",
  "VigÃªncia": "æœ‰æ•ˆæœŸ",
  "IdentificaÃ§Ã£o": "åŸºæœ¬è¯†åˆ«",
  "ReferÃªncia": "å‚è€ƒç¼–å·",
  "InformaÃ§Ã£o": "ä¿¡æ¯",
  "MÃ³dulo": "æ¨¡å—",
  "DecisÃ£o": "å®¡æ‰¹å†³å®š",
  "Dados cadastrais e histÃ³rico completo da manutenÃ§Ã£o": "åŸºç¡€æ¡£æ¡ˆåŠå®Œæ•´ç»´ä¿®åŽ†å²",
  "Dados do equipamento": "è®¾å¤‡åŸºæœ¬èµ„æ–™",
  "ManutenÃ§Ã£o preventiva e corretiva": "é¢„é˜²æ€§ä¿å…»ä¸Žæ•…éšœç»´ä¿®",
  "ElÃ©trico": "ç”µåŠ¨",
  "HÃ­brido": "æ··åˆåŠ¨åŠ›",
  "ProprietÃ¡rio": "è‡ªæœ‰è®¾å¤‡",
  "Selecione um fornecedor cadastrado": "é€‰æ‹©å·²ç™»è®°ä¾›åº”å•†",
  "Aguardando mobilizaÃ§Ã£o": "å¾…è¿›åœº",
  "DisponÃ­vel": "å¯ç”¨",
  "Os anexos estÃ£o liberados. Ao escolher o primeiro arquivo, o sistema salvarÃ¡ automaticamente o equipamento como": "é™„ä»¶ä¸Šä¼ å·²è§£é”ã€‚é€‰æ‹©é¦–ä¸ªæ–‡ä»¶åŽï¼Œç³»ç»Ÿå°†è‡ªåŠ¨ä¿å­˜è®¾å¤‡çŠ¶æ€ä¸º",
  "Informe antes o NÂº da frota/ID e o Equipamento.": "è¯·å…ˆå¡«å†™è½¦é˜Ÿç¼–å·/IDåŠè®¾å¤‡åç§°ã€‚",
  "Leitura automÃ¡tica:": "è‡ªåŠ¨è¯†åˆ«ï¼š",
  "Frente de serviÃ§o": "ä½œä¸šé¢",
  "Selecione uma frente cadastrada": "é€‰æ‹©å·²ç™»è®°ä½œä¸šé¢",
  "Selecione um centro de custo": "é€‰æ‹©æˆæœ¬ä¸­å¿ƒ",
  "Selecione um profissional cadastrado": "é€‰æ‹©å·²ç™»è®°äººå‘˜",
  "ObservaÃ§Ãµes": "å¤‡æ³¨",
  "KM/HorÃ­metro": "å…¬é‡Œæ•° / å°æ—¶è¡¨",
  "Nenhuma manutenÃ§Ã£o registrada para este equipamento.": "è¯¥è®¾å¤‡æš‚æ— ç»´ä¿®è®°å½•ã€‚",
  "Em manutenÃ§Ã£o": "ç»´ä¿®ä¸­",
  "Ordenar: Placa": "æŽ’åºï¼šè½¦ç‰Œå·",
  "Ordenar: Equipamento": "æŽ’åºï¼šè®¾å¤‡åç§°",
  "Ordenar: Marca": "æŽ’åºï¼šå“ç‰Œ",
  "Importar O.S. operacional": "å¯¼å…¥è¿è¥ç»´ä¿®å·¥å•",
  "Cria os cÃ³digos da O.S. para vincular por equipamento e data": "ç”Ÿæˆå·¥å•ç¼–å·ä»¥ä¾¿æŒ‰è®¾å¤‡å’Œæ—¥æœŸå…³è”",
  "Aceita XLSX, XLS ou CSV. Localiza o equipamento pelo ID/Frota ou pela placa.": "æ”¯æŒ XLSXã€XLS æˆ– CSV æ–‡ä»¶ï¼ŒæŒ‰ ID/è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰ŒåŒ¹é…è®¾å¤‡ã€‚",
  "Colunas reconhecidas: Data, ID/Frota, Placa, SituaÃ§Ã£o, O.S., horÃ­metro e KM": "è¯†åˆ«åˆ—åï¼šæ—¥æœŸã€ID/è½¦é˜Ÿç¼–å·ã€è½¦ç‰Œã€çŠ¶æ€ã€å·¥å•å·ã€å°æ—¶è¡¨åŠå…¬é‡Œæ•°",
  "Importar manutenÃ§Ã£o operacional do FrotaManu.com": "ä»Ž FrotaManu.com å¯¼å…¥è¿è¥ç»´ä¿®è®°å½•",
  "Mapeamento da planilha": "è¡¨æ ¼åˆ—æ˜ å°„",
  "NÃ£o mapear": "ä¸æ˜ å°„",
  "PrÃ©via e validaÃ§Ã£o automÃ¡tica": "é¢„è§ˆä¸Žè‡ªåŠ¨æ ¡éªŒ",
  "ValidaÃ§Ã£o pelo cadastro": "æŒ‰åŸºç¡€æ¡£æ¡ˆæ ¡éªŒ",
  "Resultado / erro": "ç»“æžœ / é”™è¯¯",
  "Linhas com erro ficam fora da importaÃ§Ã£o; vocÃª poderÃ¡ corrigir o mapeamento antes de confirmar.": "é”™è¯¯è¡Œå°†ä¸ä¼šå¯¼å…¥ï¼›ç¡®è®¤å‰å¯å…ˆä¿®æ­£åˆ—æ˜ å°„ã€‚",
  "Scanner da importaÃ§Ã£o": "å¯¼å…¥æ‰«ææ£€æŸ¥",
  "ConferÃªncia linha por linha do que entrou e do que precisa de correÃ§Ã£o.": "é€è¡Œæ ¸å¯¹å·²å¯¼å…¥æ•°æ®åŠéœ€ä¿®æ­£é¡¹ã€‚",
  "Baixar relatÃ³rio de conferÃªncia": "ä¸‹è½½æ ¸å¯¹æŠ¥å‘Š",
  "Tipo de erro": "é”™è¯¯ç±»åž‹",
  "A empresa selecionada fica disponÃ­vel neste computador mesmo sem internet.": "æ‰€é€‰å…¬å¸èµ„æ–™å·²ç¼“å­˜è‡³æœ¬ç”µè„‘ï¼Œç¦»çº¿çŠ¶æ€ä¸‹ä¹Ÿå¯æ­£å¸¸ä½¿ç”¨ã€‚",
  "Se ainda nÃ£o existir, serÃ¡ criada como referÃªncia operacional para posterior ficha de aprovaÃ§Ã£o.": "è‹¥å°šä¸å­˜åœ¨ï¼Œå°†ä½œä¸ºè¿è¥å‚è€ƒå·¥å•åˆ›å»ºï¼Œä¾›åŽç»­å®¡æ‰¹ç”³è¯·è¡¨å…³è”ã€‚",
  "Existe O.S. operacional neste perÃ­odo": "æœ¬å‘¨æœŸå†…å­˜åœ¨è¿è¥ç»´ä¿®å·¥å•",
  "Confira os dados e confirme se esta Parte DiÃ¡ria deve ser lanÃ§ada como M â€” ManutenÃ§Ã£o.": "è¯·æ ¸å¯¹æ•°æ®å¹¶ç¡®è®¤æœ¬æ¡æ—¥æŠ¥æ˜¯å¦æŒ‰ M â€” ç»´ä¿®å½•å…¥ã€‚",
  "AtÃ©": "è‡³",
  "24 horas": "24å°æ—¶",
  "1 dia": "1å¤©",
  "48 horas": "48å°æ—¶",
  "2 dias": "2å¤©",
  "72 horas": "72å°æ—¶",
  "3 dias": "3å¤©",
  "Todos os cadastros": "å…¨éƒ¨åŸºç¡€æ¡£æ¡ˆ",
  "Importar Excel do efetivo": "å¯¼å…¥èŠ±åå†Œ Excel",
  "lanÃ§amento(s) salvo(s) neste aparelho e ainda nÃ£o confirmado(s) na base": "æ¡è®°å½•å·²æš‚å­˜æœ¬æœºï¼Œå°šæœªåŒæ­¥è‡³äº‘ç«¯æ•°æ®åº“",
  "Nenhum alerta real identificado para a SEPCO1.": "æš‚æœªå‘çŽ° SEPCO1 å¼‚å¸¸é¢„è­¦ã€‚",
  "Os registros desta empresa permanecem isolados das demais empresas administradas.": "æœ¬å…¬å¸æ•°æ®ä¸Žå…¶ä»–å—ç®¡å…¬å¸å®Œå…¨éš”ç¦»ã€‚",
  "O acesso aos mÃ³dulos Ã© definido em": "å„æ¨¡å—è®¿é—®æƒé™è®¾ç½®ä½ç½®ï¼š",
  "usam o mesmo critÃ©rio: valor do equipamento + valor do operador/mÃ£o de obra.": "é‡‡ç”¨ç›¸åŒè®¡è´¹æ ‡å‡†ï¼šè®¾å¤‡ç§Ÿèµè´¹ + æ“ä½œæ‰‹/äººå·¥è´¹ã€‚",
  "Somente se nÃ£o estiver na O.S.": "ä»…å½“æœªå½•å…¥å·¥å•æ—¶å¡«å†™",
  "Preenchido pela O.S.": "ç”±å·¥å•è‡ªåŠ¨å¡«å……",
  "DescriÃ§Ã£o do material, serviÃ§o ou necessidade": "ç‰©æ–™ã€æœåŠ¡æˆ–éœ€æ±‚æè¿°",
  "CondiÃ§Ãµes especiais, escopo, justificativas ou informaÃ§Ãµes para a aprovaÃ§Ã£o": "ç‰¹æ®Šæ¡æ¬¾ã€æœåŠ¡èŒƒå›´ã€è¯´æ˜Žç†ç”±æˆ–å®¡æ‰¹å‚è€ƒä¿¡æ¯",
  "Selecione um profissional": "è¯·é€‰æ‹©äººå‘˜",
  "Selecione um local": "è¯·é€‰æ‹©åœ°ç‚¹",
  "Informe a observaÃ§Ã£o geral da ordem de serviÃ§o": "å¡«å†™ç»´ä¿®å·¥å•æ€»ä½“å¤‡æ³¨",
  "Detalhes do item, justificativa ou aplicaÃ§Ã£o...": "æ˜Žç»†è¯´æ˜Žã€ç†ç”±æˆ–ç”¨é€”...",
  "Selecione ou descreva": "é€‰æ‹©æˆ–è¾“å…¥æè¿°",
  "Ex.: falta documento ou assinatura": "ä¾‹ï¼šç¼ºå°‘é™„ä»¶æˆ–ç­¾å­—",
  "Digite cÃ³digo, placa ou nome...": "è¾“å…¥ç¼–å·ã€è½¦ç‰Œæˆ–åç§°...",
  "ID, placa, equipamento, marca, modelo, locador, obra ou operador": "IDã€è½¦ç‰Œã€è®¾å¤‡ã€å“ç‰Œã€åž‹å·ã€å‡ºç§Ÿæ–¹ã€å·¥ç¨‹æˆ–æ“ä½œæ‰‹",
  "Digite o ID/frota ou a placa": "è¾“å…¥ ID/è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œ",
  "Descreva o serviÃ§o executado": "æè¿°å·²æ‰§è¡Œçš„æœåŠ¡å†…å®¹",
  "Selecione um fornecedor": "è¯·é€‰æ‹©ä¾›åº”å•†",
  "Selecione um condutor": "è¯·é€‰æ‹©é©¾é©¶å‘˜",
  "Separe por vÃ­rgula": "è¯·ç”¨é€—å·åˆ†éš”",
  "Explique por que os valores da mediÃ§Ã£o foram corrigidos.": "è¯·è¯´æ˜Žè®¡é‡é‡‘é¢è°ƒæ•´åŽŸå› ã€‚",
  "RestriÃ§Ãµes, qualificaÃ§Ãµes, afastamentos ou informaÃ§Ãµes adicionais do profissional": "é™åˆ¶æ¡ä»¶ã€èµ„è´¨è¯ä¹¦ã€ä¼‘å‡æˆ–äººå‘˜è¡¥å……ä¿¡æ¯",
  "Informe o nÃºmero, placa ou descriÃ§Ã£o": "è¾“å…¥ç¼–å·ã€è½¦ç‰Œæˆ–æè¿°",
  "InformaÃ§Ãµes adicionais": "è¡¥å……ä¿¡æ¯",
  "Buscar por razÃ£o social, nome fantasia ou CNPJ...": "æŒ‰å…¬å¸å…¨ç§°ã€ç®€ç§°æˆ– CNPJ æœç´¢...",
  "Sair da conta": "é€€å‡ºç™»å½•",
  "Empresa ativa": "å½“å‰å…¬å¸",
  "AÃ§Ã£o exclusiva do Administrador Master": "ä»…é™æ€»ç®¡ç†å‘˜æ“ä½œ",
  "Analisar solicitaÃ§Ãµes": "å®¡æ‰¹ç”³è¯·",
  "Vencimento": "åˆ°æœŸæ—¥",
  "ExclusÃµes aguardando aprovaÃ§Ã£o": "å¾…å®¡æ‰¹çš„åˆ é™¤ç”³è¯·",
  "Nenhum alerta real identificado.": "æš‚æœªå‘çŽ°å¼‚å¸¸é¢„è­¦ã€‚",
  "Aceita XLSX ou CSV no padrÃ£o do sistema. A importaÃ§Ã£o sÃ³ Ã© gravada se todas as linhas forem vÃ¡lidas.": "æ”¯æŒç³»ç»Ÿæ ‡å‡† XLSX æˆ– CSV æ–‡ä»¶ï¼Œä»…åœ¨æ‰€æœ‰è¡Œå‡æœ‰æ•ˆæ—¶æ‰ä¿å­˜å¯¼å…¥ã€‚",
  "NÃºmero do bloco encaminhado ao posto.": "å‘é€è‡³åŠ æ²¹ç«™çš„æ²¹ç¥¨æœ¬ç¼–å·ã€‚",
  "Preenchido pelo equipamento, mas pode ser alterado pela lista.": "æ ¹æ®æ‰€é€‰è®¾å¤‡è‡ªåŠ¨å¡«å……ï¼Œä¹Ÿå¯ä»Žåˆ—è¡¨ä¸­ä¿®æ”¹ã€‚",
  "Usa o cadastro existente de Locais de manutenÃ§Ã£o.": "ä½¿ç”¨å·²ç™»è®°çš„ç»´ä¿®åœ°ç‚¹èµ„æ–™ã€‚",
  "Ã“LEO DIESEL S10": "S10 æŸ´æ²¹",
  "Ã“LEO DIESEL S500": "S500 æŸ´æ²¹",
  "GASOLINA": "æ±½æ²¹",
  "ARLA 32": "è½¦ç”¨å°¿ç´  ARLA 32",
  "RequisiÃ§Ã£o": "é¢†æ–™/åŠ æ²¹å•å·",
  "Placa": "è½¦ç‰Œå·",
  "Total": "åˆè®¡",
  "Alterar": "ä¿®æ”¹",
  "EmissÃ£o": "å¼€ç¥¨æ—¥æœŸ",
  "Pedido": "è®¢å•å·",
  "Imprimir FATURA": "æ‰“å°è´¦å•",
  "Sem O.S. / lanÃ§amento direto": "æ— å·¥å• / ç›´æŽ¥å½•å…¥",
  "Retirada": "å‡ºåº“é¢†ç”¨",
  "Uso direto / vinculado Ã  O.S.": "ç›´æŽ¥ä½¿ç”¨ / å…³è”å·¥å•",
  "Entrada no estoque": "å…¥åº“ç™»è®°",
  "Categoria": "ç±»åˆ«",
  "Frete": "è¿è´¹",
  "Parcelamento": "åˆ†æœŸä»˜æ¬¾",
  "Boleto": "é“¶è¡Œä»˜æ¬¾å• (Boleto)",
  "CartÃ£o": "é“¶è¡Œå¡",
  "Inclua todos os objetos e marque um ou mais fornecedores premiados.": "å½•å…¥æ‰€æœ‰è¯¢ä»·é¡¹ç›®å¹¶å‹¾é€‰ä¸€å®¶æˆ–å¤šå®¶å®šæ ‡ä¾›åº”å•†ã€‚",
  "Fechar": "å…³é—­",
  "Objetos / necessidades a cotar": "å¾…è¯¢ä»·ç‰©æ–™ / éœ€æ±‚",
  "O mesmo mapa pode reunir vÃ¡rios materiais ou serviÃ§os.": "åŒä¸€æŠ¥ä»·å•å¯æ±‡æ€»å¤šé¡¹ææ–™æˆ–æœåŠ¡ã€‚",
  "Adicionar objeto": "æ·»åŠ è¯¢ä»·é¡¹",
  "Premiado": "å·²å®šæ ‡",
  "Validade": "æœ‰æ•ˆæœŸ",
  "Compra direta â€” sem origem": "ç›´æŽ¥é‡‡è´­ â€” æ— å…³è”æ¥æº",
  "Sem mapa â€” justificar no processo": "æ— æŠ¥ä»·å• â€” éœ€åœ¨æµç¨‹ä¸­è¯´æ˜ŽåŽŸå› ",
  "Selecione a causa": "é€‰æ‹©ç»´ä¿®åŽŸå› ",
  "AVARIA (Erro de operaÃ§Ã£o / Batida)": "äººä¸ºæŸåï¼ˆæ“ä½œå¤±è¯¯ / ç¢°æ’žï¼‰",
  "DESGASTE NORMAL (Uso diÃ¡rio / PeÃ§a gasta)": "æ­£å¸¸ç£¨æŸï¼ˆæ—¥å¸¸ä½¿ç”¨ / é›¶ä»¶è€åŒ–ï¼‰",
  "DANOS POR ACESSO (Pista ruim / Buracos / Poeira)": "è·¯å†µæŸåï¼ˆè·¯å†µå·® / å‘æ´¼ / æ‰¬å°˜ï¼‰",
  "FALHA INTERNA/DEFEFEITO (PeÃ§a que quebra sozinha / Defeito de fÃ¡brica)": "å†…éƒ¨æ•…éšœ / è´¨é‡ç¼ºé™·ï¼ˆé›¶ä»¶è‡ªæŸ / å‡ºåŽ‚ç¼ºé™·ï¼‰",
  "Em andamento": "è¿›è¡Œä¸­",
  "ConcluÃ­da": "å·²å®Œæˆ",
  "Selecione o tipo de serviÃ§o": "é€‰æ‹©æœåŠ¡ç±»åž‹",
  "Ficha de Pedido:": "é‡‡è´­ç”³è¯·å•ï¼š",
  "Preparar aviso por e-mail ao locador": "ç”Ÿæˆå‘é€ç»™å‡ºç§Ÿæ–¹çš„é‚®ä»¶é€šçŸ¥",
  "O.S. nÂº:": "å·¥å•ç¼–å·ï¼š",
  "Data:": "æ—¥æœŸï¼š",
  "PeÃ§a | ServiÃ§o": "é…ä»¶ | æœåŠ¡",
  "Selecione um item...": "è¯·é€‰æ‹©é¡¹ç›®...",
  "Compra direta para esta O.S.": "æœ¬å·¥å•ç›´æŽ¥é‡‡è´­",
  "Retirada do estoque": "ä»“åº“é¢†æ–™",
  "Compra pelo locador Â· reembolso": "å‡ºç§Ÿæ–¹åž«ä»˜ Â· æŠ¥é”€",
  "Empresa paga Â· custo da obra": "å…¬å¸æ”¯ä»˜ Â· é¡¹ç›®æˆæœ¬",
  "Locador paga Â· reembolso na mediÃ§Ã£o": "å‡ºç§Ÿæ–¹æ”¯ä»˜ Â· è®¡é‡æŠ¥é”€",
  "Empresa paga Â· descontar do locador": "å…¬å¸æ”¯ä»˜ Â· ä»Žå‡ºç§Ÿæ–¹æ‰£æ¬¾",
  "Tipo": "ç±»åž‹",
  "Qtd.": "æ•°é‡",
  "Vlr. Unit. (R$)": "å•ä»· (R$)",
  "Vlr. Item (R$)": "é¡¹ç›®é‡‘é¢ (R$)",
  "Pagamento": "ä»˜æ¬¾æ–¹",
  "Nenhum item lanÃ§ado ainda.": "å°šæœªå½•å…¥ä»»ä½•æ˜Žç»†é¡¹ã€‚",
  "ConcluÃ­das": "å·²å®Œæˆ",
  "Encerramento / saÃ­da": "å®Œå·¥ / å‡ºåŽ‚æ—¥æœŸ",
  "Aguardando Assinatura": "å¾…ç­¾å­—",
  "Aguardando AprovaÃ§Ã£o": "å¾…å®¡æ‰¹",
  "Em compra / cotaÃ§Ã£o": "é‡‡è´­ / è¯¢ä»·ä¸­",
  "Em execuÃ§Ã£o": "æ‰§è¡Œä¸­",
  "ConcluÃ­do": "å·²å®Œæˆ",
  "Cancelado": "å·²å–æ¶ˆ",
  "Ordem de serviÃ§o": "ç»´ä¿®å·¥å•",
  "Abertura direta â€” sem O.S. operacional": "ç›´æŽ¥å¼€å• â€” æ— å…³è”ç»´ä¿®å•",
  "Vinculada Ã  manutenÃ§Ã£o": "å·²å…³è”ç»´ä¿®å·¥å•",
  "Compra ou serviÃ§o direto, sem alterar a situaÃ§Ã£o operacional do equipamento.": "ç›´æŽ¥é‡‡è´­æˆ–æœåŠ¡ï¼Œä¸å˜æ›´è®¾å¤‡å½“å‰è¿è¡ŒçŠ¶æ€ã€‚",
  "ObservaÃ§Ã£o": "å¤‡æ³¨",
  "RevisÃ£o preventiva e substituiÃ§Ã£o de filtros.": "é¢„é˜²æ€§ä¿å…»åŠæ›´æ¢æ»¤èŠ¯ã€‚",
  "Adicionar peÃ§as e serviÃ§os": "æ·»åŠ é…ä»¶ä¸ŽæœåŠ¡",
  "Preventiva": "é¢„é˜²æ€§ä¿å…»",
  "Corretiva": "æ•…éšœç»´ä¿®",
  "Avaria": "äº‹æ•…/æŸå",
  "Incluir item": "æ·»åŠ æ˜Žç»†",
  "Destino na apropriaÃ§Ã£o": "åˆ†æ‘ŠåŽ»å‘",
  "Itens da O.S. aberta nÃ£o entram na apropriaÃ§Ã£o.": "æœªå®Œå·¥å·¥å•çš„é¡¹ç›®ä¸è®¡å…¥æˆæœ¬åˆ†æ‘Šã€‚",
  "Fluxo financeiro": "è´¢åŠ¡æµå‘",
  "Regra do locador": "å‡ºç§Ÿæ–¹è§„åˆ™",
  "Nova O.S. diÃ¡ria": "æ–°å»ºæ—¥æŠ¥å·¥å•",
  "Parte DiÃ¡ria deve ser lanÃ§ada como M â€” ManutenÃ§Ã£o.": "æ—¥æŠ¥çŠ¶æ€åº”å½•å…¥ä¸º M â€” ç»´ä¿®ã€‚",
  "Dia 31 â€” serÃ¡ mantido no histÃ³rico, mas nÃ£o serÃ¡ contabilizado financeiramente.": "31æ—¥ â€” ä»…ä¿ç•™åœ¨åŽ†å²è®°å½•ä¸­ï¼Œä¸è®¡å…¥è´¢åŠ¡ç»“ç®—ã€‚",
  "Cancelar ediÃ§Ã£o": "å–æ¶ˆç¼–è¾‘",
  "Todos os equipamentos": "å…¨éƒ¨è®¾å¤‡",
  "Exportar Excel": "å¯¼å‡º Excel",
  "Voltar aos dias": "è¿”å›žæŒ‰æ—¥è§†å›¾",
  "Novo lanÃ§amento": "æ–°å¢žè®°å½•",
  "Detalhes": "è¯¦æƒ…",
  "Nenhum lanÃ§amento neste perÃ­odo.": "è¯¥æœŸé—´å†…æš‚æ— è®°å½•ã€‚",
  "Frota": "è½¦é˜Ÿç¼–å·",
  "Adicionar veÃ­culo neste dia": "æ·»åŠ å½“æ—¥è½¦è¾†",
  "Checklist mÃ³vel": "ç§»åŠ¨ç«¯æ£€æŸ¥è¡¨",
  "Preenchimento rÃ¡pido pelo celular.": "æ”¯æŒæ‰‹æœºç«¯å¿«é€Ÿå¡«æŠ¥ã€‚",
  "Motorista:": "é©¾é©¶å‘˜ï¼š",
  "Entrada": "è¿›åœº",
  "InspeÃ§Ã£o periÃ³dica": "å®šæœŸæ£€æŸ¥",
  "IncidÃªncia em uso": "ä½¿ç”¨ä¸­å¼‚å¸¸",
  "SaÃ­da/desmobilizaÃ§Ã£o": "é€€åœº / æ’¤åœº",
  "Rascunho": "è‰ç¨¿",
  "Aprovado": "å·²æ‰¹å‡†",
  "Reprovado": "å·²é©³å›ž",
  "Conforme": "åˆæ ¼",
  "Fornecimentos gerais": "ç»¼åˆæœåŠ¡ä¾›åº”",
  "RELATÃ“RIO NÂº": "æŠ¥å‘Šç¼–å·",
  "RELATÃ“RIO DE FORNECIMENTO DE SERVIÃ‡OS GERAIS": "ç»¼åˆæœåŠ¡ä¾›åº”ç»“ç®—æŠ¥å‘Š",
  "FORNECEDOR:": "ä¾›åº”å•†ï¼š",
  "CENTRO DE CUSTO:": "æˆæœ¬ä¸­å¿ƒï¼š",
  "MEDIÃ‡ÃƒO GERAL:": "æ€»è®¡é‡ï¼š",
  "VALOR DA NOTA:": "å‘ç¥¨é‡‘é¢ï¼š",
  "EMPRESA:": "å…¬å¸ï¼š",
  "LANÃ‡AMENTOS:": "è®°å½•ç¬”æ•°ï¼š",
  "VEÃCULO / USUÃRIO": "è½¦è¾† / ä½¿ç”¨äºº",
  "SÃ©rie": "åºåˆ—å·",
  "Motorista": "é©¾é©¶å‘˜",
  "Tipo equipamento": "è®¾å¤‡ç±»åž‹",
  "C. Custo": "æˆæœ¬ä¸­å¿ƒ",
  "CONFERIDO E APROVADO POR:": "æ ¸å¯¹åŠæ‰¹å‡†äººï¼š",
  "Verificador": "æ ¸å¯¹äºº",
  "Requerente": "ç”³è¯·äºº",
  "Fechamento de fornecimentos gerais": "ç»¼åˆæœåŠ¡æœˆç»“æ±‡æ€»",
  "Use o modelo de fornecedor para borracharia, lava-jato e outros serviÃ§os rÃ¡pidos.": "ä½¿ç”¨ä¾›åº”å•†æ ‡å‡†æ¨¡æ¿æ±‡æ€»è¡¥èƒŽã€æ´—è½¦åŠå…¶ä»–å¿«æ·æœåŠ¡ã€‚",
  "Todos os fornecedores": "å…¨éƒ¨ä¾›åº”å•†",
  "PDF / imprimir": "PDF / æ‰“å°",
  "Escolher planilha de serviÃ§os rÃ¡pidos": "é€‰æ‹©å¿«æ·æœåŠ¡è¡¨æ ¼",
  "IdentificaÃ§Ã£o por ID/frota ou placa": "æŒ‰ ID / è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰ŒæŸ¥æ‰¾",
  "Digite ou selecione o ID/frota ou a placa cadastrada.": "è¾“å…¥æˆ–é€‰æ‹©å·²ç™»è®°çš„ ID / è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œã€‚",
  "Selecione uma categoria de serviÃ§o": "é€‰æ‹©æœåŠ¡ç±»åˆ«",
  "Outro serviÃ§o recorrente": "å…¶ä»–å¸¸è§„æœåŠ¡",
  "Empresa Â· custo da obra": "å…¬å¸æ‰¿æ‹… Â· é¡¹ç›®æˆæœ¬",
  "Cadastro da obra / projeto": "å·¥ç¨‹ / é¡¹ç›®ç™»è®°",
  "Ativa": "è¿›è¡Œä¸­",
  "Suspensa": "å·²æš‚åœ",
  "Cadastrar obra": "æ–°å»ºå·¥ç¨‹",
  "Cliente": "å®¢æˆ·",
  "LocalizaÃ§Ã£o": "ä½ç½®",
  "DIA": "æ—¥æœŸ",
  "SEM.": "æ˜ŸæœŸ",
  "TRAB.": "å·¥ä½œ",
  "INICIAL": "èµ·å§‹",
  "FINAL": "ç»“æŸ",
  "TOTAL": "åˆè®¡",
  "UNIT.": "å•ä»·",
  "LOCAL": "åœ°ç‚¹",
  "DISCRIMINAÃ‡ÃƒO": "æ˜Žç»†è¯´æ˜Ž",
  "PAGTO": "ä»˜æ¬¾æ–¹",
  "TOTAL DE DIAS": "æ€»å¤©æ•°",
  "MÃ‰DIA HO / KM": "å¹³å‡æ²¹è€—ï¼ˆå°æ—¶/å…¬é‡Œï¼‰",
  "BORRACHARIA / LAVAJATO / LUBRIFICAÃ‡ÃƒO": "è¡¥èƒŽ / æ´—è½¦ / æ¶¦æ»‘ä¿å…»",
  "Regra de manutenÃ§Ã£o da empresa": "å…¬å¸ç»´ä¿®å…æ‰£è§„åˆ™",
  "Sem abono": "æ— å…æ‰£å¤©æ•°",
  "Tela para CorreÃ§Ã£o Manual de MediÃ§Ã£o": "æ‰‹åŠ¨è°ƒæ•´è®¡é‡ç•Œé¢",
  "Ajuste valor medido, mobilizaÃ§Ã£o, reembolso, desconto e observaÃ§Ãµes antes de imprimir.": "æ‰“å°å‰å¯è°ƒæ•´è®¡é‡é‡‘é¢ã€è¿›é€€åœºè´¹ã€æŠ¥é”€ã€æ‰£æ¬¾åŠå¤‡æ³¨ã€‚",
  "Imprimir": "æ‰“å°",
  "PerÃ­odo": "å‘¨æœŸ",
  "TolerÃ¢ncia": "å…æ‰£å®½é™",
  "Descontados": "å·²æ‰£æ¬¾å¤©æ•°",
  "Sem ocorrÃªncia de manutenÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æ— ç»´ä¿®è®°å½•ã€‚",
  "PeÃ§as, serviÃ§os, reembolsos e descontos das O.S.": "å·¥å•é…ä»¶ã€æœåŠ¡ã€æŠ¥é”€åŠæ‰£æ¬¾æ˜Žç»†",
  "Nenhuma O.S. financeira concluÃ­da nesta competÃªncia.": "æœ¬è´¦æœŸå†…æš‚æ— å·²å®Œå·¥è´¢åŠ¡å·¥å•ã€‚",
  "Abastecimento e serviÃ§os rÃ¡pidos": "åŠ æ²¹ä¸Žå¿«æ·æœåŠ¡",
  "ConciliaÃ§Ã£o automÃ¡tica": "è‡ªåŠ¨å¯¹è´¦æ±‡æ€»",
  "RelatÃ³rio de mediÃ§Ã£o por locadora": "æŒ‰å‡ºç§Ÿæ–¹ç”Ÿæˆè®¡é‡æŠ¥å‘Š",
  "FaÃ§a os ajustes finais e emita no padrÃ£o oficial SEPCO1.": "å®Œæˆæœ€ç»ˆè°ƒæ•´å¹¶æŒ‰ SEPCO1 å®˜æ–¹æ ‡å‡†æ ¼å¼å¯¼å‡ºã€‚",
  "Gerar": "ç”Ÿæˆ",
  "PerÃ­odo:": "å‘¨æœŸï¼š",
  "TIPO EQUIPAMENTO": "è®¾å¤‡ç±»åž‹",
  "DIAS TRAB": "å·¥ä½œå¤©æ•°",
  "VALOR MEDIDO": "è®¡é‡é‡‘é¢",
  "MOB/DESMOB": "è¿›é€€åœºè´¹",
  "REEMBOLSO": "æŠ¥é”€é‡‘é¢",
  "DESCONTO": "æ‰£æ¬¾é‡‘é¢",
  "OBSERVAÃ‡ÃƒO": "å¤‡æ³¨",
  "Totais": "åˆè®¡",
  "VALOR A SER FATURADO": "åº”å¼€ç¥¨æ€»é‡‘é¢",
  "Salvar correÃ§Ãµes": "ä¿å­˜è°ƒæ•´",
  "Imprimir / salvar PDF": "æ‰“å° / ä¿å­˜ PDF",
  "HistÃ³rico de correÃ§Ãµes para auditoria": "å®¡è®¡ä¿®æ”¹åŽ†å²è®°å½•",
  "Registros permanentes da competÃªncia, com responsÃ¡vel e justificativa.": "æœ¬è´¦æœŸæ°¸ä¹…ç•™ç—•è®°å½•ï¼ˆå«æ“ä½œäººåŠä¿®æ”¹è¯´æ˜Žï¼‰ã€‚",
  "Campo": "å­—æ®µ",
  "Antes": "ä¿®æ”¹å‰",
  "Depois": "ä¿®æ”¹åŽ",
  "Justificativa": "ä¿®æ”¹è¯´æ˜Ž",
  "Nenhum cadastro encontrado.": "æœªæ‰¾åˆ°ç›¸å…³è®°å½•ã€‚",
  "LANÃ‡AMENTO DE PARTE DIÃRIA": "æ—¥æŠ¥å½•å…¥",
  "MediÃ§Ã£o â€” dia 21 ao dia 20": "è®¡é‡å‘¨æœŸ â€” æ¯æœˆ21æ—¥è‡³æ¬¡æœˆ20æ—¥",
  "MÃªs civil â€” dia 01 ao Ãºltimo dia": "è‡ªç„¶æœˆ â€” æ¯æœˆ1æ—¥è‡³æœˆæœ«",
  "Personalizado": "è‡ªå®šä¹‰æ—¥æœŸ",
  "Por tipo de equipamento": "æŒ‰è®¾å¤‡ç±»åž‹",
  "Por equipamento": "æŒ‰å•å°è®¾å¤‡",
  "Gere o relatÃ³rio para exibir os lanÃ§amentos; ajuste os filtros por equipamento e canteiro acima.": "è¯·ç‚¹å‡»ç”ŸæˆæŠ¥è¡¨ä»¥æŸ¥çœ‹è®°å½•ï¼›å¯åœ¨ä¸Šæ–¹æŒ‰è®¾å¤‡å’Œå·¥åœ°ç­›é€‰ã€‚",
  "Painel executivo da frota": "è½¦é˜Ÿç®¡ç†æ‰§è¡Œçœ‹æ¿",
  "Sem despesas registradas no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— è´¹ç”¨è®°å½•ã€‚",
  "Nenhum equipamento cadastrado.": "å°šæœªç™»è®°ä»»ä½•è®¾å¤‡ã€‚",
  "Sem despesas de manutenÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— ç»´ä¿®è´¹ç”¨ã€‚",
  "Sem mediÃ§Ãµes de locaÃ§Ã£o no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— ç§Ÿèµè®¡é‡è®°å½•ã€‚",
  "Sem custos vinculados a equipamentos no perÃ­odo.": "æœ¬å‘¨æœŸå†…æš‚æ— è®¾å¤‡å…³è”æˆæœ¬ã€‚",
  "ManutenÃ§Ã£o direta SEPCO1": "SEPCO1 ç›´æŽ¥ç»´ä¿®è´¹ç”¨",
  "Pago pela empresa e nÃ£o descontado do locador": "ç”±å…¬å¸ç›´æŽ¥æ”¯ä»˜ä¸”ä¸ä»Žå‡ºç§Ÿæ–¹æ‰£æ¬¾",
  "Escolha o relatÃ³rio, consulte, imprima ou exporte.": "é€‰æ‹©æŠ¥è¡¨ç±»åž‹è¿›è¡ŒæŸ¥è¯¢ã€æ‰“å°æˆ–å¯¼å‡ºã€‚",
  "Frota / placa": "è½¦é˜Ÿç¼–å· / è½¦ç‰Œ",
  "Pneu anterior": "åŽŸè£…è½®èƒŽ",
  "Pneu atual": "å½“å‰è½®èƒŽ",
  "CondiÃ§Ã£o": "çŠ¶æ€",
  "Destino": "åŽ»å‘",
  "Certificado": "åˆæ ¼è¯",
  "Nota fiscal": "å‘ç¥¨",
  "EficiÃªncia": "å‡ºå‹¤æ•ˆçŽ‡",
  "ManutenÃ§Ã£o direta": "ç›´æŽ¥ç»´ä¿®",
  "LocaÃ§Ã£o": "ç§Ÿèµè´¹",
  "Grupo": "åˆ†ç»„",
  "ComposiÃ§Ã£o": "è´¹ç”¨æž„æˆ",
  "Tratamento": "å¤„ç†æ–¹å¼",
  "MediÃ§Ã£o mensal dos contratos": "åˆåŒæœˆåº¦è®¡é‡",
  "Custo da obra": "é¡¹ç›®æˆæœ¬",
  "PeÃ§as e serviÃ§os pagos diretamente": "ç›´æŽ¥æ”¯ä»˜çš„é…ä»¶ä¸ŽæœåŠ¡",
  "SEPCO1 + avarias + reembolsos": "SEPCO1 è´¹ç”¨ + æŸå + æŠ¥é”€",
  "Regra financeira:": "è´¢åŠ¡è§„åˆ™ï¼š",
  "RelatÃ³rios ativos para consulta, impressÃ£o e exportaÃ§Ã£o.": "å¯ç”¨äºŽæŸ¥è¯¢ã€æ‰“å°å’Œå¯¼å‡ºçš„å¸¸ç”¨æŠ¥è¡¨ã€‚",
  "RelatÃ³rio selecionado": "å½“å‰æ‰€é€‰æŠ¥è¡¨",
  "Imprimir / PDF": "æ‰“å° / PDF",
  "Acessar": "è¿›å…¥",
  "Importa todos os profissionais que tenham nome na planilha do efetivo.": "æ‰¹é‡å¯¼å…¥èŠ±åå†Œè¡¨æ ¼ä¸­åŒ…å«å§“åçš„æ‰€æœ‰äººå‘˜ã€‚",
  "MatrÃ­cula": "å·¥å·",
  "Nome do profissional": "äººå‘˜å§“å",
  "Contato": "è”ç³»æ–¹å¼",
  "FunÃ§Ã£o": "å²—ä½èŒåŠ¡",
  "AdmissÃ£o": "å…¥èŒæ—¥æœŸ",
  "Exames": "ä½“æ£€",
  "IntegraÃ§Ã£o 1": "å…¥åœºåŸ¹è®­ 1",
  "IntegraÃ§Ã£o 2": "å…¥åœºåŸ¹è®­ 2",
  "IntegraÃ§Ã£o 3": "å…¥åœºåŸ¹è®­ 3",
  "DemissÃ£o": "ç¦»èŒæ—¥æœŸ",
  "NÃºmero da CNH": "é©¾é©¶è¯å·",
  "Validade da CNH": "é©¾é©¶è¯æœ‰æ•ˆæœŸ",
  "Status atual": "å½“å‰çŠ¶æ€",
  "Apto": "åˆæ ¼ä¸Šå²—",
  "Falta exame mÃ©dico": "ç¼ºå°‘ä½“æ£€æŠ¥å‘Š",
  "IntegraÃ§Ã£o pendente": "å¾…å®Œæˆå®‰å…¨åŸ¹è®­",
  "CNH vencida": "é©¾é©¶è¯å·²è¿‡æœŸ",
  "Demitido": "å·²ç¦»èŒ",
  "Inativos": "åœç”¨äººå‘˜",
  "Modo de ediÃ§Ã£o ativo. Confira os dados abaixo e clique em Atualizar.": "å·²è¿›å…¥ç¼–è¾‘æ¨¡å¼ï¼Œè¯·æ ¸å¯¹ä¸‹æ–¹ä¿¡æ¯åŽç‚¹å‡»æ›´æ–°ã€‚",
  "Produto": "äº§å“åç§°",
  "Unidade": "å•ä½",
  "AplicaÃ§Ã£o": "é€‚ç”¨èŒƒå›´",
  "Excluir": "åˆ é™¤",
  "Nenhum produto encontrado.": "æœªæ‰¾åˆ°ç›¸å…³äº§å“ã€‚",
  "Outro": "å…¶ä»–",
  "Optante": "é€‚ç”¨ç¨Žåˆ¶",
  "Ordenar: RazÃ£o social": "æŽ’åºï¼šå…¬å¸å…¨ç§°",
  "Ordenar: Nome fantasia": "æŽ’åºï¼šå…¬å¸ç®€ç§°",
  "Ordenar: CNPJ/CPF": "æŽ’åºï¼šç¨Žå· CNPJ/CPF",
  "Ordenar: Cidade": "æŽ’åºï¼šåŸŽå¸‚",
  "Ordenar: Pagamento": "æŽ’åºï¼šä»˜æ¬¾æ–¹å¼",
  "Telefone": "ç”µè¯",
  "Nenhum fornecedor encontrado.": "æœªæ‰¾åˆ°ç›¸å…³ä¾›åº”å•†ã€‚",
  "Motivo dos lanÃ§amentos ainda pendentes": "æœªé—­çŽ¯è®°å½•åŽŸå› è¯´æ˜Ž",
  "Os dados continuam protegidos neste aparelho e nÃ£o foram apagados.": "æ•°æ®ä»å®‰å…¨ä¿å­˜åœ¨æœ¬è®¾å¤‡ä¸­ï¼Œæœªè¢«åˆ é™¤ã€‚",
  "Administrador": "ç®¡ç†å‘˜",
  "Gestor": "é¡¹ç›®ç»ç†",
  "Consulta": "åªè¯»æŸ¥è¯¢",
  "Nome": "å§“å",
  "Perfil": "æƒé™è§’è‰²",
  "Editar perfil": "ç¼–è¾‘è§’è‰²",
  "Nenhum usuÃ¡rio cadastrado nesta empresa.": "æœ¬å…¬å¸å°šæœªç™»è®°ä»»ä½•ç”¨æˆ·ã€‚",
  "Selecione o usuÃ¡rio": "é€‰æ‹©ç”¨æˆ·",
  "Visualizar": "æŸ¥çœ‹",
  "Incluir": "æ–°å¢ž",
  "Reabrir": "é‡æ–°æ‰“å¼€",
  "Link de primeiro acesso (vÃ¡lido por 48 horas)": "é¦–æ¬¡ç™»å½•æ¿€æ´»é“¾æŽ¥ï¼ˆ48å°æ—¶å†…æœ‰æ•ˆï¼‰",
  "Copiar link do convite": "å¤åˆ¶é‚€è¯·é“¾æŽ¥",
  "UsuÃ¡rios, empresas, fornecedores, obras, centros de custo, equipamentos, marcas e modelos.": "ç”¨æˆ·ã€å…¬å¸ã€ä¾›åº”å•†ã€å·¥ç¨‹ã€æˆæœ¬ä¸­å¿ƒã€è®¾å¤‡ã€å“ç‰ŒåŠåž‹å·ç®¡ç†ã€‚",
  "Consulta e alteraÃ§Ã£o total, incluindo aprovaÃ§Ã£o, cancelamento e reabertura com auditoria.": "å®Œæ•´æŸ¥è¯¢ä¸Žä¿®æ”¹æƒé™ï¼Œå«å®¡æ‰¹ã€å–æ¶ˆåŠå¸¦å®¡è®¡ç•™ç—•çš„é‡æ–°æ‰“å¼€ã€‚",
  "EmissÃ£o de todos os relatÃ³rios operacionais, financeiros e gerenciais.": "ç”Ÿæˆæ‰€æœ‰è¿è¥ã€è´¢åŠ¡åŠç®¡ç†åˆ†æžæŠ¥è¡¨ã€‚",
  "Consultando alertas reais...": "æ­£åœ¨å®žæ—¶æ£€æµ‹å¼‚å¸¸é¢„è­¦...",
  "Consulte o mÃ³dulo Contratos para abrir os dados reais do contrato selecionado.": "è¯·å‰å¾€åˆåŒæ¨¡å—æŸ¥çœ‹æ‰€é€‰åˆåŒçš„è¯¦ç»†èµ„æ–™ã€‚",
  "Dados da empresa": "å…¬å¸åŸºæœ¬èµ„æ–™",
  "IdentificaÃ§Ã£o da empresa administrada e seu vÃ­nculo de acesso.": "å—ç®¡å…¬å¸è¯†åˆ«ä¿¡æ¯åŠè®¿é—®æƒé™å…³è”ã€‚",
  "Alterar informaÃ§Ãµes": "ä¿®æ”¹èµ„æ–™",
  "Excluir empresa": "åˆ é™¤å…¬å¸",
  "Fechar detalhes": "å…³é—­è¯¦æƒ…",
  "Ordenar: CNPJ": "æŽ’åºï¼šç¨Žå· CNPJ",
  "Ordenar: Perfil": "æŽ’åºï¼šè§’è‰²",
  "Nenhuma empresa encontrada.": "æœªæ‰¾åˆ°ç›¸å…³å…¬å¸ã€‚",
  "Carregando empresas...": "æ­£åœ¨åŠ è½½å…¬å¸åˆ—è¡¨...",
  "Primeiro contrato": "æ–°å»ºé¦–ä»½åˆåŒ",
  "Selecione um cadastro": "è¯·é€‰æ‹©ä¸€é¡¹åŸºç¡€èµ„æ–™",
  "LocaÃ§Ã£o + MÃ£o de obra": "è®¾å¤‡ç§Ÿèµ + äººå·¥æœåŠ¡",
  "PrestaÃ§Ã£o de serviÃ§os": "çº¯æœåŠ¡æä¾›",
  "Cadastro rÃ¡pido de locador/fornecedor": "å¿«é€Ÿç™»è®°å‡ºç§Ÿæ–¹ / ä¾›åº”å•†",
  "O cadastro ficarÃ¡ disponÃ­vel tambÃ©m para contratos, notas fiscais, cotaÃ§Ãµes e ordens de serviÃ§o.": "ä¿å­˜åŽå°†åŒæ­¥å¯ç”¨äºŽåˆåŒã€å‘ç¥¨ã€è¯¢ä»·å•åŠç»´ä¿®å·¥å•ã€‚",
  "Marca/modelo:": "å“ç‰Œ / åž‹å·ï¼š",
  "Chassi:": "è½¦æž¶å·ï¼š",
  "Renavam:": "è½¦è¾†ç™»è®°å· (Renavam)ï¼š",
  "Valor total calculado para o Anexo I": "é™„ä»¶ I è®¡ç®—æ€»é‡‘é¢",
  "LocaÃ§Ã£o de equipamento": "çº¯è®¾å¤‡ç§Ÿèµ",
  "Comodato": "æ— å¿å€Ÿç”¨ (Comodato)",
  "ComposiÃ§Ã£o do valor mensal": "æœˆç§Ÿé‡‘æž„æˆ",
  "Valor mensal da locaÃ§Ã£o": "è®¾å¤‡æœˆç§Ÿé‡‘",
  "Valor mensal da mÃ£o de obra": "äººå·¥æœˆè´¹ç”¨",
  "Acidente": "äº‹æ•…",
  "Notas de crÃ©dito de combustÃ­vel": "ç‡ƒæ²¹é¢„ä»˜ä¿¡ç”¨å•",
  "Cadastre cada crÃ©dito aqui uma vez. O abastecimento apenas registra seu uso e saldo.": "åœ¨æ­¤ç™»è®°ä¸€æ¬¡ä¿¡ç”¨é¢åº¦ï¼Œæ—¥å¸¸åŠ æ²¹å°†è‡ªåŠ¨æ‰£å‡å¹¶ç»Ÿè®¡ä½™é¢ã€‚",
  "Cadastrar nota de crÃ©dito": "ç™»è®°ç‡ƒæ²¹ä¿¡ç”¨å•",
  "Valor original (R$)": "åŽŸå§‹é‡‘é¢ (R$)",
  "Nota": "å•æ®ç¼–å·",
  "Original": "åŽŸå§‹é¢åº¦",
  "Utilizado": "å·²ä½¿ç”¨",
  "Nenhuma nota de crÃ©dito cadastrada.": "å°šæœªç™»è®°ä»»ä½•ç‡ƒæ²¹ä¿¡ç”¨å•ã€‚",
  "Origem / Movimento *": "é‡‡è´­æ¥æº *",
  "Fornecedor *": "ä¾›åº”å•† *",
  "Pagamento / Responsabilidade *": "ä»˜æ¬¾ / è´£ä»» *",
  "ObservaÃ§Ã£o do Item": "é¡¹ç›®å¤‡æ³¨",
  "Adicionar Item": "æ·»åŠ é¡¹ç›®",
  "Itens da Ordem de ServiÃ§os": "å·¥å•é¡¹ç›®æ˜Žç»†",
  "Totais da OS": "å·¥å•åˆè®¡",
  "Total Bruto": "æ€»é‡‘é¢",
  "Total Desconto": "æ€»æŠ˜æ‰£",
  "Total da Ordem de ServiÃ§os": "å·¥å•æœ€ç»ˆæ€»é¢",
  "Abertura da Ordem de ServiÃ§o": "æ–°å»ºå·¥å•",
  "Editar Ordem de ServiÃ§o": "ç¼–è¾‘å·¥å•",
  "Preencha os dados para formalizaÃ§Ã£o da O.S.": "å¡«å†™å·¥å•ç”³è¯·ä¿¡æ¯",
  "Data de abertura": "ç”³è¯·æ—¥æœŸ",
  "Tipo da O.S.": "å·¥å•ç±»åž‹",
  "O.S. operacional de origem": "å…³è”ç»´ä¿®å•",
  "Mapa de cotaÃ§Ã£o aprovado": "æ‰¹å‡†æŠ¥ä»·å•",
  "Causa": "ç»´ä¿®åŽŸå› ",
  "Elaborador / mecÃ¢nico": "åˆ¶å• / ç»´ä¿®å‘˜",
  "Local da manutenÃ§Ã£o": "ç»´ä¿®åœ°ç‚¹",
  "ClassificaÃ§Ã£o para a Ficha": "ç”³è¯·è¡¨åˆ†ç±»",
  "Reparo normal": "æ­£å¸¸ç»´ä¿®",
  "Conserto de quebras ou desgaste natural de uso.": "æ­£å¸¸ä½¿ç”¨ç£¨æŸæˆ–è‡ªç„¶æ•…éšœç»´ä¿®ã€‚",
  "Batidas, sinistros, avarias ou danos por mau uso.": "ç¢°æ’žã€äº‹æ•…ã€æŸåæˆ–ä¸å½“ä½¿ç”¨é€ æˆçš„æ•…éšœã€‚",
  "RevisÃ£o programada, troca de Ã³leo e filtros.": "å®šæœŸä¿å…»ã€æ›´æ¢æœºæ²¹åŠæ»¤èŠ¯ã€‚",
  "ReparaÃ§Ã£o de acidentes": "äº‹æ•…ç»´ä¿®",
  "ObservaÃ§Ã£o / descriÃ§Ã£o da necessidade ou defeito": "å¤‡æ³¨ / æ•…éšœæˆ–éœ€æ±‚æè¿°",
  "Abrir O.S.": "æäº¤å·¥å•",
  "Voltar": "è¿”å›ž",
  "Cancelar": "å–æ¶ˆ",
  "Empresa": "å…¬å¸",
  "Mapa de cotaÃ§Ã£o": "æŠ¥ä»·å•æ±‡æ€»",
  "Nova ordem de serviÃ§o": "æ–°å»ºå·¥å•",
  "Fila de Ordens de ServiÃ§o": "å·¥å•åˆ—è¡¨",
  "Somente pendÃªncias": "ä»…æ˜¾ç¤ºå¾…å¤„ç†",
  "1. SolicitaÃ§Ã£o e orÃ§amento": "1. ç”³è¯·ä¸Žé¢„ç®—",
  "2. Ficha aprovada": "2. ç”³è¯·è¡¨å·²å®¡æ‰¹",
  "3. O.S. e execuÃ§Ã£o": "3. å·¥å•æ‰§è¡Œä¸­",
  "4. Pagamento": "4. ä»˜æ¬¾å¤„ç†",
  "5. ApropriaÃ§Ã£o": "5. æˆæœ¬åˆ†æ‘Š",
  "Ficha de Pedido: abra a O.S. primeiro, lance todos os produtos e serviÃ§os com seus respectivos fornecedores e somente depois solicite a aprovaÃ§Ã£o da Ficha.": "é‡‡è´­ç”³è¯·è¡¨ï¼šè¯·å…ˆåˆ›å»ºå·¥å•ï¼Œå½•å…¥æ‰€æœ‰é…ä»¶ã€æœåŠ¡åŠå¯¹åº”ä¾›åº”å•†åŽï¼Œå†æäº¤ç”³è¯·è¡¨å®¡æ‰¹ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra como reembolso somente depois da conferÃªncia e conclusÃ£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra automaticamente como reembolso na linha 41 da ApropriaÃ§Ã£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "1. SolicitaÃ§Ã£o e orÃ§amento": "1. ç”³è¯·ä¸Žé¢„ç®—",
  "2. Ficha aprovada": "2. ç”³è¯·è¡¨å·²å®¡æ‰¹",
  "3. O.S. e execuÃ§Ã£o": "3. å·¥å•æ‰§è¡Œä¸­",
  "4. Pagamento": "4. ä»˜æ¬¾å¤„ç†",
  "5. ApropriaÃ§Ã£o": "5. æˆæœ¬åˆ†æ‘Š",
  "Ficha de Pedido: abra a O.S. primeiro, lance todos os produtos e serviÃ§os com seus respectivos fornecedores e somente depois solicite a aprovaÃ§Ã£o da Ficha.": "é‡‡è´­ç”³è¯·è¡¨ï¼šè¯·å…ˆåˆ›å»ºå·¥å•ï¼Œå½•å…¥æ‰€æœ‰é…ä»¶ã€æœåŠ¡åŠå¯¹åº”ä¾›åº”å•†åŽï¼Œå†æäº¤ç”³è¯·è¡¨å®¡æ‰¹ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra como reembolso somente depois da conferÃªncia e conclusÃ£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra automaticamente como reembolso na linha 41 da ApropriaÃ§Ã£o.": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾éœ€å°†å‘ç¥¨å…³è”è‡³å·¥å•ï¼›å‡ºç§Ÿæ–¹åž«ä»˜è´¹ç”¨å°†åœ¨æ ¸å¯¹å¹¶å®Œå·¥åŽè‡ªåŠ¨è®¡å…¥åˆ†æ‘Šè¡¨ç¬¬41è¡ŒæŠ¥é”€ã€‚",
  "Editar Ordem de ServiÃ§o": "ç¼–è¾‘å·¥å•",
  "ServiÃ§os rÃ¡pidos": "å¿«æ·æœåŠ¡",
  "Partes diÃ¡rias": "æ¯æ—¥è®°å½•",
  Abastecimento: "åŠ æ²¹ç®¡ç†",
  "Notas fiscais": "å‘ç¥¨ç®¡ç†",
  ApropriaÃ§Ã£o: "è®¾å¤‡è®¡é‡",
  RelatÃ³rios: "æŠ¥è¡¨ä¸­å¿ƒ",
  "Obras e serviÃ§os": "å·¥ç¨‹ä¸ŽæœåŠ¡",
  Empresas: "å…¬å¸",
  "Central administrativa": "ç®¡ç†ä¸­å¿ƒ",
  "UsuÃ¡rios e permissÃµes": "ç”¨æˆ·ä¸Žæƒé™",
  "Backup e sincronizaÃ§Ã£o": "å¤‡ä»½ä¸ŽåŒæ­¥",
  Cadastros: "åŸºç¡€èµ„æ–™",
  OPERAÃ‡ÃƒO: "è¿è¥",
  ADMINISTRAÃ‡ÃƒO: "ç®¡ç†",
  "GestÃ£o integrada": "ç»¼åˆç®¡ç†",
  Administrador: "ç®¡ç†å‘˜",
  "Ambiente multiempresa": "å¤šå…¬å¸çŽ¯å¢ƒ",
  "Bom dia, JoÃ£o": "æ—©ä¸Šå¥½ï¼ŒJoÃ£o",
  "Acompanhe as pendÃªncias e a operaÃ§Ã£o da frota em tempo real.":
    "å®žæ—¶æŸ¥çœ‹å¾…åŠžäº‹é¡¹å’Œè½¦é˜Ÿè¿è¥æƒ…å†µã€‚",
  "Importar planilha": "å¯¼å…¥è¡¨æ ¼",
  "Novo equipamento": "æ–°å¢žè®¾å¤‡",
  "Equipamentos ativos": "åœ¨ç”¨è®¾å¤‡",
  "Contratos ativos": "æœ‰æ•ˆåˆåŒ",
  "O.S. em andamento": "è¿›è¡Œä¸­çš„å·¥å•",
  "ApropriaÃ§Ã£o do mÃªs": "æœ¬æœˆè®¾å¤‡è®¡é‡",
  "Contratos prÃ³ximos do vencimento": "å³å°†åˆ°æœŸçš„åˆåŒ",
  "Prioridade para renovaÃ§Ã£o ou encerramento": "ä¼˜å…ˆç»­ç­¾æˆ–ç»ˆæ­¢",
  "Ver todos": "æŸ¥çœ‹å…¨éƒ¨",
  "Alertas operacionais": "è¿è¥æé†’",
  "Exigem atenÃ§Ã£o hoje": "ä»Šæ—¥éœ€å…³æ³¨",
  "SituaÃ§Ã£o da frota (equipamentos)": "è½¦é˜ŸçŠ¶æ€",
  "AÃ§Ãµes rÃ¡pidas": "å¿«æ·æ“ä½œ",
  "LanÃ§ar parte diÃ¡ria": "å¡«å†™æ¯æ—¥è®°å½•",
  "Abrir ordem de serviÃ§o": "æ–°å»ºå·¥å•",
  "Importar abastecimento": "å¯¼å…¥åŠ æ²¹è®°å½•",
  "Novo abastecimento": "æ–°å¢žåŠ æ²¹è®°å½•",
  "LanÃ§amento manual": "æ‰‹å·¥å½•å…¥",
  "Baixar planilha padrÃ£o": "ä¸‹è½½æ ‡å‡†è¡¨æ ¼",
  "HistÃ³rico de abastecimentos": "åŠ æ²¹è®°å½•",
  "PreÃ§o por litro": "æ¯å‡ä»·æ ¼",
  Litros: "å‡æ•°",
  Posto: "åŠ æ²¹ç«™",
  Produto: "ç‡ƒæ–™",
  Motorista: "é©¾é©¶å‘˜",
  "Gerar apropriaÃ§Ã£o": "ç”Ÿæˆè®¾å¤‡è®¡é‡",
  "Novo contrato": "æ–°å¢žåˆåŒ",
  "Nova O.S.": "æ–°å¢žå·¥å•",
  "Nova obra": "æ–°å¢žå·¥ç¨‹",
  "Nova empresa": "æ–°å¢žå…¬å¸",
  "Novo usuÃ¡rio": "æ–°å¢žç”¨æˆ·",
  "Novo cadastro": "æ–°å¢žèµ„æ–™",
  "Buscar nÃºmero, fornecedor ou objeto...": "æœç´¢ç¼–å·ã€ä¾›åº”å•†æˆ–åˆåŒæ ‡çš„â€¦",
  "Todos os status": "æ‰€æœ‰çŠ¶æ€",
  Exportar: "å¯¼å‡º",
  NÃºmero: "ç¼–å·",
  "Objeto / fornecedor": "åˆåŒæ ‡çš„ / ä¾›åº”å•†",
  VigÃªncia: "æœ‰æ•ˆæœŸ",
  "Saldo disponÃ­vel": "å¯ç”¨ä½™é¢",
  Status: "çŠ¶æ€",
  Detalhes: "è¯¦æƒ…",
  Abrir: "æ‰“å¼€",
  Ativo: "æœ‰æ•ˆ",
  "A vencer": "å³å°†åˆ°æœŸ",
  "PermissÃµes por usuÃ¡rio e mÃ³dulo": "æŒ‰ç”¨æˆ·å’Œæ¨¡å—è®¾ç½®æƒé™",
  MÃ³dulo: "æ¨¡å—",
  Visualizar: "æŸ¥çœ‹",
  Incluir: "æ–°å¢ž",
  Alterar: "ä¿®æ”¹",
  Excluir: "åˆ é™¤",
  "Salvar permissÃµes": "ä¿å­˜æƒé™",
  Data: "æ—¥æœŸ",
  "Salvar lanÃ§amentos": "ä¿å­˜è®°å½•",
  Equipamento: "è®¾å¤‡",
  "HorÃ­m. inicial": "åˆå§‹å°æ—¶è¡¨",
  "HorÃ­m. final": "æœ€ç»ˆå°æ—¶è¡¨",
  Total: "æ€»è®¡",
  "KM inicial": "åˆå§‹é‡Œç¨‹",
  "KM final": "æœ€ç»ˆé‡Œç¨‹",
  SituaÃ§Ã£o: "çŠ¶æ€",
  "T â€¢ Trabalhando": "T â€¢ å·¥ä½œä¸­",
  "D â€¢ Ã€ disposiÃ§Ã£o": "D â€¢ å¾…å‘½",
  "M â€¢ ManutenÃ§Ã£o": "M â€¢ ç»´ä¿®",
  "AB â€¢ Abono": "AB â€¢ è±å…",
  "PrÃ©via da apropriaÃ§Ã£o": "è®¾å¤‡è®¡é‡é¢„è§ˆ",
  Excel: "Excel",
  "PDF A4": "A4 PDF",
  "APROPRIAÃ‡ÃƒO DE EQUIPAMENTO": "è®¾å¤‡è®¡é‡æŠ¥è¡¨",
  "Valor mensal": "æœˆç§Ÿé‡‘é¢",
  Descontos: "æ‰£æ¬¾",
  "Total medido": "è®¡é‡æ€»é¢",
  "Fontes consolidadas": "æ±‡æ€»æ¥æº",
  "Contrato e mediÃ§Ã£o": "åˆåŒä¸Žè®¡é‡",
  "Gerar relatÃ³rio final": "ç”Ÿæˆæœ€ç»ˆæŠ¥å‘Š",
  Confirmar: "ç¡®è®¤",
  Cancelar: "å–æ¶ˆ",
  "Preencha ou revise as informaÃ§Ãµes abaixo.": "è¯·å¡«å†™æˆ–æ£€æŸ¥ä»¥ä¸‹ä¿¡æ¯ã€‚",
  IdentificaÃ§Ã£o: "æ ‡è¯†",
  ObservaÃ§Ã£o: "å¤‡æ³¨",
  "Escolher arquivo": "é€‰æ‹©æ–‡ä»¶",
  "Enviar ao jurÃ­dico": "å‘é€è‡³æ³•åŠ¡éƒ¨",
  ConcluÃ­do: "å·²å®Œæˆ",
  Pendente: "å¾…å¤„ç†",
  "Notas registradas": "å·²ç™»è®°å‘ç¥¨",
  "Entrada de nota fiscal": "å½•å…¥è¿›é¡¹å‘ç¥¨",
  "Localizador de notas fiscais lanÃ§adas": "å·²å½•å…¥å‘ç¥¨æŸ¥è¯¢",
  "Notas fiscais de entrada": "è¿›é¡¹å‘ç¥¨",
  "Cadastro de Nota Fiscal de Entrada": "è¿›é¡¹å‘ç¥¨ç™»è®°",
  "Dados da NFe, itens, O.S. e parcelamento.": "å‘ç¥¨ä¿¡æ¯ã€é¡¹ç›®ã€å·¥å•å’Œåˆ†æœŸä»˜æ¬¾ã€‚",
  "NÃºmero da nota": "å‘ç¥¨å·ç ",
  EmissÃ£o: "å¼€ç¥¨æ—¥æœŸ",
  Fornecedor: "ä¾›åº”å•†",
  "Centro de custo": "æˆæœ¬ä¸­å¿ƒ",
  Pedido: "é‡‡è´­å•",
  "Aguardando conferÃªncia": "ç­‰å¾…å®¡æ ¸",
  Aprovada: "å·²æ‰¹å‡†",
  Cancelada: "å·²å–æ¶ˆ",
  "Nenhuma nota fiscal registrada.": "å°šæ— å‘ç¥¨è®°å½•ã€‚",
  "Nenhuma nota encontrada com este filtro.": "æœªæ‰¾åˆ°ç¬¦åˆç­›é€‰æ¡ä»¶çš„å‘ç¥¨ã€‚",
  "Dados do fornecedor": "ä¾›åº”å•†èµ„æ–™",
  "Dados financeiros": "è´¢åŠ¡èµ„æ–™",
  "Fornecedores e locadores": "ä¾›åº”å•†ä¸Žå‡ºç§Ÿæ–¹",
  "Fornecedores cadastrados": "å·²ç™»è®°ä¾›åº”å•†",
  "Dados cadastrais, contatos e informaÃ§Ãµes financeiras.": "ç™»è®°èµ„æ–™ã€è”ç³»äººå’Œè´¢åŠ¡ä¿¡æ¯ã€‚",
  "RazÃ£o social": "å…¬å¸æ³•å®šåç§°",
  "Nome fantasia": "å•†ä¸šåç§°",
  "CNPJ / CPF": "ç¨Žå· CNPJ / CPF",
  "InscriÃ§Ã£o estadual": "å·žç¨Žç™»è®°å·",
  EndereÃ§o: "åœ°å€",
  Bairro: "è¡—åŒº",
  CEP: "é‚®æ”¿ç¼–ç ",
  Cidade: "åŸŽå¸‚",
  UF: "å·ž",
  "Nome do contato": "è”ç³»äººå§“å",
  Telefone: "ç”µè¯",
  "E-mail": "ç”µå­é‚®ç®±",
  "Tipo de frete": "è¿è´¹ç±»åž‹",
  "Sem frete": "æ— è¿è´¹",
  Outro: "å…¶ä»–",
  "Simples Nacional": "ç®€æ˜“ç¨Žåˆ¶",
  "NÃ£o optante": "éžç®€æ˜“ç¨Žåˆ¶",
  Optante: "ç®€æ˜“ç¨Žåˆ¶ä¼ä¸š",
  "Forma de pagamento": "ä»˜æ¬¾æ–¹å¼",
  "CrÃ©dito em conta prÃ³pria": "è½¬å…¥æœ¬äººè´¦æˆ·",
  PIX: "PIX å³æ—¶æ”¯ä»˜",
  Boleto: "é“¶è¡Œç¥¨æ®",
  "TransferÃªncia / TED": "é“¶è¡Œè½¬è´¦ / TED",
  "Chave PIX": "PIX å¯†é’¥",
  "Titular da conta": "è´¦æˆ·æŒæœ‰äºº",
  "Tipo de conta": "è´¦æˆ·ç±»åž‹",
  "Conta Corrente": "æ´»æœŸè´¦æˆ·",
  "Conta PoupanÃ§a": "å‚¨è“„è´¦æˆ·",
  "Conta Pagamento": "æ”¯ä»˜è´¦æˆ·",
  Banco: "é“¶è¡Œ",
  AgÃªncia: "æ”¯è¡Œ",
  "NÃºmero da conta": "è´¦å·",
  "Contato financeiro": "è´¢åŠ¡è”ç³»äºº",
  "Cadastrar fornecedor": "ç™»è®°ä¾›åº”å•†",
  "Atualizar fornecedor": "æ›´æ–°ä¾›åº”å•†",
  "Nenhum fornecedor cadastrado.": "å°šæ— ä¾›åº”å•†è®°å½•ã€‚",
  Editar: "ç¼–è¾‘",
  "Tipo de equipamento": "è®¾å¤‡ç±»åž‹",
  "Equipamentos cadastrados": "å·²ç™»è®°è®¾å¤‡",
  "Cadastrar equipamento": "ç™»è®°è®¾å¤‡",
  "Fechar cadastro": "å…³é—­ç™»è®°",
  DescriÃ§Ã£o: "è¯´æ˜Ž",
  Marca: "å“ç‰Œ",
  Modelo: "åž‹å·",
  "Ano de fabricaÃ§Ã£o": "åˆ¶é€ å¹´ä»½",
  Cor: "é¢œè‰²",
  CombustÃ­vel: "ç‡ƒæ–™ç±»åž‹",
  Chassi: "è½¦æž¶å·",
  Renavam: "RENAVAM ç™»è®°å·",
  "NÃºmero de sÃ©rie": "åºåˆ—å·",
  "Propriedade e contrato": "æ‰€æœ‰æƒä¸ŽåˆåŒ",
  "PrÃ³prio?": "è‡ªæœ‰è®¾å¤‡ï¼Ÿ",
  Sim: "æ˜¯",
  NÃ£o: "å¦",
  ProprietÃ¡rio: "æ‰€æœ‰äºº",
  "CPF/CNPJ do proprietÃ¡rio": "æ‰€æœ‰äºº CPF/CNPJ",
  "Locador/fornecedor": "å‡ºç§Ÿæ–¹/ä¾›åº”å•†",
  "CPF/CNPJ do locador": "å‡ºç§Ÿæ–¹ CPF/CNPJ",
  "Comodato?": "å€Ÿç”¨åˆåŒï¼Ÿ",
  "Empresa locadora (comodato)": "å€Ÿç”¨è®¾å¤‡å‡ºç§Ÿå…¬å¸",
  "CNPJ da empresa locadora": "å‡ºç§Ÿå…¬å¸ CNPJ",
  "Em cadastramento": "ç™»è®°ä¸­",
  DisponÃ­vel: "å¯ç”¨",
  Desmobilizado: "å·²é€€åœº",
  "Data de chegada": "åˆ°åœºæ—¥æœŸ",
  "Data de saÃ­da": "ç¦»åœºæ—¥æœŸ",
  "Checklist de entrada": "è¿›åœºæ£€æŸ¥è¡¨",
  Aprovado: "å·²æ‰¹å‡†",
  Reprovado: "æœªé€šè¿‡",
  "Aprovado com ressalva": "æœ‰æ¡ä»¶æ‰¹å‡†",
  "DocumentaÃ§Ã£o e guia do tacÃ³grafo": "è¯ä»¶ä¸Žè¡Œè½¦è®°å½•ä»ªæ£€å®šæ–‡ä»¶",
  "Data do cadastro": "ç™»è®°æ—¥æœŸ",
  "Vencimento CRLV": "CRLV åˆ°æœŸæ—¥",
  "NÃºmero do tacÃ³grafo": "è¡Œè½¦è®°å½•ä»ªç¼–å·",
  "EmissÃ£o/aferiÃ§Ã£o do tacÃ³grafo": "è¡Œè½¦è®°å½•ä»ªæ£€å®šæ—¥æœŸ",
  "Vencimento do tacÃ³grafo": "è¡Œè½¦è®°å½•ä»ªåˆ°æœŸæ—¥",
  "ApÃ³lice de seguro": "ä¿é™©å•",
  "Seguradora/segurado": "ä¿é™©å…¬å¸/è¢«ä¿é™©äºº",
  "NÃºmero da apÃ³lice": "ä¿é™©å•å·",
  "InÃ­cio do seguro": "ä¿é™©ç”Ÿæ•ˆæ—¥æœŸ",
  "Vencimento do seguro": "ä¿é™©åˆ°æœŸæ—¥",
  "Anexar e consultar documentos": "ä¸Šä¼ å’ŒæŸ¥çœ‹æ–‡ä»¶",
  "Checklist de entrada e inspeÃ§Ã£o": "è¿›åœºæ£€æŸ¥ä¸Žæ£€éªŒ",
  "Item da inspeÃ§Ã£o": "æ£€æŸ¥é¡¹ç›®",
  Resultado: "ç»“æžœ",
  Conforme: "åˆæ ¼",
  "NÃ£o conforme": "ä¸åˆæ ¼",
  "NÃ£o se aplica": "ä¸é€‚ç”¨",
  "ObservaÃ§Ã£o geral": "æ€»ä½“å¤‡æ³¨",
  "Resultado final": "æœ€ç»ˆç»“æžœ",
  Rascunho: "è‰ç¨¿",
  "Salvar checklist": "ä¿å­˜æ£€æŸ¥è¡¨",
  "AlocaÃ§Ã£o atual": "å½“å‰é…ç½®",
  Obra: "å·¥ç¨‹",
  Frente: "ä½œä¸šé¢",
  "Condutor/operador": "é©¾é©¶å‘˜/æ“ä½œå‘˜",
  "MediÃ§Ã£o e perÃ­odo": "è®¡é‡ä¸Žå‘¨æœŸ",
  "Tipo de mediÃ§Ã£o": "è®¡é‡æ–¹å¼",
  QuilÃ´metro: "å…¬é‡Œ",
  HorÃ­metro: "å°æ—¶è¡¨",
  DiÃ¡ria: "æ—¥ç§Ÿ",
  Mensal: "æœˆç§Ÿ",
  "KM atual": "å½“å‰å…¬é‡Œæ•°",
  "HorÃ­metro atual": "å½“å‰å°æ—¶è¡¨",
  ObservaÃ§Ãµes: "å¤‡æ³¨",
  "Salvar equipamento": "ä¿å­˜è®¾å¤‡",
  "Produtos e serviÃ§os": "äº§å“ä¸ŽæœåŠ¡",
  "Produto / serviÃ§o": "äº§å“ / æœåŠ¡",
  Categoria: "ç±»åˆ«",
  Tipo: "ç±»åž‹",
  Unidade: "å•ä½",
  "AplicaÃ§Ã£o / equipamento compatÃ­vel": "é€‚ç”¨è®¾å¤‡",
  "ReferÃªncia do fabricante": "åˆ¶é€ å•†å‚è€ƒå·",
  Cadastrar: "ç™»è®°",
  Atualizar: "æ›´æ–°",
  "HistÃ³rico de compra": "é‡‡è´­åŽ†å²",
  "Menor preÃ§o": "æœ€ä½Žä»·æ ¼",
  "PreÃ§o unitÃ¡rio": "å•ä»·",
  Quantidade: "æ•°é‡",
  "CatÃ¡logo cadastrado": "å·²ç™»è®°ç›®å½•",
  "Todos os cadastros": "å…¨éƒ¨åŸºç¡€èµ„æ–™",
  "Cadastros principais": "ä¸»è¦åŸºç¡€èµ„æ–™",
  "Cadastros administrativos": "ç®¡ç†åŸºç¡€èµ„æ–™",
  "Base de dados utilizada por todos os mÃ³dulos do sistema.": "ç³»ç»Ÿæ‰€æœ‰æ¨¡å—ä½¿ç”¨çš„åŸºç¡€æ•°æ®åº“ã€‚",
  "Registros cadastrados": "å·²ç™»è®°è®°å½•",
  CÃ³digo: "ä»£ç ",
  Nome: "åç§°",
  Pesquisar: "æœç´¢",
  "Salvar cadastro": "ä¿å­˜èµ„æ–™",
  "Parte diÃ¡ria": "æ¯æ—¥è®°å½•",
  "Novo lanÃ§amento manual": "æ–°å¢žæ‰‹å·¥è®°å½•",
  "Ver lanÃ§amentos do dia": "æŸ¥çœ‹å½“æ—¥è®°å½•",
  "Cadastrar uma parte diÃ¡ria sem planilha": "æ— éœ€è¡¨æ ¼ï¼Œæ‰‹å·¥å¡«å†™æ¯æ—¥è®°å½•",
  "Localize o equipamento pelo nÃºmero da frota ou pela placa": "æŒ‰è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰ŒæŸ¥æ‰¾è®¾å¤‡",
  "NÂº da frota / ID": "è½¦é˜Ÿç¼–å· / ID",
  Placa: "è½¦ç‰Œ",
  "HorÃ­metro inicial": "åˆå§‹å°æ—¶è¡¨",
  "HorÃ­metro final": "æœ€ç»ˆå°æ—¶è¡¨",
  "Total horÃ­metro": "å°æ—¶è¡¨åˆè®¡",
  "Total KM": "å…¬é‡Œæ•°åˆè®¡",
  "NÃºmero da O.S.": "å·¥å•ç¼–å·",
  "Salvar parte diÃ¡ria": "ä¿å­˜æ¯æ—¥è®°å½•",
  "Importar abastecimentos": "å¯¼å…¥åŠ æ²¹è®°å½•",
  "Escolher planilha": "é€‰æ‹©è¡¨æ ¼",
  "ValidaÃ§Ã£o por frota/ID e/ou placa": "æŒ‰è½¦é˜Ÿç¼–å·/ID å’Œ/æˆ–è½¦ç‰ŒéªŒè¯",
  RN: "RN",
  "Motorista / operador": "é©¾é©¶å‘˜ / æ“ä½œå‘˜",
  "Valor total": "æ€»é‡‘é¢",
  "Salvar abastecimento": "ä¿å­˜åŠ æ²¹è®°å½•",
  "HistÃ³rico de abastecimentos": "åŠ æ²¹åŽ†å²",
  "Ordens de serviÃ§o": "å·¥å•",
  "O.S. MecÃ¢nica diÃ¡ria": "æ¯æ—¥æœºæ¢°ç»´ä¿®å·¥å•",
  "O.S. Compra e serviÃ§os": "é‡‡è´­ä¸ŽæœåŠ¡å·¥å•",
  "Operacional â€” mecÃ¢nicos": "è¿è¥ç±» â€” ç»´ä¿®äººå‘˜",
  "Financeira / ADM â€” compras e serviÃ§os": "è´¢åŠ¡ / è¡Œæ”¿ç±» â€” é‡‡è´­ä¸ŽæœåŠ¡",
  "Nova ordem de serviÃ§o": "æ–°å¢žå·¥å•",
  "NÃºmero da O.S.": "å·¥å•ç¼–å·",
  Abertura: "å¼€å•æ—¥æœŸ",
  Requisitante: "ç”³è¯·äºº",
  Elaborador: "ç¼–åˆ¶äºº",
  "Defeito informado": "æ•…éšœæè¿°",
  "Local de manutenÃ§Ã£o": "ç»´ä¿®åœ°ç‚¹",
  "Tipo de manutenÃ§Ã£o": "ç»´ä¿®ç±»åž‹",
  "Tipo de serviÃ§o": "æœåŠ¡ç±»åž‹",
  Preventiva: "é¢„é˜²æ€§ç»´ä¿®",
  Corretiva: "çº æ­£æ€§ç»´ä¿®",
  "ReparaÃ§Ã£o de acidente": "äº‹æ•…ç»´ä¿®",
  "PeÃ§as e serviÃ§os": "é…ä»¶ä¸ŽæœåŠ¡",
  PeÃ§a: "é…ä»¶",
  ServiÃ§o: "æœåŠ¡",
  "ServiÃ§o terceirizado": "å¤–åŒ…æœåŠ¡",
  Borracharia: "è½®èƒŽç»´ä¿®",
  "Lava-jato": "æ´—è½¦",
  LubrificaÃ§Ã£o: "æ¶¦æ»‘",
  Pagamento: "ä»˜æ¬¾",
  "SEPCO1 â€” pagamento direto": "SEPCO1 â€” ç›´æŽ¥ä»˜æ¬¾",
  "Locador â€” reembolso": "å‡ºç§Ÿæ–¹ â€” æŠ¥é”€",
  "Concluir O.S.": "å®Œæˆå·¥å•",
  "Mapa de cotaÃ§Ã£o": "æŠ¥ä»·æ¯”è¾ƒè¡¨",
  "Novo mapa de cotaÃ§Ã£o": "æ–°å»ºæŠ¥ä»·æ¯”è¾ƒè¡¨",
  "Adicionar proposta": "æ·»åŠ æŠ¥ä»·",
  "CondiÃ§Ã£o de pagamento": "ä»˜æ¬¾æ¡ä»¶",
  "Prazo de entrega": "äº¤è´§æœŸé™",
  Validade: "æœ‰æ•ˆæœŸ",
  Escolhida: "å·²é€‰æ‹©",
  "Aprovar mapa de cotaÃ§Ã£o": "æ‰¹å‡†æŠ¥ä»·æ¯”è¾ƒè¡¨",
  "OcorrÃªncias de manutenÃ§Ã£o": "ç»´ä¿®äº‹ä»¶",
  "Dias reais": "å®žé™…å¤©æ•°",
  TolerÃ¢ncia: "å®½é™æœŸ",
  Descontados: "æ‰£é™¤å¤©æ•°",
  Desconto: "æ‰£æ¬¾",
  "Resumo da mediÃ§Ã£o": "è®¡é‡æ±‡æ€»",
  "LocaÃ§Ã£o apÃ³s descontos": "æ‰£æ¬¾åŽç§Ÿé‡‘",
  "Reembolso ao locador": "å‡ºç§Ÿæ–¹æŠ¥é”€",
  "Total a faturar pelo locador": "å‡ºç§Ÿæ–¹åº”å¼€ç¥¨æ€»é¢",
  "Custos pagos pela SEPCO1": "SEPCO1 æ”¯ä»˜çš„è´¹ç”¨",
  "Despesas da frota": "è½¦é˜Ÿè´¹ç”¨",
  LocaÃ§Ã£o: "ç§Ÿèµ",
  "Custos da obra": "å·¥ç¨‹æˆæœ¬",
  "ManutenÃ§Ã£o SEPCO1": "SEPCO1 ç»´ä¿®è´¹",
  "Despesa total": "æ€»è´¹ç”¨",
  PerÃ­odo: "æœŸé—´",
  Aplicar: "åº”ç”¨",
  Imprimir: "æ‰“å°",
  Baixar: "ä¸‹è½½",
  "Perfil do usuÃ¡rio": "ç”¨æˆ·è§’è‰²",
  "Nome completo": "å§“å",
  Perfil: "è§’è‰²",
  Gestor: "ä¸»ç®¡",
  Operador: "æ“ä½œå‘˜",
  "Administrador geral": "æ€»ç®¡ç†å‘˜",
  "Salvar usuÃ¡rio": "ä¿å­˜ç”¨æˆ·",
  "Gerar backup": "ç”Ÿæˆå¤‡ä»½",
  "SituaÃ§Ã£o da sincronizaÃ§Ã£o": "åŒæ­¥çŠ¶æ€",
  "Sincronizar agora": "ç«‹å³åŒæ­¥",
  "Backups por empresa": "æŒ‰å…¬å¸å¤‡ä»½",
  "Nenhum backup encontrado para esta empresa.": "è¯¥å…¬å¸å°šæ— å¤‡ä»½ã€‚",
  Fechar: "å…³é—­",
  Voltar: "è¿”å›ž",
  Selecionar: "é€‰æ‹©",
  Selecione: "è¯·é€‰æ‹©",
  Aprovar: "æ‰¹å‡†",
  Reabrir: "é‡æ–°æ‰“å¼€",
  Remover: "ç§»é™¤",
  "Adicionar item": "æ·»åŠ é¡¹ç›®",
  "Adicionar equipamento": "æ·»åŠ è®¾å¤‡",
  "Adicionar parcela": "æ·»åŠ åˆ†æœŸ",
  Parcelamento: "åˆ†æœŸä»˜æ¬¾",
  Frete: "è¿è´¹",
  IPI: "IPI ç¨Ž",
  ICMS: "ICMS ç¨Ž",
  "Total NFe": "å‘ç¥¨æ€»é¢",
  "Salvar e enviar para conferÃªncia": "ä¿å­˜å¹¶æäº¤å®¡æ ¸",
  "16 em manutenÃ§Ã£o": "16 å°ç»´ä¿®ä¸­",
  "3 vencem em atÃ© 30 dias": "3 ä»½åˆåŒå°†åœ¨30å¤©å†…åˆ°æœŸ",
  "6 aguardando aprovaÃ§Ã£o": "6 é¡¹ç­‰å¾…æ‰¹å‡†",
  "246 de 301 conferidas": "301 é¡¹ä¸­å·²æ ¸å¯¹ 246 é¡¹",
  "Acompanhe as pendÃªncias e a operaÃ§Ã£o da frota em tempo real.": "å®žæ—¶æŸ¥çœ‹è½¦é˜Ÿå¾…åŠžäº‹é¡¹å’Œè¿è¥æƒ…å†µã€‚",
  "SolicitaÃ§Ãµes, anexos, aditivos, mediÃ§Ãµes e saldo contratual.": "åˆåŒç”³è¯·ã€é™„ä»¶ã€è¡¥å……åè®®ã€è®¡é‡å’ŒåˆåŒä½™é¢ã€‚",
  "Cadastro, documentos, checklist e histÃ³rico de alocaÃ§Ã£o.": "è®¾å¤‡ç™»è®°ã€æ–‡ä»¶ã€æ£€æŸ¥è¡¨å’Œé…ç½®åŽ†å²ã€‚",
  "Ordens de serviÃ§o, peÃ§as, fornecedores e manutenÃ§Ã£o preventiva.": "å·¥å•ã€é…ä»¶ã€ä¾›åº”å•†å’Œé¢„é˜²æ€§ç»´ä¿®ã€‚",
  "ProduÃ§Ã£o diÃ¡ria por equipamento e operador, com importaÃ§Ã£o por planilha.": "æŒ‰è®¾å¤‡å’Œæ“ä½œå‘˜ç™»è®°æ¯æ—¥ä½œä¸šï¼Œå¹¶æ”¯æŒè¡¨æ ¼å¯¼å…¥ã€‚",
  "Consumo por frota ou placa integrado Ã  apropriaÃ§Ã£o.": "æŒ‰è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œç»Ÿè®¡æ¶ˆè€—ï¼Œå¹¶çº³å…¥è®¾å¤‡è®¡é‡ã€‚",
  "Entrada, conferÃªncia e apropriaÃ§Ã£o de notas fiscais de peÃ§as e serviÃ§os.": "é…ä»¶ä¸ŽæœåŠ¡å‘ç¥¨çš„å½•å…¥ã€å®¡æ ¸åŠè®¡é‡å½’é›†ã€‚",
  "ConsolidaÃ§Ã£o de partes, combustÃ­vel, manutenÃ§Ã£o e contrato.": "æ±‡æ€»æ¯æ—¥è®°å½•ã€ç‡ƒæ–™ã€ç»´ä¿®å’ŒåˆåŒæ•°æ®ã€‚",
  "Despesas operacionais e financeiras consolidadas, sem tratar locaÃ§Ã£o como receita.": "æ±‡æ€»è¿è¥å’Œè´¢åŠ¡è´¹ç”¨ï¼Œä¸å°†ç§Ÿèµè§†ä¸ºæ”¶å…¥ã€‚",
  "Obras, frentes, ordens de trabalho, propostas e mediÃ§Ãµes.": "å·¥ç¨‹ã€ä½œä¸šé¢ã€å·¥ä½œå•ã€æŠ¥ä»·å’Œè®¡é‡ã€‚",
  "Empresas administradas com contratos, mediÃ§Ãµes e operaÃ§Ã£o totalmente separados.": "å„ç®¡ç†å…¬å¸ä¹‹é—´çš„åˆåŒã€è®¡é‡å’Œè¿è¥æ•°æ®å®Œå…¨ç‹¬ç«‹ã€‚",
  "Acesso rÃ¡pido Ã s empresas, usuÃ¡rios, permissÃµes e cadastros do sistema.": "å¿«é€Ÿè®¿é—®å…¬å¸ã€ç”¨æˆ·ã€æƒé™å’Œç³»ç»ŸåŸºç¡€èµ„æ–™ã€‚",
  "Defina exatamente o que cada usuÃ¡rio pode visualizar, incluir, alterar ou excluir.": "ç²¾ç¡®è®¾ç½®æ¯ä½ç”¨æˆ·å¯æŸ¥çœ‹ã€æ–°å¢žã€ä¿®æ”¹æˆ–åˆ é™¤çš„å†…å®¹ã€‚",
  "Backups separados por empresa e lanÃ§amentos offline com sincronizaÃ§Ã£o automÃ¡tica.": "æŒ‰å…¬å¸åˆ†åˆ«å¤‡ä»½ï¼Œç¦»çº¿è®°å½•æ¢å¤è”ç½‘åŽè‡ªåŠ¨åŒæ­¥ã€‚",
  "Base administrativa e parÃ¢metros usados em todos os processos.": "æ‰€æœ‰æµç¨‹ä½¿ç”¨çš„ç®¡ç†åŸºç¡€èµ„æ–™å’Œå‚æ•°ã€‚",
  "Dados confirmados na base": "æ•°æ®å·²åœ¨æ•°æ®åº“ä¸­ç¡®è®¤",
  "Online â€¢ dados confirmados na base": "åœ¨çº¿ â€¢ æ•°æ®å·²åœ¨æ•°æ®åº“ä¸­ç¡®è®¤",
  "Offline": "ç¦»çº¿",
  "Regra multiempresa:": "å¤šå…¬å¸è§„åˆ™ï¼š",
  "as funcionalidades sÃ£o iguais para todas as empresas administradas. Os equipamentos e demais dados permanecem separados pela empresa selecionada.": "æ‰€æœ‰ç®¡ç†å…¬å¸çš„åŠŸèƒ½ç›¸åŒï¼›è®¾å¤‡åŠå…¶ä»–æ•°æ®æŒ‰å½“å‰æ‰€é€‰å…¬å¸åˆ†åˆ«ä¿å­˜ã€‚",
  "IdentificaÃ§Ã£o, contrato, documentos e controle do tacÃ³grafo": "è®¾å¤‡æ ‡è¯†ã€åˆåŒã€æ–‡ä»¶åŠè¡Œè½¦è®°å½•ä»ªç®¡ç†",
  "Formatos aceitos: PDF, JPG ou PNG, atÃ© 10 MB.": "æ”¯æŒ PDFã€JPG æˆ– PNGï¼Œæœ€å¤§ 10 MBã€‚",
  "Nenhum arquivo anexado": "å°šæœªä¸Šä¼ æ–‡ä»¶",
  Anexar: "ä¸Šä¼ ",
  Substituir: "æ›¿æ¢",
  "Leitura do documento:": "æ–‡ä»¶è¯»å–ï¼š",
  "os arquivos ficam guardados e disponÃ­veis para consulta. O preenchimento automÃ¡tico por OCR serÃ¡ ativado quando o serviÃ§o de leitura estiver configurado.": "æ–‡ä»¶å°†å®‰å…¨ä¿å­˜å¹¶å¯éšæ—¶æŸ¥çœ‹ï¼›é…ç½®è¯†åˆ«æœåŠ¡åŽå°†å¯ç”¨ OCR è‡ªåŠ¨å¡«å†™ã€‚",
  "Os itens sÃ£o carregados conforme o tipo do equipamento.": "æ£€æŸ¥é¡¹ç›®æ ¹æ®è®¾å¤‡ç±»åž‹åŠ è½½ã€‚",
  "Carregar itens do tipo": "åŠ è½½è¯¥è®¾å¤‡ç±»åž‹çš„é¡¹ç›®",
  "Salve o equipamento primeiro para liberar o envio dos documentos.": "è¯·å…ˆä¿å­˜è®¾å¤‡ï¼Œç„¶åŽæ‰èƒ½ä¸Šä¼ æ–‡ä»¶ã€‚",
  "Salve o equipamento primeiro para liberar o checklist.": "è¯·å…ˆä¿å­˜è®¾å¤‡ï¼Œç„¶åŽæ‰èƒ½å¡«å†™æ£€æŸ¥è¡¨ã€‚",
  "Descreva a irregularidade": "è¯·è¯´æ˜Žä¸åˆæ ¼æƒ…å†µ",
  Opcional: "é€‰å¡«",
  "Nenhum checklist registrado.": "å°šæ— æ£€æŸ¥è¡¨è®°å½•ã€‚",
  "Nenhum equipamento cadastrado nesta empresa.": "è¯¥å…¬å¸å°šæ— è®¾å¤‡è®°å½•ã€‚",
  "Tipo nÃ£o informado": "æœªå¡«å†™è®¾å¤‡ç±»åž‹",
  "ProprietÃ¡rio/Locador": "æ‰€æœ‰äºº/å‡ºç§Ÿæ–¹",
  "Categoria, unidade, aplicaÃ§Ã£o e histÃ³rico real das notas fiscais.": "äº§å“ç±»åˆ«ã€å•ä½ã€é€‚ç”¨èŒƒå›´åŠçœŸå®žå‘ç¥¨é‡‡è´­åŽ†å²ã€‚",
  "Produto / serviÃ§o cadastrado": "å·²ç™»è®°äº§å“ / æœåŠ¡",
  "ReferÃªncia do fabricante": "åˆ¶é€ å•†å‚è€ƒå·",
  "HistÃ³rico desta compra:": "æœ¬äº§å“é‡‡è´­åŽ†å²ï¼š",
  "HistÃ³rico": "åŽ†å²",
  "ComparaÃ§Ã£o somente da mesma aplicaÃ§Ã£o, especificaÃ§Ã£o e unidade.": "ä»…æ¯”è¾ƒç›¸åŒç”¨é€”ã€è§„æ ¼å’Œå•ä½çš„é‡‡è´­ã€‚",
  "Fornecedor do menor preÃ§o": "æœ€ä½Žä»·ä¾›åº”å•†",
  "Ãšltimo fornecedor": "æœ€è¿‘ä¾›åº”å•†",
  "Sem compras": "æ— é‡‡è´­è®°å½•",
  "Sem histÃ³rico": "æ— åŽ†å²è®°å½•",
  "Cadastre o primeiro produto acima.": "è¯·åœ¨ä¸Šæ–¹ç™»è®°ç¬¬ä¸€ä¸ªäº§å“ã€‚",
  "O histÃ³rico serÃ¡ formado automaticamente pelas prÃ³ximas notas fiscais vinculadas a este produto.": "æ­¤äº§å“çš„é‡‡è´­åŽ†å²å°†æ ¹æ®åŽç»­å…³è”å‘ç¥¨è‡ªåŠ¨ç”Ÿæˆã€‚",
  "Os registros pertencem somente Ã  empresa selecionada.": "è¿™äº›è®°å½•ä»…å±žäºŽå½“å‰æ‰€é€‰å…¬å¸ã€‚",
  "Selecione para consultar ou incluir": "é€‰æ‹©è¦æŸ¥çœ‹æˆ–æ–°å¢žçš„èµ„æ–™",
  "Nenhum registro cadastrado. Use o formulÃ¡rio acima para testar.": "å°šæ— è®°å½•ï¼Œè¯·ä½¿ç”¨ä¸Šæ–¹è¡¨å•æ–°å¢žã€‚",
  Cargos: "å²—ä½",
  "Categorias de produtos": "äº§å“ç±»åˆ«",
  "Centros de custo": "æˆæœ¬ä¸­å¿ƒ",
  "Locais de manutenÃ§Ã£o": "ç»´ä¿®åœ°ç‚¹",
  "Marcas de equipamentos": "è®¾å¤‡å“ç‰Œ",
  "Modelos de equipamentos": "è®¾å¤‡åž‹å·",
  "Tipos de equipamentos": "è®¾å¤‡ç±»åž‹",
  "Tipos de manutenÃ§Ã£o": "ç»´ä¿®ç±»åž‹",
  "Status de manutenÃ§Ã£o": "ç»´ä¿®çŠ¶æ€",
  "Tipos de contratos": "åˆåŒç±»åž‹",
  Treinamentos: "åŸ¹è®­",
  "Itens e modelos de checklist": "æ£€æŸ¥è¡¨é¡¹ç›®ä¸Žæ¨¡æ¿",
  "Obras/Projetos": "å·¥ç¨‹/é¡¹ç›®",
  "Frentes de trabalho": "ä½œä¸šé¢",
  Profissionais: "ä¸“ä¸šäººå‘˜",
  "Data de emissÃ£o": "å¼€ç¥¨æ—¥æœŸ",
  "Data de entrada": "å…¥è´¦æ—¥æœŸ",
  "NÂº pedido / requisiÃ§Ã£o": "é‡‡è´­å• / ç”³è¯·ç¼–å·",
  "Fornecedor (RazÃ£o Social)": "ä¾›åº”å•†ï¼ˆå…¬å¸æ³•å®šåç§°ï¼‰",
  Vencimento: "åˆ°æœŸæ—¥",
  "NÂº da O.S.": "å·¥å•ç¼–å·",
  "Chave de acesso NF-e": "ç”µå­å‘ç¥¨è®¿é—®å¯†é’¥",
  Retirada: "è‡ªæ",
  "Atualizar estoque": "æ›´æ–°åº“å­˜",
  "Itens da O.S.:": "å·¥å•é¡¹ç›®ï¼š",
  "ao escolher uma ordem de compra e serviÃ§os, os itens cadastrados nela sÃ£o carregados automaticamente.": "é€‰æ‹©é‡‡è´­ä¸ŽæœåŠ¡å·¥å•åŽï¼Œå…¶ä¸­ç™»è®°çš„é¡¹ç›®ä¼šè‡ªåŠ¨åŠ è½½ã€‚",
  "LanÃ§amento direto": "ç›´æŽ¥å½•å…¥",
  "Despesa geral da obra": "å·¥ç¨‹ä¸€èˆ¬è´¹ç”¨",
  NCM: "NCM å•†å“ç¼–ç ",
  CFOP: "CFOP ç¨ŽåŠ¡ä»£ç ",
  CST: "CST ç¨ŽåŠ¡ä»£ç ",
  "Desc.": "æŠ˜æ‰£",
  "Qtde.": "æ•°é‡",
  "PreÃ§o unit.": "å•ä»·",
  "Selecione uma O.S. ou adicione os itens manualmente.": "è¯·é€‰æ‹©å·¥å•æˆ–æ‰‹å·¥æ·»åŠ é¡¹ç›®ã€‚",
  "Empresa selecionada": "æ‰€é€‰å…¬å¸",
  "Origem: Central administrativa â†’ Empresas": "æ¥æºï¼šç®¡ç†ä¸­å¿ƒ â†’ å…¬å¸",
  "Escolha primeiro se o controle serÃ¡ operacional ou financeiro.": "è¯·å…ˆé€‰æ‹©è¿è¥ç±»æˆ–è´¢åŠ¡ç±»ç®¡ç†ã€‚",
  "Registro operacional aberto pelos mecÃ¢nicos.": "ç”±ç»´ä¿®äººå‘˜åˆ›å»ºçš„æ—¥å¸¸è¿è¥è®°å½•ã€‚",
  "Compra de peÃ§as, serviÃ§os e despesas vinculadas Ã  obra.": "é‡‡è´­ä¸Žå·¥ç¨‹ç›¸å…³çš„é…ä»¶ã€æœåŠ¡å’Œè´¹ç”¨ã€‚",
  "Ordens registradas": "å·²ç™»è®°å·¥å•",
  "Nenhuma ordem de serviÃ§o cadastrada nesta empresa.": "è¯¥å…¬å¸å°šæ— å·¥å•ã€‚",
  "Fluxo obrigatÃ³rio": "å¿…ç»æµç¨‹",
  "Regra financeira": "è´¢åŠ¡è§„åˆ™",
  "Resumo do mÃ³dulo": "æ¨¡å—æ±‡æ€»",
  "Central de relatÃ³rios": "æŠ¥è¡¨ä¸­å¿ƒ",
  "Regime de despesas": "è´¹ç”¨ç®¡ç†æ¨¡å¼",
  "MediÃ§Ã£o dos equipamentos locados": "ç§Ÿèµè®¾å¤‡è®¡é‡",
  "Abastecimento + borracharia + lava-jato": "ç‡ƒæ–™ + è½®èƒŽç»´ä¿® + æ´—è½¦",
  "Pagamento direto da empresa": "å…¬å¸ç›´æŽ¥ä»˜æ¬¾",
  "Sem duplicar reembolsos da mediÃ§Ã£o": "ä¸é‡å¤è®¡ç®—è®¡é‡ä¸­çš„æŠ¥é”€",
  Grupo: "åˆ†ç»„",
  ComposiÃ§Ã£o: "æž„æˆ",
  Tratamento: "å¤„ç†æ–¹å¼",
  "Despesa contratual": "åˆåŒè´¹ç”¨",
  "Despesa operacional": "è¿è¥è´¹ç”¨",
  "Despesa direta": "ç›´æŽ¥è´¹ç”¨",
  "ManutenÃ§Ã£o geral": "ç»´ä¿®æ€»é¢",
  "Indicador gerencial": "ç®¡ç†æŒ‡æ ‡",
  "Todos os centros de custo": "å…¨éƒ¨å·¥åœ°",
  "Todos os status": "å…¨éƒ¨çŠ¶æ€",
  "Buscar nÃºmero, fornecedor ou objeto...": "æœç´¢ç¼–å·ã€ä¾›åº”å•†æˆ–åˆåŒæ ‡çš„â€¦",
  "Buscar nÃºmero, locador ou objeto...": "æœç´¢ç¼–å·ã€å‡ºç§Ÿæ–¹æˆ–åˆåŒæ ‡çš„â€¦",
  "NF, fornecedor, centro de custo ou pedido": "å‘ç¥¨å·ã€ä¾›åº”å•†ã€æˆæœ¬ä¸­å¿ƒæˆ–é‡‡è´­å•",
  "ID, placa, marca ou modelo": "IDã€è½¦ç‰Œã€å“ç‰Œæˆ–åž‹å·",
  "Digite ou selecione": "è¾“å…¥æˆ–é€‰æ‹©",
  "Selecione ou informe": "é€‰æ‹©æˆ–å¡«å†™",
  "Detalhes ou observaÃ§Ã£o": "è¯¦æƒ…æˆ–å¤‡æ³¨",
  "Nome do usuÃ¡rio": "ç”¨æˆ·å§“å",
  "Obra / canteiro": "å·¥ç¨‹ / å·¥åœ°",
  "44 dÃ­gitos": "44 ä½æ•°å­—",
  Administrativo: "ç®¡ç†åŽå°",
  Contrato: "åˆåŒ",
  "Fornecedor / objeto": "ä¾›åº”å•† / æ ‡çš„",
  "Fornecedor / Objeto": "ä¾›åº”å•† / æ ‡çš„",
  Saldo: "ä½™é¢",
  "Contrato vence em 9 dias": "åˆåŒå°†åœ¨9å¤©åŽåˆ°æœŸ",
  "Preventiva prÃ³xima": "é¢„é˜²æ€§ç»´ä¿®ä¸´è¿‘",
  "TacÃ³grafo vence em 12 dias": "è¡Œè½¦è®°å½•ä»ªå°†åœ¨12å¤©åŽåˆ°æœŸ",
  "Parte diÃ¡ria pendente": "æ¯æ—¥è®°å½•å¾…å¤„ç†",
  "6 registros aguardam conferÃªncia": "6 æ¡è®°å½•ç­‰å¾…å®¡æ ¸",
  "DistribuiÃ§Ã£o atual dos 403 equipamentos": "403 å°è®¾å¤‡çš„å½“å‰åˆ†å¸ƒ",
  Trabalhando: "å·¥ä½œä¸­",
  DisponÃ­veis: "å¯ç”¨è®¾å¤‡",
  "Acesse os processos mais usados": "å¿«é€Ÿè¿›å…¥å¸¸ç”¨æµç¨‹",
  "Produtos e cadastros": "äº§å“ä¸ŽåŸºç¡€èµ„æ–™",
  "Cadastrar e selecionar empresas administradas.": "ç™»è®°å¹¶é€‰æ‹©æ‰€ç®¡ç†çš„å…¬å¸ã€‚",
  "Definir mÃ³dulos e aÃ§Ãµes permitidas por usuÃ¡rio.": "è®¾ç½®æ¯ä½ç”¨æˆ·å¯ä½¿ç”¨çš„æ¨¡å—å’Œæ“ä½œã€‚",
  "Produtos, categorias, centros de custo, fornecedores e parÃ¢metros.": "äº§å“ã€ç±»åˆ«ã€æˆæœ¬ä¸­å¿ƒã€ä¾›åº”å•†å’Œç³»ç»Ÿå‚æ•°ã€‚",
  "Criar cÃ³pias por empresa e acompanhar lanÃ§amentos offline.": "æŒ‰å…¬å¸åˆ›å»ºå¤‡ä»½å¹¶è·Ÿè¸ªç¦»çº¿è®°å½•ã€‚",
  Acessar: "è¿›å…¥",
  Obras: "å·¥ç¨‹",
  "Frentes de serviÃ§o": "ä½œä¸šé¢",
  "Contratos de obra, cliente, localizaÃ§Ã£o e vigÃªncia.": "å·¥ç¨‹åˆåŒã€å®¢æˆ·ã€åœ°ç‚¹å’Œæœ‰æ•ˆæœŸã€‚",
  "Frentes vinculadas Ã s obras.": "ä¸Žå·¥ç¨‹å…³è”çš„ä½œä¸šé¢ã€‚",
  "Centros de custo por obra.": "æŒ‰å·¥ç¨‹è®¾ç½®æˆæœ¬ä¸­å¿ƒã€‚",
  "Pessoa fÃ­sica ou jurÃ­dica e dados de pagamento.": "ä¸ªäººæˆ–ä¼ä¸šèµ„æ–™åŠä»˜æ¬¾ä¿¡æ¯ã€‚",
  "Condutores, operadores, admissÃµes, integraÃ§Ãµes e CNH.": "é©¾é©¶å‘˜ã€æ“ä½œå‘˜ã€å…¥èŒã€åŸ¹è®­å’Œé©¾é©¶è¯ã€‚",
  "PeÃ§as, pneus, filtros, lubrificantes e serviÃ§os.": "é…ä»¶ã€è½®èƒŽã€æ»¤èŠ¯ã€æ¶¦æ»‘æ²¹å’ŒæœåŠ¡ã€‚",
  "Categorias de produtos": "äº§å“ç±»åˆ«",
  "Centros de custos": "æˆæœ¬ä¸­å¿ƒ",
  Fornecedores: "ä¾›åº”å•†",
  "DistribuiÃ§Ã£o atual": "å½“å‰åˆ†å¸ƒ",
  "AÃ§Ãµes rÃ¡pidas": "å¿«æ·æ“ä½œ",
  "Abrir ordem de serviÃ§o": "æ–°å»ºå·¥å•",
  "Frota 408 â€¢ faltam 320 km": "è½¦é˜Ÿ 408 â€¢ è¿˜å·® 320 å…¬é‡Œ",
  "Frota 244 â€¢ placa SOU-0648": "è½¦é˜Ÿ 244 â€¢ è½¦ç‰Œ SOU-0648",
  Empresa: "å…¬å¸",
  CompetÃªncia: "è®¡é‡æœˆä»½",
  "MÃªs de referÃªncia": "å‚è€ƒæœˆä»½",
  "Tipo de perÃ­odo": "å‘¨æœŸç±»åž‹",
  "PerÃ­odo inicial": "å¼€å§‹æ—¥æœŸ",
  "PerÃ­odo final": "ç»“æŸæ—¥æœŸ",
  MovimentaÃ§Ã£o: "è®¡é‡ç±»åž‹",
  "ApropriaÃ§Ã£o normal": "æ­£å¸¸è®¡é‡",
  "ObservaÃ§Ãµes gerais da apropriaÃ§Ã£o": "è®¡é‡æ€»ä½“å¤‡æ³¨",
  "Digite aqui as observaÃ§Ãµes que devem aparecer no PDF e no Excel": "è¯·è¾“å…¥éœ€è¦æ˜¾ç¤ºåœ¨ PDF å’Œ Excel ä¸­çš„å¤‡æ³¨",
  "Ajuste manual da mediÃ§Ã£o": "æ‰‹åŠ¨è°ƒæ•´è®¡é‡",
  "Selecione o equipamento e a competÃªncia": "è¯·é€‰æ‹©è®¾å¤‡å’Œè®¡é‡æœˆä»½",
  "A apropriaÃ§Ã£o serÃ¡ formada pelas partes diÃ¡rias e pelas O.S. concluÃ­das no perÃ­odo.": "è®¡é‡å°†æ ¹æ®è¯¥æœŸé—´çš„æ¯æ—¥è®°å½•å’Œå·²å®Œæˆå·¥å•ç”Ÿæˆã€‚",
  "Gerar mediÃ§Ã£o": "ç”Ÿæˆè®¾å¤‡è®¡é‡",
  "Gerar relatÃ³rio": "ç”ŸæˆæŠ¥è¡¨",
  "RelatÃ³rios financeiros e operacionais formados pelos lanÃ§amentos reais do sistema.": "æ ¹æ®ç³»ç»ŸçœŸå®žè®°å½•ç”Ÿæˆè´¢åŠ¡å’Œè¿è¥æŠ¥è¡¨ã€‚",
  "Notas fiscais no perÃ­odo": "æœŸé—´å‘ç¥¨",
  "Notas pagas": "å·²ä»˜æ¬¾å‘ç¥¨",
  "Custo operacional": "è¿è¥æˆæœ¬",
  "Custo total da empresa": "å…¬å¸æ€»æˆæœ¬",
  "Selecione o relatÃ³rio": "è¯·é€‰æ‹©æŠ¥è¡¨",
  "Clique em uma opÃ§Ã£o e depois em Gerar relatÃ³rio.": "è¯·é€‰æ‹©ä¸€ä¸ªæŠ¥è¡¨ï¼Œç„¶åŽç‚¹å‡»ç”ŸæˆæŠ¥è¡¨ã€‚",
  "Produtivo X Improdutivo": "ç”Ÿäº§ä¸Žéžç”Ÿäº§å¯¹æ¯”",
  "Produtividade, disposiÃ§Ã£o, manutenÃ§Ã£o e ranking por equipamento": "æŒ‰è®¾å¤‡ç»Ÿè®¡ç”Ÿäº§çŽ‡ã€å¾…å‘½ã€ç»´ä¿®åŠæŽ’å",
  "Dashboard mensal de frota": "è½¦é˜Ÿæœˆåº¦çœ‹æ¿",
  "Frota, locadores, custos e manutenÃ§Ã£o no perÃ­odo": "æœŸé—´è½¦é˜Ÿã€å‡ºç§Ÿæ–¹ã€æˆæœ¬å’Œç»´ä¿®æƒ…å†µ",
  "Painel mensal de gestÃ£o": "æœˆåº¦ç®¡ç†çœ‹æ¿",
  "Resumo executivo bilÃ­ngue de custos e desempenho": "æˆæœ¬ä¸Žç»©æ•ˆåŒè¯­ç®¡ç†æ‘˜è¦",
  "Gastos por fornecedor e notas pagas": "ä¾›åº”å•†æ”¯å‡ºä¸Žå·²ä»˜å‘ç¥¨",
  "Notas fiscais pagas, parciais e pendentes": "å·²ä»˜ã€éƒ¨åˆ†æ”¯ä»˜åŠå¾…ä»˜å‘ç¥¨",
  "Controle de pneus": "è½®èƒŽç®¡ç†",
  "IdentificaÃ§Ã£o, DOT, condiÃ§Ã£o, estoque e descarte": "æ ‡è¯†ã€DOTã€çŠ¶æ€ã€åº“å­˜å’ŒæŠ¥åºŸ",
  "Controle de baterias": "è“„ç”µæ± ç®¡ç†",
  "Certificado, nota fiscal e aplicaÃ§Ã£o": "è¯ä¹¦ã€å‘ç¥¨å’Œä½¿ç”¨è®¾å¤‡",
  "Custo de veÃ­culos": "è½¦è¾†æˆæœ¬",
  "LocaÃ§Ã£o, combustÃ­vel, serviÃ§os e manutenÃ§Ã£o": "ç§Ÿèµã€ç‡ƒæ–™ã€æœåŠ¡å’Œç»´ä¿®",
  "Contrato x despesas": "åˆåŒä¸Žæ”¯å‡ºå¯¹æ¯”",
  "Valor contratual, despesas vinculadas e saldo": "åˆåŒé‡‘é¢ã€å…³è”æ”¯å‡ºå’Œä½™é¢",
  "Total por dia": "æ¯æ—¥æ±‡æ€»",
  "Quantidade de partes diÃ¡rias lanÃ§adas": "æ¯æ—¥è®°å½•æ•°é‡",
  "Enviar vÃ¡rios equipamentos de uma vez": "ä¸€æ¬¡å¯¼å…¥å¤šå°è®¾å¤‡",
  "Importar planilha padrÃ£o": "å¯¼å…¥æ ‡å‡†è¡¨æ ¼",
  "Baixar modelo padrÃ£o": "ä¸‹è½½æ ‡å‡†æ¨¡æ¿",
  "Baixar modelo": "ä¸‹è½½æ¨¡æ¿",
  "ImportaÃ§Ã£o de Parte DiÃ¡ria": "æ¯æ—¥è®°å½•è¡¨æ ¼å¯¼å…¥",
  "Selecionar a planilha preenchida": "é€‰æ‹©å·²å¡«å†™çš„è¡¨æ ¼",
  "Voltar ao lanÃ§amento manual": "è¿”å›žæ‰‹å·¥å½•å…¥",
  "Fila de Ordens de ServiÃ§o": "å·¥å•é˜Ÿåˆ—",
  "A tela inicia mostrando somente as O.S. que ainda precisam de aÃ§Ã£o.": "é¡µé¢é»˜è®¤ä»…æ˜¾ç¤ºä»éœ€å¤„ç†çš„å·¥å•ã€‚",
  "Buscar O.S., ID/frota ou placa": "æœç´¢å·¥å•ã€è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œ",
  "Somente pendÃªncias": "ä»…æ˜¾ç¤ºå¾…åŠž",
  "Todas as O.S.": "å…¨éƒ¨å·¥å•",
  "Em lanÃ§amento": "å½•å…¥ä¸­",
  "Aguardando assinatura da Ficha": "ç­‰å¾…è¡¨å•ç­¾å­—",
  "Aguardando aprovaÃ§Ã£o da Ficha": "ç­‰å¾…è¡¨å•å®¡æ‰¹",
  "Ficha aprovada": "è¡¨å•å·²æ‰¹å‡†",
  "Operacional em andamento": "è¿è¥å¤„ç†ä¸­",
  ConcluÃ­das: "å·²å®Œæˆ",
  Operacional: "è¿è¥ç±»",
  "Compras e serviÃ§os": "é‡‡è´­ä¸ŽæœåŠ¡",
  "Status da O.S.": "å·¥å•çŠ¶æ€",
  Fluxo: "æµç¨‹",
  "Nenhuma O.S. encontrada para este filtro.": "æ­¤ç­›é€‰æ¡ä»¶ä¸‹æœªæ‰¾åˆ°å·¥å•ã€‚",
  "OperaÃ§Ã£o, compras, serviÃ§os, documentos e apropriaÃ§Ã£o no mesmo fluxo.": "åœ¨åŒä¸€æµç¨‹ä¸­ç®¡ç†è¿è¥ã€é‡‡è´­ã€æœåŠ¡ã€æ–‡ä»¶å’Œè®¡é‡ã€‚",
  "SolicitaÃ§Ã£o e orÃ§amento": "ç”³è¯·ä¸ŽæŠ¥ä»·",
  "Ficha aprovada": "è¡¨å•å·²æ‰¹å‡†",
  "O.S. e execuÃ§Ã£o": "å·¥å•ä¸Žæ‰§è¡Œ",
  ObrigatÃ³ria: "å¿…éœ€",
  Registrar: "ç™»è®°",
  "Empresa ou locador": "å…¬å¸æˆ–å‡ºç§Ÿæ–¹",
  "ApÃ³s concluir": "å®ŒæˆåŽ",
  "Novo serviÃ§o": "æ–°å¢žæœåŠ¡",
  "Nenhum serviÃ§o rÃ¡pido lanÃ§ado.": "å°šæ— å¿«æ·æœåŠ¡è®°å½•ã€‚",
  "Consulta rÃ¡pida dos lanÃ§amentos que alimentam a apropriaÃ§Ã£o.": "å¿«é€ŸæŸ¥è¯¢çº³å…¥è®¾å¤‡è®¡é‡çš„è®°å½•ã€‚",
  "NÂº registro": "è®°å½•ç¼–å·",
  RequisiÃ§Ã£o: "ç”³è¯·å•",
  "NÂº ID": "ID ç¼–å·",
  AÃ§Ãµes: "æ“ä½œ",
  "Nenhum abastecimento registrado nesta empresa.": "è¯¥å…¬å¸å°šæ— åŠ æ²¹è®°å½•ã€‚",
  "HistÃ³rico de abastecimento": "åŠ æ²¹åŽ†å²",
  "LanÃ§ar nota fiscal": "å½•å…¥å‘ç¥¨",
  "Entrada de nota fiscal": "å½•å…¥è¿›é¡¹å‘ç¥¨",
  "Consulta de notas fiscais lanÃ§adas": "å·²å½•å…¥å‘ç¥¨æŸ¥è¯¢",
  "ApÃ³s cada lanÃ§amento, a FATURA Ã© gerada automaticamente para assinatura.": "æ¯æ¬¡å½•å…¥åŽï¼Œç³»ç»Ÿå°†è‡ªåŠ¨ç”Ÿæˆå‘ç¥¨ä»¥ä¾›ç­¾ç½²ã€‚",
  "Nenhuma fatura registrada.": "å°šæ— å‘ç¥¨è®°å½•ã€‚",
  "Nenhum lanÃ§amento encontrado neste perÃ­odo.": "è¯¥æœŸé—´æœªæ‰¾åˆ°è®°å½•ã€‚",
  "Nenhum contrato cadastrado nesta empresa.": "è¯¥å…¬å¸å°šæ— åˆåŒè®°å½•ã€‚",
  "Nenhum contrato real vence nos prÃ³ximos 30 dias.": "æœªæ¥ 30 å¤©å†…æ²¡æœ‰çœŸå®žåˆåŒåˆ°æœŸã€‚",
  Documento: "æ–‡ä»¶",
  "Contrato / aditivo": "åˆåŒ / è¡¥å……åè®®",
  "Locador / objeto": "å‡ºç§Ÿæ–¹ / æ ‡çš„",
  "VigÃªncia geral": "æ€»æœ‰æ•ˆæœŸ",
  "Contrato inicial": "åˆå§‹åˆåŒ",
  "Locador nÃ£o informado": "æœªå¡«å†™å‡ºç§Ÿæ–¹",
  "Abrir / Detalhes": "æ‰“å¼€ / è¯¦æƒ…",
  "HistÃ³rico de movimentaÃ§Ãµes": "å˜æ›´åŽ†å²",
  "AlteraÃ§Ãµes do contrato e dos equipamentos vinculados": "åˆåŒåŠå…³è”è®¾å¤‡çš„å˜æ›´è®°å½•",
  "Data e hora": "æ—¥æœŸå’Œæ—¶é—´",
  UsuÃ¡rio: "ç”¨æˆ·",
  "Nenhuma alteraÃ§Ã£o registrada ainda.": "å°šæ— å˜æ›´è®°å½•ã€‚",
  "Obra / projeto": "å·¥ç¨‹ / é¡¹ç›®",
  Cliente: "å®¢æˆ·",
  LocalizaÃ§Ã£o: "åœ°ç‚¹",
  "Nenhuma obra cadastrada nesta empresa.": "è¯¥å…¬å¸å°šæ— å·¥ç¨‹è®°å½•ã€‚",
  "UsuÃ¡rios e permissÃµes": "ç”¨æˆ·ä¸Žæƒé™",
  "Defina exatamente o que cada usuÃ¡rio pode visualizar, incluir, alterar ou excluir.": "ç²¾ç¡®è®¾ç½®æ¯ä½ç”¨æˆ·å¯æŸ¥çœ‹ã€æ–°å¢žã€ä¿®æ”¹æˆ–åˆ é™¤çš„å†…å®¹ã€‚",
  FunÃ§Ã£o: "è§’è‰²",
  "AprovaÃ§Ã£o de exclusÃµes": "åˆ é™¤å®¡æ‰¹",
  "HistÃ³rico permanente de solicitaÃ§Ãµes, motivos e decisÃµes do Administrador Master.": "æ°¸ä¹…ä¿å­˜åˆ é™¤ç”³è¯·ã€åŽŸå› åŠæ€»ç®¡ç†å‘˜çš„å†³å®šã€‚",
  Registro: "è®°å½•",
  Solicitante: "ç”³è¯·äºº",
  Motivo: "åŽŸå› ",
  DecisÃ£o: "å†³å®š",
  Rejeitar: "æ‹’ç»",
  "Aguardando Master": "ç­‰å¾…æ€»ç®¡ç†å‘˜",
  ConcluÃ­da: "å·²å®Œæˆ",
  "Nenhuma solicitaÃ§Ã£o de exclusÃ£o registrada.": "å°šæ— åˆ é™¤ç”³è¯·ã€‚",
  "Status de sincronizaÃ§Ã£o": "åŒæ­¥çŠ¶æ€",
  "Conectado Ã  base online": "å·²è¿žæŽ¥åœ¨çº¿æ•°æ®åº“",
  "Criar backup agora": "ç«‹å³åˆ›å»ºå¤‡ä»½",
  "CÃ³pias completas separadas e disponÃ­veis para download": "æŒ‰å…¬å¸ä¿å­˜å®Œæ•´å‰¯æœ¬ï¼Œå¯ä¾›ä¸‹è½½",
  "Esta empresa ainda nÃ£o possui backup.": "è¯¥å…¬å¸å°šæ— å¤‡ä»½ã€‚",
  "Sem internet, os lanÃ§amentos compatÃ­veis ficam protegidos neste aparelho. NÃ£o limpe os dados do navegador antes da confirmaÃ§Ã£o da sincronizaÃ§Ã£o.": "æ— ç½‘ç»œæ—¶ï¼Œå…¼å®¹è®°å½•ä¼šå®‰å…¨ä¿å­˜åœ¨æœ¬è®¾å¤‡ã€‚åŒæ­¥ç¡®è®¤å‰è¯·å‹¿æ¸…é™¤æµè§ˆå™¨æ•°æ®ã€‚",
  "Ordenar: ID": "æŽ’åºï¼šID",
  "Ordenar: CÃ³digo": "æŽ’åºï¼šä»£ç ",
  "Ordenar: Nome": "æŽ’åºï¼šåç§°",
  "Ordenar: DescriÃ§Ã£o": "æŽ’åºï¼šè¯´æ˜Ž",
  "Ordenar: Status": "æŽ’åºï¼šçŠ¶æ€",
  "Ordenar: Categoria": "æŽ’åºï¼šç±»åˆ«",
  "Ordenar: Unidade": "æŽ’åºï¼šå•ä½",
  "Ordenar: Tipo": "æŽ’åºï¼šç±»åž‹",
  "â†‘ Crescente": "â†‘ å‡åº",
  "â†“ Decrescente": "â†“ é™åº",
  "Todos": "å…¨éƒ¨",
  Ativos: "æœ‰æ•ˆ",
  Inativos: "åœç”¨",
  Inativo: "åœç”¨",
  "Filtrar status": "ç­›é€‰çŠ¶æ€",
  "Ordenar registros": "è®°å½•æŽ’åº",
  "Alternar ordem": "åˆ‡æ¢æŽ’åºæ–¹å‘",
};

Object.assign(zh, {
  "Empresa": "\u516c\u53f8",
  "Documento": "\u6587\u4ef6",
  "NÃºmero": "\u7f16\u53f7",
  "NÃºmero do contrato": "\u5408\u540c\u7f16\u53f7",
  "Locador": "\u51fa\u79df\u65b9",
  "Objeto": "\u6807\u7684",
  "Projeto": "\u5de5\u7a0b",
  "Status": "\u72b6\u6001",
  "SituaÃ§Ã£o": "\u72b6\u6001",
  "Valor total": "\u603b\u4ef7",
  "Valor mensal": "\u6708\u79df\u91d1",
  "Tipo de contrato": "\u5408\u540c\u7c7b\u578b",
  "LocaÃ§Ã£o de equipamento sem operador": "\u4e0d\u542b\u64cd\u4f5c\u5458\u7684\u8bbe\u5907\u79df\u8d41",
  "LocaÃ§Ã£o de equipamento com operador": "\u542b\u64cd\u4f5c\u5458\u7684\u8bbe\u5907\u79df\u8d41",
  "Selecione uma obra cadastrada": "\u9009\u62e9\u5df2\u767b\u8bb0\u7684\u5de5\u7a0b",
  "Selecione ID ou placa": "\u9009\u62e9 ID \u6216\u8f66\u724c",
  "Data de entrada": "\u5165\u573a\u65e5\u671f",
  "Data final": "\u7ed3\u675f\u65e5\u671f",
  "Valor equipamento": "\u8bbe\u5907\u4ef7\u683c",
  "Valor operador": "\u64cd\u4f5c\u5458\u8d39\u7528",
  "MobilizaÃ§Ã£o": "\u8c03\u8fd0\u8d39",
  "DesmobilizaÃ§Ã£o": "\u9000\u573a\u8d39",
  "Mensal": "\u6708\u79df",
  "Mobilizado": "\u5df2\u8fdb\u573a",
  "Adicionar equipamento": "\u6dfb\u52a0\u8bbe\u5907",
  "Equipamentos do contrato / aditivo": "\u5408\u540c / \u8865\u5145\u534f\u8bae\u8bbe\u5907",
  "Regra": "\u89c4\u5219",
  "Contrato": "\u5408\u540c",
  "Aditivo": "\u8865\u5145\u534f\u8bae",
  "Objeto do contrato": "\u5408\u540c\u6807\u7684",
  "Contrato inicial": "\u521d\u59cb\u5408\u540c",
  "Obra / projeto": "\u9879\u76ee / \u5de5\u7a0b",
  "Item": "\u9879\u76ee",
  "Quantidade": "\u6570\u91cf",
  "Equipamento": "\u8bbe\u5907",
  "Equipamentos": "\u8bbe\u5907",
  "Novo contrato": "\u65b0\u5efa\u5408\u540c",
  "Novo aditivo": "\u65b0\u5efa\u8865\u5145\u534f\u8bae",
  "Contratos": "\u5408\u540c",
  "Aditivos": "\u8865\u5145\u534f\u8bae",
  "VigÃªncias": "\u6709\u6548\u671f",
  "Financeiro": "\u8d22\u52a1",
  "Documentos": "\u6587\u4ef6",
  "HistÃ³rico": "\u5386\u53f2\u8bb0\u5f55",
  "Editar contrato": "\u7f16\u8f91\u5408\u540c",
  "Imprimir Anexo I": "\u6253\u5370\u9644\u4ef6 I",
  "Baixar Excel": "\u4e0b\u8f7d Excel",
  "Voltar aos contratos": "\u8fd4\u56de\u5408\u540c\u5217\u8868",
  "Sem placa": "\u65e0\u8f66\u724c",
  "Regra:": "\u89c4\u5219\uff1a",
  "Com operador": "\u542b\u64cd\u4f5c\u5458",
  "com mÃ£o de obra": "\u542b\u4eba\u5de5",
  "Contrato sem mÃ£o de obra": "\u4e0d\u542b\u4eba\u5de5\u7684\u8bbe\u5907\u79df\u8d41",
  "LocaÃ§Ã£o com mÃ£o de obra": "\u542b\u4eba\u5de5\u7684\u8bbe\u5907\u79df\u8d41",
  "Locador / fornecedor": "\u51fa\u79df\u65b9 / \u4f9b\u5e94\u5546",
  "Locadora / fornecedora": "\u51fa\u79df\u65b9 / \u4f9b\u5e94\u5546",
  "Equipamentos do contrato": "\u5408\u540c\u8bbe\u5907",
  "Fechar inclusÃ£o": "\u5173\u95ed\u6dfb\u52a0",
  "Remover": "\u5220\u9664",
  "EdiÃ§Ã£o liberada a qualquer momento, com histÃ³rico de todas as movimentaÃ§Ãµes.": "\u53ef\u968f\u65f6\u7f16\u8f91\uff0c\u5e76\u4fdd\u7559\u6240\u6709\u53d8\u66f4\u8bb0\u5f55\u3002",
  "Regra: um contrato ou aditivo pode possuir vÃ¡rios equipamentos. Cada equipamento terÃ¡ sua prÃ³pria data de entrada, data final e valores para alimentar o Anexo I.": "\u89c4\u5219\uff1a\u5408\u540c\u6216\u8865\u5145\u534f\u8bae\u53ef\u5305\u542b\u591a\u53f0\u8bbe\u5907\u3002\u6bcf\u53f0\u8bbe\u5907\u6709\u72ec\u7acb\u7684\u5165\u573a\u65e5\u671f\u3001\u7ed3\u675f\u65e5\u671f\u548c\u4ef7\u683c\uff0c\u7528\u4e8e\u751f\u6210\u9644\u4ef6 I\u3002",
});
Object.assign(zh, {
  "Contratos ativos": "æœ‰æ•ˆåˆåŒ",
  "PrÃ³ximos do vencimento": "å³å°†åˆ°æœŸ",
  "Contratos vencidos": "å·²åˆ°æœŸåˆåŒ",
  "Valor contratado": "åˆåŒé‡‘é¢",
  "Valor realizado": "å·²æ‰§è¡Œé‡‘é¢",
  "Saldo contratual": "åˆåŒä½™é¢",
  "VigÃªncias atuais": "å½“å‰æœ‰æ•ˆæœŸ",
  "AtÃ© 30 dias": "30å¤©å†…",
  "Revisar situaÃ§Ã£o": "è¯·æ£€æŸ¥çŠ¶æ€",
  "Contratos": "åˆåŒ",
  "Aditivos": "è¡¥å……åè®®",
  "VigÃªncias": "æœ‰æ•ˆæœŸ",
  "Financeiro": "è´¢åŠ¡",
  "Documentos": "æ–‡ä»¶",
  "HistÃ³rico": "åŽ†å²è®°å½•",
  "Buscar nÃºmero, locador ou objeto...": "æœç´¢åˆåŒç¼–å·ã€å‡ºç§Ÿæ–¹æˆ–æ ‡çš„...",
  "Novo contrato": "æ–°å»ºåˆåŒ",
  "Novo aditivo": "æ–°å»ºè¡¥å……åè®®",
  "Contrato inicial": "ä¸»åˆåŒ",
  "Aditivo": "è¡¥å……åè®®",
  "Locador / objeto": "å‡ºç§Ÿæ–¹ / æ ‡çš„",
  "Obra": "é¡¹ç›®",
  "Equipamentos": "è®¾å¤‡",
  "VigÃªncia geral": "æ€»ä½“æœ‰æ•ˆæœŸ",
  "Saldo": "ä½™é¢",
  "Status": "çŠ¶æ€",
  "AÃ§Ãµes": "æ“ä½œ",
  "Abrir / Detalhes": "æ‰“å¼€ / è¯¦æƒ…",
  "Imprimir Anexo I": "æ‰“å°é™„ä»¶ä¸€",
  "Baixar Excel": "ä¸‹è½½ Excel",
  "Editar contrato": "ç¼–è¾‘åˆåŒ",
  "NÂº do contrato": "åˆåŒç¼–å·",
  "NÂº do aditivo": "è¡¥å……åè®®ç¼–å·",
  "Contrato principal": "ä¸»åˆåŒ",
  "Modalidade": "åˆåŒç±»åž‹",
  "Locadora / fornecedora": "å‡ºç§Ÿæ–¹ / ä¾›åº”å•†",
  "LocaÃ§Ã£o sem mÃ£o de obra": "æ— äººå·¥ç§Ÿèµ",
  "LocaÃ§Ã£o com mÃ£o de obra": "å«äººå·¥ç§Ÿèµ",
  "Obra / projeto": "é¡¹ç›® / å·¥ç¨‹",
  "Objeto": "åˆåŒæ ‡çš„",
  "InÃ­cio da vigÃªncia": "ç”Ÿæ•ˆæ—¥æœŸ",
  "Fim da vigÃªncia": "åˆ°æœŸæ—¥æœŸ",
  "Equipamento cadastrado na Frota": "è½¦é˜Ÿä¸­å·²ç™»è®°çš„è®¾å¤‡",
  "Valor mensal do equipamento": "è®¾å¤‡æœˆç§Ÿé‡‘é¢",
  "Valor mensal do operador": "æ“ä½œå‘˜æœˆè´¹",
  "MobilizaÃ§Ã£o (uma vez)": "è¿›åœºè´¹ï¼ˆä¸€æ¬¡æ€§ï¼‰",
  "DesmobilizaÃ§Ã£o (uma vez)": "é€€åœºè´¹ï¼ˆä¸€æ¬¡æ€§ï¼‰",
  "CÃ³digo": "ç¼–å·",
  "Data / Hora": "æ—¥æœŸ / æ—¶é—´",
  "ID / Placa": "è½¦é˜Ÿç¼–å· / è½¦ç‰Œ",
  "Origem": "æ¥æº",
  "Litros": "å‡æ•°",
  "Valor": "é‡‘é¢",
  "Req. / Cupom": "ç”³è¯·å• / å°ç¥¨",
  "SituaÃ§Ã£o": "çŠ¶æ€",
  "Comprovante": "å‡­è¯",
  "Novo abastecimento": "æ–°å»ºåŠ æ²¹è®°å½•",
  "CÃ³digo automÃ¡tico": "è‡ªåŠ¨ç¼–å·",
  "RequisiÃ§Ã£o / Cupom": "ç”³è¯·å• / åŠ æ²¹å°ç¥¨",
  "Local de manutenÃ§Ã£o": "ç»´ä¿®åœ°ç‚¹",
  "Data": "æ—¥æœŸ",
  "Hora": "æ—¶é—´",
  "Canteiro": "å·¥åœ°",
  "Posto / Fornecedor": "åŠ æ²¹ç«™ / ä¾›åº”å•†",
  "Nota fiscal existente (opcional)": "å·²æœ‰å‘ç¥¨ï¼ˆå¯é€‰ï¼‰",
  "Sem vÃ­nculo": "ä¸å…³è”",
  "CombustÃ­vel": "ç‡ƒæ–™",
  "Valor por litro": "æ¯å‡å•ä»·",
  "Valor total:": "æ€»é‡‘é¢ï¼š",
  "Anexar comprovante": "é™„åŠ å‡­è¯",
  "Salvar abastecimento": "ä¿å­˜åŠ æ²¹è®°å½•",
  "HistÃ³rico de abastecimentos": "åŠ æ²¹è®°å½•åŽ†å²",
  "EvoluÃ§Ã£o mensal Â· compras": "æœˆåº¦é‡‡è´­è¶‹åŠ¿",
  "Total Comboio (saldo atual)": "æ²¹ç½è½¦æ€»é‡ï¼ˆå½“å‰ä½™é¢ï¼‰",
  "Saldo em alerta": "ä½Žæ²¹é‡è­¦æŠ¥",
  "Detalhamento dos comboios": "æ²¹ç½è½¦è¯¦æƒ…",
  "Comboios": "æ²¹ç½è½¦",
  "Saldo calculado por movimentaÃ§Ã£o": "æŒ‰åº“å­˜å˜åŠ¨è®¡ç®—ä½™é¢",
  "Configurar": "è®¾ç½®",
  "Configurar capacidade": "è®¾ç½®å®¹é‡",
  "Capacidade": "å®¹é‡",
  "Saldo atual": "å½“å‰ä½™é¢",
  "Saldo percentual": "ä½™é¢ç™¾åˆ†æ¯”",
  "CrÃ­tico": "å±æ€¥",
  "AtenÃ§Ã£o": "æ³¨æ„",
  "Normal": "æ­£å¸¸",
  "MovimentaÃ§Ã£o": "åº“å­˜å˜åŠ¨",
  "DistribuiÃ§Ã£o": "å‘æ”¾",
  "Entrada de estoque": "åº“å­˜å…¥åº“",
  "Equipamento destino": "ç›®æ ‡è®¾å¤‡",
  "Nota de crÃ©dito disponÃ­vel": "å¯ç”¨è´·é¡¹é€šçŸ¥å•",
  "Valor original": "åŽŸå§‹é‡‘é¢",
  "Valor jÃ¡ utilizado": "å·²ä½¿ç”¨é‡‘é¢",
  "Saldo disponÃ­vel": "å¯ç”¨ä½™é¢",
  "Ver detalhes": "æŸ¥çœ‹è¯¦æƒ…",
  "Deseja utilizar a Nota de CrÃ©dito neste abastecimento?": "æ˜¯å¦åœ¨æœ¬æ¬¡åŠ æ²¹ä¸­ä½¿ç”¨è´·é¡¹é€šçŸ¥å•ï¼Ÿ",
  "Sim": "æ˜¯",
  "NÃ£o": "å¦",
  "PrÃ©via do prÃ³ximo nÃºmero; o cÃ³digo confirmado aparece no histÃ³rico.": "ä¸‹ä¸€ä¸ªç¼–å·é¢„è§ˆï¼›ç¡®è®¤åŽçš„ç¼–å·ä¼šæ˜¾ç¤ºåœ¨åŽ†å²è®°å½•ä¸­ã€‚",
  "HorÃ­metro inicial": "åˆå§‹å°æ—¶è¡¨è¯»æ•°",
  "HorÃ­metro final": "ç»“æŸå°æ—¶è¡¨è¯»æ•°",
  "Total horÃ­metro": "å°æ—¶è¡¨æ€»è®¡",
  "KM inicial": "èµ·å§‹é‡Œç¨‹",
  "KM final": "ç»“æŸé‡Œç¨‹",
  "Total KM": "æ€»å…¬é‡Œæ•°",
  "Total diÃ¡rio": "æ¯æ—¥æ€»è®¡",
  "Informe o ID ou a placa; o outro campo serÃ¡ preenchido automaticamente.": "è¾“å…¥è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œï¼›å¦ä¸€ä¸ªå­—æ®µå°†è‡ªåŠ¨å¡«å†™ã€‚",
  "Digite o ID ou a placa": "è¾“å…¥è½¦é˜Ÿç¼–å·æˆ–è½¦ç‰Œ",
  "GestÃ£o de contratos, vigÃªncia, aditivos, valores e documentos.": "åˆåŒç®¡ç†ã€æœ‰æ•ˆæœŸã€è¡¥å……åè®®ã€é‡‘é¢å’Œæ–‡ä»¶ã€‚",
  "Volume total (LT)": "ç‡ƒæ²¹æ€»é‡ï¼ˆå‡ï¼‰",
  "Valor total (R$)": "æ€»é‡‘é¢ï¼ˆé›·äºšå°”ï¼‰",
  "Total Comboio": "æ²¹ç½è½¦æ€»é‡",
  "Gastos por canteiro": "æŒ‰å·¥åœ°ç»Ÿè®¡æ”¯å‡º",
  "Equipamentos com maior gasto": "æ”¯å‡ºæœ€é«˜çš„è®¾å¤‡",
  "Equipamentos com maior consumo": "æ²¹è€—æœ€é«˜çš„è®¾å¤‡",
  "EvoluÃ§Ã£o mensal de valores e litros": "é‡‘é¢å’Œå‡æ•°æœˆåº¦è¶‹åŠ¿",
  "Registros importados": "å·²å¯¼å…¥è®°å½•",
  "Registros rejeitados": "å·²æ‹’ç»è®°å½•",
  "PossÃ­veis duplicidades": "å¯èƒ½é‡å¤è®°å½•",
  "Nenhum comboio configurado.": "å°šæœªé…ç½®æ²¹ç½è½¦ã€‚",
  "Nenhum comboio abaixo de 40%.": "æ²¡æœ‰ä½ŽäºŽ40%çš„æ²¹ç½è½¦ã€‚",
  "Confirmado": "å·²ç¡®è®¤",
  "Sem dados no perÃ­odo.": "æ‰€é€‰æœŸé—´æ— æ•°æ®ã€‚",
  "Baixar": "ä¸‹è½½",
  "Editar": "ç¼–è¾‘",
  "Salvar": "ä¿å­˜",
  "Cancelar": "å–æ¶ˆ",
  "Pesquisar": "æœç´¢",
  "Consultar": "æŸ¥è¯¢",
  "Selecione": "è¯·é€‰æ‹©",
  "Painel de abastecimento": "åŠ æ²¹ç®¡ç†é¢æ¿",
  "Compras, estoque individual dos comboios e histÃ³rico rastreÃ¡vel.": "é‡‡è´­ã€æ²¹ç½è½¦ç‹¬ç«‹åº“å­˜å’Œå¯è¿½æº¯åŽ†å²ã€‚",
  "PerÃ­odo inicial": "å¼€å§‹æ—¥æœŸ",
  "PerÃ­odo final": "ç»“æŸæ—¥æœŸ",
  "Fornecedor": "ä¾›åº”å•†",
  "Comboio": "æ²¹ç½è½¦",
  "Equipamento": "è®¾å¤‡",
  "VOLUME TOTAL (LT)": "ç‡ƒæ²¹æ€»é‡ï¼ˆå‡ï¼‰",
  "VALOR TOTAL (R$)": "æ€»é‡‘é¢ï¼ˆé›·äºšå°”ï¼‰",
  "TOTAL COMBOIO (SALDO ATUAL)": "æ²¹ç½è½¦æ€»é‡ï¼ˆå½“å‰ä½™é¢ï¼‰",
  "SALDO EM ALERTA": "ä½Žæ²¹é‡è­¦æŠ¥",
  "Entradas de combustÃ­vel no perÃ­odo": "æ‰€é€‰æœŸé—´çš„ç‡ƒæ²¹å…¥åº“é‡",
  "Compras sem somar distribuiÃ§Ãµes novamente": "é‡‡è´­é‡‘é¢ä¸é‡å¤è®¡ç®—å‘æ”¾",
  "Clique para detalhar os comboios": "ç‚¹å‡»æŸ¥çœ‹æ²¹ç½è½¦è¯¦æƒ…",
  "Comboios abaixo de 40% da capacidade": "ä½ŽäºŽå®¹é‡40%çš„æ²¹ç½è½¦",
  "Configurar comboio": "è®¾ç½®æ²¹ç½è½¦",
  "A identificaÃ§Ã£o Ã© criada pelo sistema e preservada no cadastro.": "ç¼–å·ç”±ç³»ç»Ÿç”Ÿæˆå¹¶ä¿å­˜åœ¨æ¡£æ¡ˆä¸­ã€‚",
  "Salvar comboio": "ä¿å­˜æ²¹ç½è½¦",
  "Importar abastecimentos": "å¯¼å…¥åŠ æ²¹è®°å½•",
  "Todas as linhas sÃ£o validadas antes da gravaÃ§Ã£o; nÃºmeros externos de comboio ficam apenas para rastreabilidade.": "ä¿å­˜å‰éªŒè¯æ‰€æœ‰è¡Œï¼›å¤–éƒ¨æ²¹ç½è½¦ç¼–å·ä»…ç”¨äºŽè¿½æº¯ã€‚",
  "Escolher XLSX/CSV": "é€‰æ‹© XLSX/CSV",
  "Importados:": "å·²å¯¼å…¥ï¼š",
  "Rejeitados:": "å·²æ‹’ç»ï¼š",
  "PossÃ­veis duplicidades:": "å¯èƒ½é‡å¤ï¼š",
  "CrÃ©ditos disponÃ­veis": "å¯ç”¨è´·é¡¹é€šçŸ¥å•",
  "Utilizado:": "å·²ä½¿ç”¨ï¼š",
  "Saldo disponÃ­vel:": "å¯ç”¨ä½™é¢ï¼š",
  "HorÃ­metro": "å°æ—¶è¡¨",
  "KM": "å…¬é‡Œæ•°"
});;

// TraduÃ§Ãµes explÃ­citas do formulÃ¡rio e das abas de Contratos. Os escapes
// Unicode mantÃªm os caracteres chineses intactos em qualquer codificaÃ§Ã£o do editor.
Object.assign(zh, {
  "NÃºmero do contrato": "\u5408\u540c\u7f16\u53f7",
  "NÃºmero do aditivo": "\u8865\u5145\u534f\u8bae\u7f16\u53f7",
  "Locador / fornecedor": "\u51fa\u79df\u65b9 / \u4f9b\u5e94\u5546",
  "Locadora / fornecedora": "\u51fa\u79df\u65b9 / \u4f9b\u5e94\u5546",
  "Tipo de contrato": "\u5408\u540c\u7c7b\u578b",
  "Objeto do contrato": "\u5408\u540c\u6807\u7684",
  "Obra / projeto": "\u9879\u76ee / \u5de5\u7a0b",
  "Selecione uma obra cadastrada": "\u9009\u62e9\u5df2\u767b\u8bb0\u7684\u5de5\u7a0b",
  "Equipamentos do contrato / aditivo": "\u5408\u540c / \u8865\u5145\u534f\u8bae\u8bbe\u5907",
  "Equipamentos do contrato": "\u5408\u540c\u8bbe\u5907",
  "Adicionar equipamento": "\u6dfb\u52a0\u8bbe\u5907",
  "Fechar inclusÃ£o": "\u5173\u95ed\u6dfb\u52a0",
  "Remover": "\u5220\u9664",
  "Item": "\u9879\u76ee",
  "Equipamento": "\u8bbe\u5907",
  "Selecione ID ou placa": "\u9009\u62e9 ID \u6216\u8f66\u724c",
  "Selecione": "\u8bf7\u9009\u62e9",
  "Data de entrada": "\u5165\u573a\u65e5\u671f",
  "Data final": "\u7ed3\u675f\u65e5\u671f",
  "Contrato tipo": "\u5408\u540c\u7c7b\u578b",
  "Quantidade": "\u6570\u91cf",
  "Valor equipamento": "\u8bbe\u5907\u4ef7\u683c",
  "Valor mensal do equipamento": "\u8bbe\u5907\u6708\u79df\u91d1",
  "Valor operador": "\u64cd\u4f5c\u5458\u8d39\u7528",
  "Valor mensal do operador": "\u64cd\u4f5c\u5458\u6708\u8d39",
  "MobilizaÃ§Ã£o": "\u8c03\u8fd0\u8d39",
  "DesmobilizaÃ§Ã£o": "\u9000\u573a\u8d39",
  "Mensal": "\u6708\u79df",
  "Mobilizado": "\u5df2\u8fdb\u573a",
  "Desmobilizado": "\u5df2\u9000\u573a",
  "Regra:": "\u89c4\u5219\uff1a",
  "Com operador": "\u542b\u64cd\u4f5c\u5458",
  "com mÃ£o de obra": "\u542b\u4eba\u5de5",
  "Contrato inicial": "\u521d\u59cb\u5408\u540c",
  "Novo contrato": "\u65b0\u5efa\u5408\u540c",
  "Novo aditivo": "\u65b0\u5efa\u8865\u5145\u534f\u8bae",
  "Contrato": "\u5408\u540c",
  "Aditivo": "\u8865\u5145\u534f\u8bae",
  "Contratos": "\u5408\u540c",
  "Aditivos": "\u8865\u5145\u534f\u8bae",
  "VigÃªncias": "\u6709\u6548\u671f",
  "Financeiro": "\u8d22\u52a1",
  "Documentos": "\u6587\u4ef6",
  "HistÃ³rico": "\u5386\u53f2\u8bb0\u5f55",
  "Contrato sem mÃ£o de obra": "\u4e0d\u542b\u4eba\u5de5\u7684\u8bbe\u5907\u79df\u8d41",
  "LocaÃ§Ã£o de equipamento sem operador": "\u4e0d\u542b\u64cd\u4f5c\u5458\u7684\u8bbe\u5907\u79df\u8d41",
  "LocaÃ§Ã£o com mÃ£o de obra": "\u542b\u4eba\u5de5\u7684\u8bbe\u5907\u79df\u8d41",
  "LocaÃ§Ã£o de equipamento com operador": "\u542b\u64cd\u4f5c\u5458\u7684\u8bbe\u5907\u79df\u8d41",
  "Editar contrato": "\u7f16\u8f91\u5408\u540c",
  "Imprimir Anexo I": "\u6253\u5370\u9644\u4ef6 I",
  "Baixar Excel": "\u4e0b\u8f7d Excel",
  "Voltar aos contratos": "\u8fd4\u56de\u5408\u540c\u5217\u8868",
  "EdiÃ§Ã£o liberada a qualquer momento, com histÃ³rico de todas as movimentaÃ§Ãµes.": "\u53ef\u968f\u65f6\u7f16\u8f91\uff0c\u5e76\u4fdd\u7559\u6240\u6709\u53d8\u66f4\u8bb0\u5f55\u3002",
  "Regra: um contrato ou aditivo pode possuir vÃ¡rios equipamentos. Cada equipamento terÃ¡ sua prÃ³pria data de entrada, data final e valores para alimentar o Anexo I.": "\u89c4\u5219\uff1a\u5408\u540c\u6216\u8865\u5145\u534f\u8bae\u53ef\u5305\u542b\u591a\u53f0\u8bbe\u5907\u3002\u6bcf\u53f0\u8bbe\u5907\u6709\u72ec\u7acb\u7684\u5165\u573a\u65e5\u671f\u3001\u7ed3\u675f\u65e5\u671f\u548c\u4ef7\u683c\uff0c\u7528\u4e8e\u751f\u6210\u9644\u4ef6 I\u3002",
});

const originalText = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Record<string, string>>();

function dynamicChinese(value: string) {
  return value
    .replace(/Contrato vence em (\d+) dias/gi, "åˆåŒå°†åœ¨ $1 å¤©åŽåˆ°æœŸ")
    .replace(/TacÃ³grafo vence em (\d+) dias/gi, "è¡Œè½¦è®°å½•ä»ªå°†åœ¨ $1 å¤©åŽåˆ°æœŸ")
    .replace(/(\d+)\s+registro\(s\)/gi, "$1 æ¡è®°å½•")
    .replace(/(\d+)\s+resultado\(s\)/gi, "$1 ä¸ªç»“æžœ")
    .replace(/(\d+)\s+equipamento\(s\) disponÃ­vel\(is\)/gi, "$1 å°è®¾å¤‡å¯ç”¨")
    .replace(/(\d+)\s+produto\(s\) e serviÃ§o\(s\)/gi, "$1 é¡¹äº§å“å’ŒæœåŠ¡")
    .replace(/(\d+)\s+lanÃ§amento\(s\) salvo\(s\) neste aparelho e ainda nÃ£o confirmado\(s\) na base/gi, "$1 æ¡è®°å½•ä¿å­˜åœ¨æœ¬è®¾å¤‡ï¼Œå°šæœªå†™å…¥æ•°æ®åº“")
    .replace(/(\d+)\s+lanÃ§amento\(s\) aguardando sincronizaÃ§Ã£o/gi, "$1 æ¡è®°å½•ç­‰å¾…åŒæ­¥")
    .replace(/Offline\s*â€¢\s*(\d+)\s+lanÃ§amento\(s\) salvo\(s\) neste aparelho/gi, "ç¦»çº¿ â€¢ $1 æ¡è®°å½•å·²ä¿å­˜åœ¨æœ¬è®¾å¤‡")
    .replace(/(\d+)\s+resultado\(s\)/gi, "$1 ä¸ªç»“æžœ")
    .replace(/(\d+)\s+item\(ns\)/gi, "$1 ä¸ªé¡¹ç›®")
    .replace(/(\d+)\s+checklist\(s\) registrado\(s\)/gi, "$1 ä»½æ£€æŸ¥è¡¨å·²ç™»è®°")
    .replace(/(\d+)\s+dias restantes/gi, "$1 å¤©åŽåˆ°æœŸ")
    .replace(/(\d+)\s+dia\(s\)/gi, "$1 å¤©")
    .replace(/(\d+)\s+dias?/gi, "$1 å¤©")
    .replace(/(\d+)\s+alertas?/gi, "$1 æ¡æé†’")
    .replace(/(\d+)\s+registros aguardam conferÃªncia/gi, "$1 æ¡è®°å½•ç­‰å¾…å®¡æ ¸")
    .replace(/faltam\s+(\d+)\s+km/gi, "è¿˜å·® $1 å…¬é‡Œ")
    .replace(/\bFrota\b/gi, "è½¦é˜Ÿ")
    .replace(/\bplaca\b/gi, "è½¦ç‰Œ")
    .replace(/\bjan\b/gi, "1æœˆ")
    .replace(/\bfev\b/gi, "2æœˆ")
    .replace(/\bmar\b/gi, "3æœˆ")
    .replace(/\babr\b/gi, "4æœˆ")
    .replace(/\bmai\b/gi, "5æœˆ")
    .replace(/\bjun\b/gi, "6æœˆ")
    .replace(/\bjul\b/gi, "7æœˆ")
    .replace(/\bago\b/gi, "8æœˆ")
    .replace(/\bset\b/gi, "9æœˆ")
    .replace(/\bout\b/gi, "10æœˆ")
    .replace(/\bnov\b/gi, "11æœˆ")
    .replace(/\bdez\b/gi, "12æœˆ")
    .replace(/SERVI[Ã‡C]O DE DIAGN[Ã“O]STICO ELETR[Ã”O]NICO/gi, "ç”µå­è¯Šæ–­æœåŠ¡")
    .replace(/SERVI[Ã‡C]O DE REPARO EL[Ã‰E]TRICO/gi, "ç”µæ°”ç»´ä¿®æœåŠ¡")
    .replace(/ARRUELA DE USO GERAL/gi, "é€šç”¨åž«åœˆ")
    .replace(/TROCA DE [Ã“O]LEO E FILTROS/gi, "æ›´æ¢æœºæ²¹åŠæ»¤èŠ¯")
    .replace(/TROCA DE [Ã“O]LEO/gi, "æ›´æ¢æœºæ²¹")
    .replace(/FILTRO DE [Ã“O]LEO/gi, "æœºæ²¹æ»¤æ¸…å™¨")
    .replace(/FILTRO DE AR/gi, "ç©ºæ°”æ»¤æ¸…å™¨")
    .replace(/FILTRO DE COMBUST[ÃI]VEL/gi, "ç‡ƒæ²¹æ»¤æ¸…å™¨")
    .replace(/FILTRO HIDR[ÃA]ULICO/gi, "æ¶²åŽ‹æ»¤æ¸…å™¨")
    .replace(/FILTRO SEPARADOR/gi, "æ²¹æ°´åˆ†ç¦»æ»¤èŠ¯")
    .replace(/PASTILHA DE FREIO/gi, "åˆ¹è½¦ç‰‡")
    .replace(/LONA DE FREIO/gi, "åˆ¹è½¦è¹„ç‰‡")
    .replace(/DISCO DE FREIO/gi, "åˆ¹è½¦ç›˜")
    .replace(/DISCO DE EMBREAGEM/gi, "ç¦»åˆå™¨ç‰‡")
    .replace(/KIT DE EMBREAGEM/gi, "ç¦»åˆå™¨å¥—ä»¶")
    .replace(/C[Ã‚A]MARA DE AR/gi, "å†…èƒŽ")
    .replace(/PROTETOR DE PNEU/gi, "è½®èƒŽåž«å¸¦")
    .replace(/PNEU DIANTEIRO/gi, "å‰è½®è½®èƒŽ")
    .replace(/PNEU TRASEIRO/gi, "åŽè½®è½®èƒŽ")
    .replace(/\bPNEUS?\b/gi, "è½®èƒŽ")
    .replace(/\bBATERIAS?\b/gi, "è“„ç”µæ± ")
    .replace(/\bCORREIAS?\b/gi, "çš®å¸¦")
    .replace(/\bROLAMENTOS?\b/gi, "è½´æ‰¿")
    .replace(/MANGUEIRA HIDR[ÃA]ULICA/gi, "æ¶²åŽ‹è½¯ç®¡")
    .replace(/\bMANGUEIRAS?\b/gi, "è½¯ç®¡")
    .replace(/\bAMORTECEDORES?\b/gi, "å‡éœ‡å™¨")
    .replace(/\bALTERNADOR\b/gi, "å‘ç”µæœº")
    .replace(/MOTOR DE PARTIDA/gi, "èµ·åŠ¨æœº")
    .replace(/BOMBA HIDR[ÃA]ULICA/gi, "æ¶²åŽ‹æ³µ")
    .replace(/BOMBA D['â€™]?[ÃA]GUA/gi, "æ°´æ³µ")
    .replace(/BOMBA INJETORA/gi, "å–·æ²¹æ³µ")
    .replace(/\bRADIADOR\b/gi, "æ•£çƒ­å™¨")
    .replace(/[Ã“O]LEO LUBRIFICANTE/gi, "æ¶¦æ»‘æ²¹")
    .replace(/[Ã“O]LEO HIDR[ÃA]ULICO/gi, "æ¶²åŽ‹æ²¹")
    .replace(/[Ã“O]LEO DE MOTOR/gi, "å‘åŠ¨æœºæœºæ²¹")
    .replace(/\bGRAXA\b/gi, "æ¶¦æ»‘è„‚")
    .replace(/LAVA[- ]?JATO|LAVAGEM/gi, "æ´—è½¦æœåŠ¡")
    .replace(/BORRACHARIA/gi, "è¡¥èƒŽæœåŠ¡")
    .replace(/ALINHAMENTO/gi, "å››è½®å®šä½")
    .replace(/BALANCEAMENTO/gi, "åŠ¨å¹³è¡¡")
    .replace(/SOLDA|SOLDAGEM/gi, "ç„ŠæŽ¥ç»´ä¿®")
    .replace(/TORNEARIA/gi, "è½¦åºŠåŠ å·¥")
    .replace(/\bPARAFUSOS?\b/gi, "èžºæ “")
    .replace(/\bPORCAS?\b/gi, "èžºæ¯")
    .replace(/\bARRUELAS?\b/gi, "åž«åœˆ")
    .replace(/\bRETENTORES?\b/gi, "æ²¹å°")
    .replace(/\bJUNTAS?\b/gi, "åž«ç‰‡")
    .replace(/\bV[ÃA]LVULAS?\b/gi, "é˜€é—¨")
    .replace(/CILINDRO HIDR[ÃA]ULICO/gi, "æ¶²åŽ‹æ²¹ç¼¸")
    .replace(/\bSENSORES?\b/gi, "ä¼ æ„Ÿå™¨")
    .replace(/CHICOTE EL[Ã‰E]TRICO/gi, "çº¿æŸ")
    .replace(/\bFAR[Ã“O]IS?\b|\bFAROL\b/gi, "å¤§ç¯")
    .replace(/\bLANTERNAS?\b/gi, "å°¾ç¯")
    .replace(/ESPELHO RETROVISOR|RETROVISOR/gi, "åŽè§†é•œ")
    .replace(/PARA[- ]?BRISA/gi, "æŒ¡é£ŽçŽ»ç’ƒ")
    .replace(/\bPALHETAS?\b/gi, "é›¨åˆ®ç‰‡")
    .replace(/\bESCAPAMENTO\b|\bESCAPE\b/gi, "æŽ’æ°”ç®¡")
    .replace(/\bEMBREAGEM\b/gi, "ç¦»åˆå™¨")
    .replace(/\bC[Ã‚A]MBIO\b/gi, "å˜é€Ÿç®±")
    .replace(/\bDIFERENCIAL\b/gi, "å·®é€Ÿå™¨")
    .replace(/\bSUSPENS[ÃƒA]O\b/gi, "æ‚¬æŒ‚ç³»ç»Ÿ")
    .replace(/DIRE[Ã‡C][ÃƒA]O HIDR[ÃA]ULICA/gi, "æ¶²åŽ‹è½¬å‘")
    .replace(/REVIS[ÃƒA]O PREVENTIVA/gi, "é¢„é˜²æ€§ä¿å…»")
    .replace(/MANUTEN[Ã‡C][ÃƒA]O CORRETIVA/gi, "æ•…éšœç»´ä¿®")
    .replace(/MANUTEN[Ã‡C][ÃƒA]O PREVENTIVA/gi, "é¢„é˜²æ€§ä¿å…»")
    .replace(/M[ÃƒA]O DE OBRA/gi, "äººå·¥æœåŠ¡è´¹")
    .replace(/SERVI[Ã‡C]O DE/gi, "æœåŠ¡ï¼š")
    .replace(/\bFILTROS?\b/gi, "æ»¤æ¸…å™¨")
    .replace(/dias restantes/gi, "å¤©åŽåˆ°æœŸ")
    .replace(/Vencido/gi, "å·²åˆ°æœŸ");
}

function translatedValue(value: string, language: Language) {
  const chinese = zh[value] || dynamicChinese(value);
  if (language === "pt" || chinese === value) return value;
  return language === "zh" ? chinese : `${value} / ${chinese}`;
}

function applyLanguage(root: HTMLElement, language: Language) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Text | null;
  while ((node = walker.nextNode() as Text | null)) {
    if (node.parentElement?.closest("[data-no-translate]")) continue;
    const current = (node.nodeValue || "").trim();
    if (!current) continue;
    const detected = Object.keys(zh).find(
      (k) =>
        current === k || current === zh[k] || current === `${k} / ${zh[k]}`,
    );
    const stored = originalText.get(node);
    const lastRendered = stored ? translatedValue(stored, language) : "";
    if (!stored || (detected && detected !== stored) || (stored && current !== lastRendered))
      originalText.set(node, detected || current);
    const pt = originalText.get(node)!;
    const translated = translatedValue(pt, language);
    const before = (node.nodeValue || "").match(/^\s*/)?.[0] || "",
      after = (node.nodeValue || "").match(/\s*$/)?.[0] || "";
    if (current !== translated)
      node.nodeValue = `${before}${translated}${after}`;
  }
  root.querySelectorAll("[placeholder], [title], [aria-label]").forEach((element) => {
    const saved = originalAttributes.get(element) || {};
    ["placeholder", "title", "aria-label"].forEach((attribute) => {
      const current = element.getAttribute(attribute);
      if (!current) return;
      if (!saved[attribute]) saved[attribute] = current;
      element.setAttribute(attribute, translatedValue(saved[attribute], language));
    });
    originalAttributes.set(element, saved);
  });
  document.documentElement.lang = language === "zh" ? "zh-CN" : "pt-BR"; document.documentElement.setAttribute("translate", language === "pt" ? "no" : "yes");
}
const nav = [
  {
    group: "OPERAÃ‡ÃƒO",
    items: [
      { label: "VisÃ£o geral" as Screen, icon: LayoutDashboard },
      { label: "Contratos" as Screen, icon: FileText },
      { label: "Equipamentos" as Screen, icon: Truck },
      { label: "Ordens de ServiÃ§o" as Screen, icon: Wrench },
      { label: "ServiÃ§os rÃ¡pidos" as Screen, icon: Gauge },
      { label: "Partes diÃ¡rias" as Screen, icon: ClipboardCheck },
      { label: "Abastecimento" as Screen, icon: Fuel },
      { label: "Notas fiscais" as Screen, icon: FileText },
      { label: "ApropriaÃ§Ã£o" as Screen, icon: BarChart3 },
      { label: "RelatÃ³rios" as Screen, icon: FileSpreadsheet },
      { label: "Obras e serviÃ§os" as Screen, icon: HardHat },
    ],
  },
  {
    group: "ADMINISTRAÃ‡ÃƒO",
    items: [
      { label: "Central administrativa" as Screen, icon: Settings },
      { label: "Empresas" as Screen, icon: Building2 },
      { label: "UsuÃ¡rios e permissÃµes" as Screen, icon: ShieldCheck },
      { label: "Backup e sincronizaÃ§Ã£o" as Screen, icon: DatabaseBackup },
      { label: "Cadastros" as Screen, icon: Settings },
    ],
  },
];
const contracts = [
  {
    number: "CTR-2026-018",
    object: "CaminhÃµes e mÃ¡quinas",
    supplier: "EMB ConstruÃ§Ãµes",
    end: "03 out 2026",
    days: 9,
    balance: "R$ 186.420",
    status: "A vencer",
  },
  {
    number: "CTR-2026-021",
    object: "CaminhÃ£o Munck",
    supplier: "F. Pereira Transportes",
    end: "08 out 2026",
    days: 14,
    balance: "R$ 54.380",
    status: "Ativo",
  },
  {
    number: "CTR-2026-013",
    object: "Perfuratriz com operador",
    supplier: "Cedro LocaÃ§Ãµes",
    end: "17 out 2026",
    days: 23,
    balance: "R$ 31.500",
    status: "Ativo",
  },
];
function Badge({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: string;
}) {
  const t: Record<string, string> = {
    red: "bg-red-50 text-red-700 border-red-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    slate: "bg-slate-50 text-slate-600 border-slate-200",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${t[tone]}`}
    >
      {children}
    </span>
  );
}
function calcContractEndDate(startsAt: string, monthsInput: any): string {
  if (!startsAt) return "";
  const months = Math.max(1, Math.round(Number(monthsInput || 1)));
  const [y, m, d] = startsAt.split("-").map(Number);
  if (!y || !m || !d) return "";
  const dt = new Date(Date.UTC(y, m - 1 + months, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}
export default function Home() {
  const [screen, setScreen] = useState<Screen>("VisÃ£o geral"),
    [mobile, setMobile] = useState(false),
    [modal, setModal] = useState<string | null>(null),
    [query, setQuery] = useState(""),
    [company, setCompany] = useState("SEPCO1"),
    [companyOptions, setCompanyOptions] = useState<any[]>([]),
    [currentUser, setCurrentUser] = useState({ name: "EUZEBIA FRAGA", email: "", role: "Administrador geral" }),
    [language, setLanguage] = useState<Language>("pt"),
    [online, setOnline] = useState(true),
    [pendingSync, setPendingSync] = useState(0),
    [notificationCount, setNotificationCount] = useState(0);
  useEffect(() => {
    localStorage.setItem("frota-language", "pt"); const saved = "pt" as Language;
    if (saved) setLanguage(saved);
    fetch("/api/auth/session").then(async (response) => { if (response.ok) return; window.location.replace("/login"); }).catch(() => undefined);
    fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanyOptions(rows); if (rows[0]) setCompany(rows[0].tradeName); if (data.currentUser) { const labels: Record<string, string> = { super_admin: "Administrador geral", company_admin: "Administrador", manager: "Gestor",
    supervisor: "Supervisor",
    encarregado: "Encarregado",
    assistente: "Assistente", operator: "Operador", viewer: "Consulta" }; setCurrentUser({ name: data.currentUser.name || "UsuÃ¡rio", email: data.currentUser.email || "", role: labels[data.currentUser.role] || "Consulta" }); } }).catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);
  useEffect(() => {
    const update = async () => {
      setOnline(navigator.onLine);
      setPendingSync(await offlineQueueCount().catch(() => 0));
    };
    const reconnect = async () => { await flushOfflineQueue(); await update(); };
    update();
    window.addEventListener("online", reconnect);
    window.addEventListener("offline", update);
    window.addEventListener("frota-sync-change", update);
    return () => {
      window.removeEventListener("online", reconnect);
      window.removeEventListener("offline", update);
      window.removeEventListener("frota-sync-change", update);
    };
  }, []);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-i18n-root]");
    if (!root) return;
    applyLanguage(root, language);
    localStorage.setItem("frota-language", language);
    let busy = false; let t: number | undefined; const observer = new MutationObserver(() => { window.clearTimeout(t); t = window.setTimeout(() => { if (busy) return; busy = true; observer.disconnect(); try { applyLanguage(root, language); } finally { busy = false; observer.observe(root, { childList: true, subtree: true }); } }, 120); });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language, screen, modal]);
  const selectedCompanyId = companyOptions.find((row) => row.tradeName === company)?.id || companyOptions[0]?.id || "";
  useEffect(() => {
    if (!selectedCompanyId || !navigator.onLine) return;
    let active = true;
    const refreshNotifications = async () => {
      try {
        const fresh = { cache: "no-store" as RequestCache };
        const [deletionResponse, contractResponse, equipmentResponse, orderResponse] = await Promise.all([
          fetch(`/api/deletion-requests?companyId=${encodeURIComponent(selectedCompanyId)}`, fresh),
          fetch(`/api/contracts?companyId=${encodeURIComponent(selectedCompanyId)}`, fresh),
          fetch(`/api/equipment?companyId=${encodeURIComponent(selectedCompanyId)}`, fresh),
          fetch(`/api/maintenance?companyId=${encodeURIComponent(selectedCompanyId)}`, fresh),
        ]);
        const [deletionData, contractData, equipmentData, orderData] = await Promise.all([deletionResponse.json(), contractResponse.json(), equipmentResponse.json(), orderResponse.json()]);
        const now = new Date(), inThirtyDays = new Date(now.getTime() + 30 * 86400000);
        const pending = (deletionData.requests || []).filter((row: any) => row.status === "pending").length;
        const contractsDue = (contractData.contracts || []).filter((row: any) => { if (!row.endsAt) return false; const date = new Date(`${row.endsAt}T23:59:59`); return date >= now && date <= inThirtyDays; }).length;
        const tachographsDue = (equipmentData.equipment || []).filter((row: any) => { if (!row.tachographExpiryDate) return false; const date = new Date(`${row.tachographExpiryDate}T23:59:59`); return date >= now && date <= inThirtyDays; }).length;
        const open = (orderData.orders || []).filter((row: any) => { const status = String(row.status || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); const maintenanceStatus = String(row.maintenanceStatus || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); return !row.closedAt && !["closed", "concluido", "concluida"].includes(status) && !maintenanceStatus.includes("concluid"); }).length;
        if (active) setNotificationCount(pending + contractsDue + tachographsDue + open);
      } catch {}
    };
    refreshNotifications();
    const timer = window.setInterval(refreshNotifications, 30000);
    window.addEventListener("focus", refreshNotifications);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener("focus", refreshNotifications); };
  }, [selectedCompanyId, screen, modal]);
  const filtered = useMemo(
    () =>
      contracts.filter((c) =>
        Object.values(c).join(" ").toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <div data-i18n-root className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col bg-[#0b1930] text-white transition-transform lg:translate-x-0 ${mobile ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-4">
          <img src="/assets/sepco1-logo-template.png" alt="SEPCO1" className="h-14 min-w-0 flex-1 rounded-md bg-white object-contain px-2" onError={(event) => { event.currentTarget.src = "/assets/sepco1-logo.svg"; }}/>
          <button
            className="ml-auto lg:hidden"
            onClick={() => setMobile(false)}
          >
            <X size={20} />
          </button>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto p-4 pb-6">
          {nav.map((g) => (
            <div key={g.group} className="mb-7">
              <div className="mb-2 px-3 text-[11px] font-bold tracking-[.13em] text-slate-500">
                {g.group}
              </div>
              <div className="space-y-1">
                {g.items.map((item) => {
                  const I = item.icon,
                    a = screen === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setScreen(item.label);
                        setMobile(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${a ? "bg-[#ef2028] text-white shadow-lg shadow-red-950/20" : "text-slate-300 hover:bg-white/7 hover:text-white"}`}
                    >
                      <I size={18} />
                      {item.label}
                      {a && <ChevronRight className="ml-auto" size={16} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="shrink-0 border-t border-white/10 bg-[#0b1930] p-4">
          <label
            data-no-translate
            className="mb-3 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm"
          >
            <span>ðŸŒ</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="min-w-0 flex-1 bg-transparent text-white outline-none"
            >
              <option className="text-slate-900" value="pt">
                ðŸ‡§ðŸ‡· PortuguÃªs
              </option>
              <option className="text-slate-900" value="zh">
                ðŸ‡¨ðŸ‡³ ä¸­æ–‡ï¼ˆç®€ä½“ï¼‰
              </option>
              <option className="text-slate-900" value="bilingual">
                ðŸ‡§ðŸ‡· PT - ðŸ‡¨ðŸ‡³ ä¸­æ–‡
              </option>
            </select>
          </label>
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-bold">
              {currentUser.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-semibold">{currentUser.name}</div>
              <div className="text-xs text-slate-400">{currentUser.role}</div>
            </div>
          </div>
          <button onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined); window.location.assign("/login"); }} className="mt-2 w-full rounded-lg px-3 py-2 text-left text-xs font-bold text-blue-100 hover:bg-white/10">Sair da conta</button>
        </div>
      </aside>
      <div className="lg:pl-[260px]" style={screen === "VisÃ£o geral" ? { backgroundImage: "url('/banner-frota-sepco1.png')", backgroundSize: "100% 540px", backgroundRepeat: "no-repeat", backgroundPosition: "top center" } : undefined}>
        <header className={`sticky top-0 z-30 flex h-[76px] items-center px-4 backdrop-blur-md md:px-8 ${screen === "VisÃ£o geral" ? "border-b border-white/15 bg-slate-950/20" : "border-b border-slate-200 bg-white/95"}`}>
          <button
            onClick={() => setMobile(true)}
            className="mr-3 rounded-lg p-2 hover:bg-slate-100 lg:hidden"
          >
            <Menu />
          </button>
          <div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setScreen("Central administrativa")} className="hidden items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-bold text-blue-800 xl:flex">
              <Settings size={17} />Administrativo
            </button>
            <label
              data-no-translate
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:flex"
            >
              <span aria-hidden="true">ðŸŒ</span>
              <span className="sr-only">Idioma / è¯­è¨€</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="max-w-[210px] bg-transparent text-sm font-semibold outline-none"
                aria-label="Selecionar idioma / é€‰æ‹©è¯­è¨€"
              >
                <option value="pt">ðŸ‡§ðŸ‡· PortuguÃªs</option>
                <option value="zh">ðŸ‡¨ðŸ‡³ ä¸­æ–‡ï¼ˆç®€ä½“ï¼‰</option>
                <option value="bilingual">
                  ðŸ‡§ðŸ‡· PortuguÃªs - ðŸ‡¨ðŸ‡³ ä¸­æ–‡ï¼ˆç®€ä½“ï¼‰
                </option>
              </select>
            </label>
            <label className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Building2 size={17} className="text-blue-700" />
              <span className="sr-only">Empresa ativa</span>
              <select
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="max-w-[250px] bg-transparent text-sm font-semibold outline-none"
              >
                {companyOptions.length ? companyOptions.map((row) => <option key={row.id} value={row.tradeName}>{row.tradeName}</option>) : <option>SEPCO1</option>}
              </select>
            </label>
            <button
              onClick={() => setModal("alertas")}
              className="relative rounded-xl border border-slate-200 p-2.5 hover:bg-slate-50"
            >
              <Bell size={19} />
              {notificationCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>}
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-[1520px] p-4 md:p-8">
          <button
            onClick={() => setScreen("Backup e sincronizaÃ§Ã£o")}
            className={`mb-3 flex items-center gap-2 text-left text-sm font-bold ${screen === "VisÃ£o geral" ? (online ? "w-fit border-0 bg-transparent px-1 py-0.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]" : "w-fit rounded-lg bg-red-600/90 px-3 py-1 text-white") : `w-full rounded-xl border px-4 py-3 ${online ? (pendingSync ? "border-amber-200 bg-amber-50 text-amber-800" : "border-emerald-200 bg-emerald-50 text-emerald-800") : "border-red-200 bg-red-50 text-red-800"}`}`}
          >
            {online ? <Wifi size={18} /> : <WifiOff size={18} />}
            {online ? (pendingSync ? `${pendingSync} lanÃ§amento(s) aguardando sincronizaÃ§Ã£o` : "Online â€¢ dados confirmados na base") : `Offline â€¢ ${pendingSync} lanÃ§amento(s) salvo(s) neste aparelho`}
            {screen !== "VisÃ£o geral" && <ChevronRight size={17} className="ml-auto" />}
          </button>
          {screen === "VisÃ£o geral" ? (
            <Dashboard companyId={selectedCompanyId} setScreen={setScreen} setModal={setModal} />
          ) : (
            <ModulePage
              screen={screen}
              query={query}
              setQuery={setQuery}
              contracts={filtered}
              setModal={setModal}
              setScreen={setScreen}
            />
          )}
        </main>
      </div>
      {mobile && (
        <div
          onClick={() => setMobile(false)}
          className="fixed inset-0 z-30 bg-slate-950/45 lg:hidden"
        />
      )}
      {modal && <Modal kind={modal} close={() => setModal(null)} />}
    </div>
  );
}
function Dashboard({
  companyId,
  setScreen,
  setModal,
}: {
  companyId: string;
  setScreen: (s: Screen) => void;
  setModal: (s: string) => void;
}) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const monthStartIso = `${todayIso.slice(0, 7)}-01`;
  const [periodStart, setPeriodStart] = useState(monthStartIso);
  const [periodEnd, setPeriodEnd] = useState(todayIso);
  const [excludeComboioOwn, setExcludeComboioOwn] = useState(true);
  const [pendingApprovals, setPendingApprovals] = useState<any[]>([]);
  const [dashboardData, setDashboardData] = useState<{
    equipment: any[];
    contracts: any[];
    orders: any[];
    fuel: any[];
    dailyLogs: any[];
    rapidServices: any[];
    invoices: any[];
  }>({ equipment: [], contracts: [], orders: [], fuel: [], dailyLogs: [], rapidServices: [], invoices: [] });

  useEffect(() => {
    let active = true;
    (async () => {
      if (!companyId) return;
      const fresh = { cache: "no-store" as RequestCache };
      const q = encodeURIComponent(companyId);
      const [eqR, ctR, odR, flR, dlR, rsR, invR, delR] = await Promise.allSettled([
        fetch(`/api/equipment?companyId=${q}`, fresh),
        fetch(`/api/contracts?companyId=${q}`, fresh),
        fetch(`/api/maintenance?companyId=${q}`, fresh),
        fetch(`/api/fuel?companyId=${q}`, fresh),
        fetch(`/api/daily-parts?companyId=${q}`, fresh),
        fetch(`/api/quick-services?companyId=${q}`, fresh),
        fetch(`/api/invoices?companyId=${q}`, fresh),
        fetch(`/api/admin/deletion-requests?companyId=${q}`, fresh),
      ]);
      const parse = async (r: PromiseSettledResult<Response>) =>
        r.status === "fulfilled" && r.value.ok ? await r.value.json() : {};
      const [eqD, ctD, odD, flD, dlD, rsD, invD, delD] = await Promise.all([
        parse(eqR), parse(ctR), parse(odR), parse(flR), parse(dlR), parse(rsR), parse(invR), parse(delR),
      ]);
      if (!active) return;
      setPendingApprovals((delD.requests || []).filter((row: any) => row.status === "pending"));
      setDashboardData({
        equipment: (eqD.equipment || []).filter((row: any) => row.status !== "demo"),
        contracts: ctD.contracts || [],
        orders: odD.orders || [],
        fuel: flD.entries || flD.movements || flD.records || flD.fuelRecords || flD.supplies || flD.rows || [],
        dailyLogs: dlD.entries || dlD.logs || dlD.dailyLogs || dlD.records || [],
        rapidServices: rsD.services || rsD.rapidServices || rsD.records || [],
        invoices: invD.invoices || invD.records || [],
      });
    })();
    return () => { active = false; };
  }, [companyId]);
  const inPeriod = (rawDate: any) => {
    const d = String(rawDate || "").slice(0, 10);
    if (!d) return false;
    return (!periodStart || d >= periodStart) && (!periodEnd || d <= periodEnd);
  };

  const prevRange = (() => {
    if (!periodStart || !periodEnd) return { start: "", end: "" };
    const s = new Date(`${periodStart}T00:00:00`);
    const e = new Date(`${periodEnd}T00:00:00`);
    const days = Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000) + 1);
    const pe = new Date(s);
    pe.setDate(pe.getDate() - 1);
    const ps = new Date(pe);
    ps.setDate(ps.getDate() - (days - 1));
    return { start: ps.toISOString().slice(0, 10), end: pe.toISOString().slice(0, 10) };
  })();
  const inPrevPeriod = (rawDate: any) => {
    const d = String(rawDate || "").slice(0, 10);
    if (!d || !prevRange.start) return false;
    return d >= prevRange.start && d <= prevRange.end;
  };

  const eqAll = dashboardData.equipment;
  const totalEq = eqAll.length;
  const eqMaint = eqAll.filter((r: any) => /maintenance|manuten/i.test(String(r.status || ""))).length;
  const eqDemob = eqAll.filter((r: any) => /demobilized|desmobiliz/i.test(String(r.status || ""))).length;
  const eqReserve = eqAll.filter((r: any) => /reserve|reserva|dispon/i.test(String(r.status || ""))).length;
  const eqActive = Math.max(0, totalEq - eqMaint - eqDemob - eqReserve);
  const pct = (n: number) => (totalEq > 0 ? ((n / totalEq) * 100).toFixed(1).replace(".", ",") : "0,0");

  const now = new Date();
  const in30 = new Date(now);
  in30.setDate(in30.getDate() + 30);
  const activeContracts = dashboardData.contracts.filter((r: any) => r.status !== "closed" && r.status !== "cancelled");
  const expiringContracts = activeContracts.filter((r: any) => r.endsAt && new Date(`${r.endsAt}T00:00:00`) >= now && new Date(`${r.endsAt}T00:00:00`) <= in30);
  const expiredContracts = activeContracts.filter((r: any) => r.endsAt && new Date(`${r.endsAt}T00:00:00`) < now);
  const contractTotalCents = activeContracts.reduce((acc: number, r: any) => acc + Number(r.totalValueCents || r.monthlyValueCents || 0), 0);
  const contractBalanceCents = activeContracts.reduce((acc: number, r: any) => acc + Number(r.remainingValueCents ?? r.balanceCents ?? r.totalValueCents ?? r.monthlyValueCents ?? 0), 0);

  const isClosedOrder = (r: any) => {
    const st = String(r.status || "").toLowerCase();
    const mst = String(r.maintenanceStatus || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return Boolean(r.closedAt) || ["closed", "concluido", "concluida"].includes(st) || mst.includes("concluid");
  };
  const openOrders = dashboardData.orders.filter((r: any) => !isClosedOrder(r));
  const awaitingOrders = openOrders.filter((r: any) => /aprova|assinatura/i.test(`${r.requestApprovalStatus || ""} ${r.maintenanceStatus || ""}`));
  const concludedPeriodOrders = dashboardData.orders.filter((r: any) => isClosedOrder(r) && inPeriod(r.closedAt || r.startedAt));
  const overdueOrders = openOrders.filter((r: any) => {
    const due = String(r.expectedEndAt || r.dueDate || "").slice(0, 10);
    return due && due < todayIso;
  });
  const preventiveOrders = openOrders.filter((r: any) => /preventiv/i.test(`${r.maintenanceType || ""} ${r.serviceType || ""} ${r.classification || ""}`));
  const correctiveOrders = openOrders.filter((r: any) => !/preventiv/i.test(`${r.maintenanceType || ""} ${r.serviceType || ""} ${r.classification || ""}`));

  const closedOrdersWithDates = dashboardData.orders.filter((r: any) => isClosedOrder(r) && r.startedAt && r.closedAt);
  const mttrDays = closedOrdersWithDates.length > 0
    ? (closedOrdersWithDates.reduce((acc: number, r: any) => {
        const diff = (new Date(`${String(r.closedAt).slice(0, 10)}T00:00:00`).getTime() - new Date(`${String(r.startedAt).slice(0, 10)}T00:00:00`).getTime()) / 86400000;
        return acc + Math.max(0.5, diff || 1);
      }, 0) / closedOrdersWithDates.length).toFixed(1).replace(".", ",")
    : "0,0";

  const fuelFiltered = dashboardData.fuel.filter((r: any) => {
    
    if (excludeComboioOwn && (r.isInternalDistribution || /distribu|transfer/i.test(`${r.supplyType || ""} ${r.operationType || ""} ${r.recordType || ""}`))) return false;
    return true;
  });
  const totalLiters = fuelFiltered.reduce((acc: number, r: any) => acc + (r.litersMilli != null ? Number(r.litersMilli) / 1000 : Number(r.liters || r.quantity || 0)), 0);
  const totalFuelCents = fuelFiltered.reduce((acc: number, r: any) => acc + Number(r.totalCents || r.totalValueCents || Math.round(Number(r.total ?? r.totalValue ?? 0) * 100) || 0), 0);
  const comboioAssets = eqAll.filter((r: any) => /comboio|abastecedor/i.test(`${r.description || ""} ${r.category || ""} ${r.equipmentType || ""}`));
  const lowComboios = comboioAssets.filter((r: any) => {
    const cap = Number(r.tankCapacityLiters || r.capacityLiters || 0);
    const bal = Number(r.currentFuelLiters ?? r.fuelBalanceLiters ?? cap);
    return cap > 0 && bal / cap < 0.4;
  });

  const rapidPeriod = dashboardData.rapidServices.filter((r: any) => inPeriod(r.serviceDate || r.date || r.createdAt));
  const rapidTotalCents = rapidPeriod.reduce((acc: number, r: any) => acc + Number(r.totalValueCents || Math.round(Number(r.value || r.totalValue || 0) * 100) || 0), 0);
  const dailyPeriod = dashboardData.dailyLogs.filter((r: any) => inPeriod(r.entryDate || r.workDate || r.date || r.createdAt));
  const dailyPrev = dashboardData.dailyLogs.filter((r: any) => inPrevPeriod(r.workDate || r.date || r.createdAt));
  const dailyDeltaPct = dailyPrev.length > 0 ? Math.round(((dailyPeriod.length - dailyPrev.length) / dailyPrev.length) * 100) : null;

  const pendingInvoices = dashboardData.invoices.filter((r: any) => !r.appropriatedAt && !/apropriad|pago|concluid/i.test(String(r.status || "")));
  const preventiveByDailyLogs = eqAll.filter((r: any) => {
    const dueDate = String(r.preventiveDueDate || r.nextMaintenanceDate || "").slice(0, 10);
    if (dueDate && dueDate <= in30.toISOString().slice(0, 10)) return true;
    const dueKm = Number(r.preventiveDueKm || 0);
    const curKm = Number(r.currentKm || 0);
    return dueKm > 0 && curKm >= dueKm - 1000;
  });

  const availabilityPct = totalEq > 0 ? (((totalEq - eqMaint) / totalEq) * 100).toFixed(1).replace(".", ",") : "100,0";
  const costPerEqCents = totalEq > 0 ? Math.round((totalFuelCents + rapidTotalCents) / totalEq) : 0;
  const avgLitersPerEq = totalEq > 0 ? Math.round(totalLiters / totalEq) : 0;
  const fmtBrl = (cents: number) => (Number(cents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const fmtInt = (n: number) => Math.round(Number(n || 0)).toLocaleString("pt-BR");

  const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const last6Months = Array.from({ length: 6 }, (_, idx) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - idx));
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const liters = dashboardData.fuel
      .filter((r: any) => String(r.entryDate || r.suppliedAt || r.date || r.createdAt || "").startsWith(ym))
      .reduce((acc: number, r: any) => acc + (r.litersMilli != null ? Number(r.litersMilli) / 1000 : Number(r.liters || r.quantity || 0)), 0);
    return { ym, label: monthNames[d.getMonth()], liters: Math.round(liters) };
  });

  const maintCostCents = dashboardData.orders
    .filter((r: any) => inPeriod(r.closedAt || r.startedAt))
    .reduce((acc: number, r: any) => acc + Number(r.totalCostCents || r.totalValueCents || 0), 0);
  const categoryBars = [
    { name: "Abastecimento", valor: Math.round(totalFuelCents / 100), label: (totalFuelCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), color: "#006EFD" },
    { name: "Borracharia / Lavajato", valor: Math.round(rapidTotalCents / 100), label: (rapidTotalCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), color: "#E30613" },
    { name: "ManutenÃ§Ã£o", valor: Math.round(maintCostCents / 100), label: (maintCostCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), color: "#10B981" },
    { name: "LocaÃ§Ã£o / Contratos", valor: Math.round(contractTotalCents / 100), label: (contractTotalCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), color: "#F59E0B" },
  ];

  const donutData = [
    { name: "Em operaÃ§Ã£o", value: eqActive, color: "#10B981" },
    { name: "Em manutenÃ§Ã£o", value: eqMaint, color: "#F59E0B" },
    { name: "Desmobilizados", value: eqDemob, color: "#94A3B8" },
    { name: "Reservas / Outros", value: eqReserve, color: "#006EFD" },
  ];

  const operationalAlerts = [
    { show: preventiveByDailyLogs.length > 0, tone: "amber", text: `${preventiveByDailyLogs.length} ManutenÃ§Ãµes Preventivas programadas`, target: "Ordens de ServiÃ§o" as Screen },
    { show: expiringContracts.length + expiredContracts.length > 0, tone: "amber", text: `${expiringContracts.length + expiredContracts.length} contratos prÃ³ximos do vencimento`, target: "Contratos" as Screen },
    { show: overdueOrders.length > 0, tone: "red", text: `${overdueOrders.length} O.S. em atraso`, target: "Ordens de ServiÃ§o" as Screen },
    { show: lowComboios.length > 0, tone: "blue", text: `${lowComboios.length} comboios abaixo de 40% da capacidade`, target: "Abastecimento" as Screen },
    { show: pendingInvoices.length > 0, tone: "red", text: `${pendingInvoices.length} Notas fiscais pendentes de apropriaÃ§Ã£o`, target: "Notas fiscais" as Screen },
    { show: pendingApprovals.length > 0, tone: "red", text: `${pendingApprovals.length} solicitaÃ§Ãµes de exclusÃ£o aguardando aprovaÃ§Ã£o`, target: "Central administrativa" as Screen },
  ].filter((a) => a.show);
  return (
    <div id="exec-dashboard-print" className="space-y-4">
      <style>{`@media print { body * { visibility: hidden !important; } #exec-dashboard-print, #exec-dashboard-print * { visibility: visible !important; } #exec-dashboard-print { position: fixed !important; inset: 0 !important; width: 100% !important; background: #F5F7FA !important; padding: 12px !important; z-index: 99999 !important; } .no-print-exec { display: none !important; } }`}</style>
      <div className="-mx-4 -mt-4 overflow-hidden px-4 pb-6 pt-5 text-white md:-mx-8 md:-mt-8 md:px-8" style={{ background: "transparent" }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-100">SEPCO1 Â· Frota One GestÃ£o</div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Painel Operacional da Frota</h1>
            <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">GestÃ£o integrada de equipamentos, contratos, manutenÃ§Ã£o, abastecimento e custos.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-white/25 bg-[#0B2D6B]/85 px-3 py-2 text-xs backdrop-blur-sm">
              <CalendarClock size={16} className="text-blue-200" />
              <span className="font-semibold text-blue-100">PerÃ­odo:</span>
              <input type="date" value={periodStart} onChange={(e) => setPeriodStart(e.target.value)} className="rounded bg-white/15 px-2 py-0.5 text-xs font-bold text-white outline-none" />
              <span>â€“</span>
              <input type="date" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)} className="rounded bg-white/15 px-2 py-0.5 text-xs font-bold text-white outline-none" />
            </div>
            <button type="button" onClick={() => window.print()} className="no-print-exec inline-flex items-center gap-2 rounded-xl bg-[#E30613] px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-red-700"><Printer size={16} /> Imprimir RelatÃ³rio Executivo</button>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <button type="button" onClick={() => setScreen("Equipamentos")} className="rounded-xl bg-gradient-to-br from-[#0B2D6B] to-[#006EFD] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><Truck size={20} /></div><div><div className="text-[11px] font-semibold text-blue-100">Equipamentos Gerenciados</div><div className="text-2xl font-extrabold leading-tight">{fmtInt(totalEq)}</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-blue-100">{eqActive} ativos | {eqMaint} em manutenÃ§Ã£o | {eqDemob} desmob.</div></button>
          <button type="button" onClick={() => setScreen("Contratos")} className="rounded-xl bg-gradient-to-br from-[#065F46] to-[#10B981] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><FileText size={20} /></div><div><div className="text-[11px] font-semibold text-emerald-100">Contratos Ativos</div><div className="text-2xl font-extrabold leading-tight">{fmtInt(activeContracts.length)}</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-emerald-100">{fmtBrl(contractTotalCents)}</div></button>
          <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="rounded-xl bg-gradient-to-br from-[#C2410C] to-[#F97316] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><Wrench size={20} /></div><div><div className="text-[11px] font-semibold text-orange-100">O.S. em Andamento</div><div className="text-2xl font-extrabold leading-tight">{fmtInt(openOrders.length)}</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-orange-100">{preventiveOrders.length} Preventivas | {correctiveOrders.length} Corretivas</div></button>
          <button type="button" onClick={() => setScreen("Abastecimento")} className="rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#7C3AED] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><Fuel size={20} /></div><div><div className="text-[11px] font-semibold text-purple-100">Consumo (PerÃ­odo)</div><div className="text-2xl font-extrabold leading-tight">{fmtInt(totalLiters)} L</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-purple-100">{fmtBrl(totalFuelCents)}</div></button>
          <button type="button" onClick={() => setScreen("ServiÃ§os rÃ¡pidos")} className="rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><Package size={20} /></div><div><div className="text-[11px] font-semibold text-teal-100">Custos Adicionais</div><div className="text-xl font-extrabold leading-tight">{fmtBrl(rapidTotalCents)}</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-teal-100">Borracharia e Lavajato</div></button>
          <button type="button" onClick={() => setScreen("Contratos")} className="rounded-xl bg-gradient-to-br from-[#0B2D6B] to-[#1D4ED8] p-3.5 text-left text-white shadow transition hover:scale-[1.01]"><div className="flex items-center gap-2.5"><div className="rounded-lg bg-white/15 p-2"><BarChart3 size={20} /></div><div><div className="text-[11px] font-semibold text-blue-100">Saldo Contratual</div><div className="text-[15px] xl:text-[16px] font-extrabold leading-tight whitespace-nowrap">{fmtBrl(contractBalanceCents)}</div></div></div><div className="mt-2 truncate border-t border-white/15 pt-1.5 text-[10px] text-blue-100">{expiringContracts.length} vencem em atÃ© 30 dias</div></button>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5"><Truck size={18} className="text-[#006EFD]" /><h3 className="text-base font-extrabold text-[#0B2D6B]">SituaÃ§Ã£o da Frota</h3></div>
          <div className="mt-3 grid grid-cols-[135px_1fr] items-center gap-3">
            <div className="relative h-[135px] w-[135px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={totalEq > 0 ? donutData : [{ name: "Sem dados", value: 1, color: "#E2E8F0" }]} dataKey="value" innerRadius={42} outerRadius={62} paddingAngle={2}>{(totalEq > 0 ? donutData : [{ color: "#E2E8F0" }]).map((entry, i) => <Cell key={i} fill={entry.color} />)}</Pie></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"><span className="text-xl font-extrabold text-slate-900">{fmtInt(donutData[0]?.value || 0)}</span><span className="text-[10px] font-semibold text-slate-500">Em operaÃ§Ã£o</span></div></div>
            <div className="space-y-2 text-xs">{donutData.map((d, idx) => (<div key={d.name} className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-medium text-slate-700"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />{idx === 0 ? "Total de equipamentos" : d.name}</span><span className="font-extrabold text-slate-900">{idx === 0 ? fmtInt(totalEq) : d.value} {idx === 0 ? null : <span className="font-normal text-slate-400">({pct(d.value)}%)</span>}</span></div>))}</div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5"><Wrench size={18} className="text-[#006EFD]" /><h3 className="text-base font-extrabold text-[#0B2D6B]">Ordens de ServiÃ§o (O.S.)</h3></div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-center transition hover:bg-blue-100/70"><div className="text-2xl font-extrabold text-[#006EFD]">{openOrders.length}</div><div className="mt-1 text-[11px] font-bold text-slate-700">Em andamento</div></button>
            <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-center transition hover:bg-amber-100/70"><div className="text-2xl font-extrabold text-amber-600">{awaitingOrders.length}</div><div className="mt-1 text-[11px] font-bold text-slate-700">Aguard. aprovaÃ§Ã£o</div></button>
            <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-center transition hover:bg-emerald-100/70"><div className="text-2xl font-extrabold text-emerald-600">{concludedPeriodOrders.length}</div><div className="mt-1 text-[11px] font-bold text-slate-700">ConcluÃ­das (perÃ­odo)</div></button>
            <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="rounded-xl border border-red-100 bg-red-50/70 p-3 text-center transition hover:bg-red-100/70"><div className="text-2xl font-extrabold text-[#E30613]">{overdueOrders.length}</div><div className="mt-1 text-[11px] font-bold text-slate-700">Atrasadas</div></button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5"><Fuel size={18} className="text-[#006EFD]" /><h3 className="text-base font-extrabold text-[#0B2D6B]">Abastecimento</h3></div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-2.5"><div className="text-[11px] font-semibold text-slate-500">Volume Total</div><div className="mt-1 text-base font-extrabold text-slate-900">{fmtInt(totalLiters)} L</div></div>
            <div className="rounded-xl bg-slate-50 p-2.5"><div className="text-[11px] font-semibold text-slate-500">Valor Total</div><div className="mt-1 text-sm font-extrabold text-slate-900">{fmtBrl(totalFuelCents)}</div></div>
            <button type="button" onClick={() => setScreen("Abastecimento")} className="rounded-xl bg-blue-50/80 p-2.5 text-left transition hover:bg-blue-100/70"><div className="text-[11px] font-semibold text-slate-600">Total Comboio</div><div className="mt-0.5 flex items-center gap-1 text-base font-extrabold text-[#0B2D6B]"><Truck size={15} className="text-[#006EFD]" /> {comboioAssets.length}</div><div className="text-[10px] font-bold text-[#006EFD]">(Ver saldos)</div></button>
            <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-2.5"><div className="text-[10px] font-semibold leading-tight text-slate-600">Excluir consumo prÃ³prio do comboio</div><button type="button" onClick={() => setExcludeComboioOwn(!excludeComboioOwn)} className={`mt-1.5 inline-flex h-6 w-11 items-center rounded-full p-0.5 transition ${excludeComboioOwn ? "bg-[#006EFD]" : "bg-slate-300"}`}><span className={`h-5 w-5 rounded-full bg-white shadow transition ${excludeComboioOwn ? "translate-x-5" : "translate-x-0"}`} /></button></div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><FileText size={17} className="text-[#006EFD]" /><div><h4 className="text-sm font-extrabold text-[#0B2D6B]">Contratos</h4><p className="text-[10px] text-slate-400">VisÃ£o geral e vigÃªncias</p></div></div>
          <div className="mt-2.5 space-y-1.5 text-xs">
            <div className="flex justify-between"><span className="text-slate-600">Ativos</span><span className="font-extrabold text-emerald-600">{activeContracts.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Vencem em atÃ© 30 dias</span><span className="font-extrabold text-amber-600">{expiringContracts.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Vencidos</span><span className="font-extrabold text-[#E30613]">{expiredContracts.length}</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-1.5"><span className="text-slate-600">Saldo contratual</span><span className="font-extrabold text-slate-900">{fmtBrl(contractBalanceCents)}</span></div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><CalendarClock size={17} className="text-[#006EFD]" /><div><h4 className="text-sm font-extrabold text-[#0B2D6B]">LanÃ§amento de Partes DiÃ¡rias</h4><p className="text-[10px] text-slate-400">Total de lanÃ§amentos no perÃ­odo</p></div></div>
          <div className="mt-4 flex items-center justify-between"><div><div className="text-3xl font-extrabold text-slate-900">{fmtInt(dailyPeriod.length)}</div><div className={`mt-1 text-[11px] font-semibold ${dailyDeltaPct !== null && dailyDeltaPct < 0 ? "text-amber-600" : "text-emerald-600"}`}>{dailyDeltaPct !== null ? `${dailyDeltaPct >= 0 ? "Ã§ +" : "Ã§ "}${dailyDeltaPct}% em relaÃ§Ã£o ao perÃ­odo anterior` : "Registros reais confirmados no perÃ­odo"}</div></div><ClipboardCheck size={38} className="text-slate-200" /></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><Settings size={17} className="text-[#006EFD]" /><div><h4 className="text-sm font-extrabold text-[#0B2D6B]">ManutenÃ§Ã£o</h4><p className="text-[10px] text-slate-400">Preventiva e corretiva</p></div></div>
          <div className="mt-2.5 space-y-1.5 text-xs">
            <div className="flex justify-between"><span className="text-slate-600">Preventiva</span><span className="font-extrabold text-emerald-600">{preventiveOrders.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Corretiva</span><span className="font-extrabold text-[#006EFD]">{correctiveOrders.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">MTTR (tempo mÃ©dio)</span><span className="font-extrabold text-slate-900">{mttrDays} dias</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-1.5"><span className="text-slate-600">Equip. em atraso</span><span className="font-extrabold text-[#E30613]">{overdueOrders.length}</span></div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><BarChart3 size={17} className="text-[#006EFD]" /><h4 className="text-sm font-extrabold text-[#0B2D6B]">Principais Indicadores (PerÃ­odo)</h4></div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-emerald-50/80 p-2"><div className="text-[10px] font-semibold text-slate-600">Disponibilidade</div><div className="mt-0.5 text-base font-extrabold text-emerald-600">{availabilityPct}%</div></div>
            <div className="rounded-xl bg-amber-50/80 p-2"><div className="text-[10px] font-semibold text-slate-600">Tempo mÃ©dio manut.</div><div className="mt-0.5 text-base font-extrabold text-slate-900">{mttrDays} dias</div></div>
            <div className="rounded-xl bg-blue-50/80 p-2"><div className="text-[10px] font-semibold text-slate-600">Custo / equipamento</div><div className="mt-0.5 text-xs font-extrabold text-slate-900">{fmtBrl(costPerEqCents)}</div></div>
            <div className="rounded-xl bg-purple-50/80 p-2"><div className="text-[10px] font-semibold text-slate-600">Consumo mÃ©dio / eq.</div><div className="mt-0.5 text-base font-extrabold text-[#006EFD]">{fmtInt(avgLitersPerEq)} L</div></div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><Fuel size={17} className="text-[#006EFD]" /><h4 className="text-sm font-extrabold text-[#0B2D6B]">EvoluÃ§Ã£o do Consumo de CombustÃ­vel (L)</h4></div>
          <div className="mt-3 h-44 w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={last6Months} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}><defs><linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#006EFD" stopOpacity={0.28} /><stop offset="95%" stopColor="#006EFD" stopOpacity={0.02} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 10 }} width={48} /><Tooltip formatter={(v: any) => [`${fmtInt(Number(v))} L`, "Consumo"]} /><Area type="monotone" dataKey="liters" stroke="#006EFD" strokeWidth={2.5} fill="url(#fuelGrad)" dot={{ r: 3.5, fill: "#006EFD" }} /></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><BarChart3 size={17} className="text-[#006EFD]" /><h4 className="text-sm font-extrabold text-[#0B2D6B]">Custo Mensal por Categoria (R$)</h4></div>
          <div className="mt-3 h-44 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={categoryBars} margin={{ top: 18, right: 8, left: 0, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} width={52} /><Tooltip formatter={(v: any) => [Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }), "Valor"]} /><Bar dataKey="valor" radius={6}><LabelList dataKey="label" position="top" style={{ fontSize: 10, fontWeight: 700, fill: "#1E293B" }} />{categoryBars.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}</Bar></BarChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2"><div className="flex items-center gap-2"><AlertTriangle size={18} className="text-[#E30613]" /><h4 className="text-sm font-extrabold text-[#0B2D6B]">Alertas Operacionais</h4></div><span className="rounded-full bg-[#E30613] px-2.5 py-0.5 text-xs font-extrabold text-white">{operationalAlerts.length} alertas</span></div>
          <div className="mt-3 space-y-2">{operationalAlerts.length === 0 ? <div className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">Nenhum alerta operacional crÃ­tico identificado no perÃ­odo.</div> : operationalAlerts.map((al, i) => <button key={i} type="button" onClick={() => setScreen(al.target)} className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-bold transition hover:opacity-90 ${al.tone === "red" ? "border-red-200 bg-red-50/80 text-red-900" : al.tone === "blue" ? "border-blue-200 bg-blue-50/80 text-blue-900" : "border-amber-200 bg-amber-50/80 text-amber-900"}`}><span>{al.text}</span><ChevronRight size={15} /></button>)}</div>
        </div>
      </div>
      <div className="no-print-exec flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div><div className="text-sm font-extrabold text-[#0B2D6B]">AÃ§Ãµes RÃ¡pidas</div><div className="text-[11px] text-slate-500">Acesse os principais processos do sistema</div></div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setScreen("Ordens de ServiÃ§o")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><Wrench size={14} className="text-[#006EFD]" /> Nova O.S.</button>
          <button type="button" onClick={() => setScreen?.("Partes diÃ¡rias")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><CalendarClock size={14} className="text-[#006EFD]" /> Nova Parte DiÃ¡ria</button>
          <button type="button" onClick={() => setScreen("Abastecimento")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><Fuel size={14} className="text-[#006EFD]" /> Novo Abastecimento</button>
          <button type="button" onClick={() => { setScreen("Contratos"); setModal("novo contrato"); }} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><FileText size={14} className="text-[#006EFD]" /> Novo Contrato</button>
          <button type="button" onClick={() => setScreen("Equipamentos")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><FileSpreadsheet size={14} className="text-[#006EFD]" /> Importar Planilha</button>
          <button type="button" onClick={() => setScreen("RelatÃ³rios")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><BarChart3 size={14} className="text-[#006EFD]" /> RelatÃ³rios</button>
          <button type="button" onClick={() => setScreen("ApropriaÃ§Ã£o")} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-blue-50"><ClipboardCheck size={14} className="text-[#006EFD]" /> Gerar ApropriaÃ§Ã£o</button>
        </div>
      </div>
    </div>
  );
}

function ModulePage({
  screen,
  query,
  setQuery,
  contracts,
  setModal,
  setScreen,
}: {
  screen: Screen;
  query: string;
  setQuery: (s: string) => void;
  contracts: any[];
  setModal: (s: string) => void;
  setScreen: (s: Screen) => void;
}) {
  const meta: Record<string, { desc: string; action: string; icon: any }> = {
    Contratos: {
      desc: "SolicitaÃ§Ãµes, anexos, aditivos, mediÃ§Ãµes e saldo contratual.",
      action: "Novo contrato",
      icon: FileText,
    },
    Equipamentos: {
      desc: "Cadastro, documentos e histÃ³rico de alocaÃ§Ã£o.",
      action: "Novo equipamento",
      icon: Truck,
    },
    ManutenÃ§Ã£o: {
      desc: "Ordens de serviÃ§o, peÃ§as, fornecedores e manutenÃ§Ã£o preventiva.",
      action: "Nova O.S.",
      icon: Wrench,
    },
    "Ordens de ServiÃ§o": {
      desc: "OperaÃ§Ã£o, compras, serviÃ§os, documentos e aprovaÃ§Ãµes no mesmo fluxo.",
      action: "Nova O.S.",
      icon: Wrench,
    },
    "ServiÃ§os rÃ¡pidos": {
      desc: "Borracharia, lava-jato e serviÃ§os recorrentes com lanÃ§amento manual ou importaÃ§Ã£o.",
      action: "Novo serviÃ§o",
      icon: Gauge,
    },
    "Partes diÃ¡rias": {
      desc: "ProduÃ§Ã£o diÃ¡ria por equipamento e operador, com importaÃ§Ã£o por planilha.",
      action: "Importar planilha",
      icon: ClipboardCheck,
    },
    Abastecimento: {
      desc: "Consumo por frota ou placa integrado Ã  apropriaÃ§Ã£o.",
      action: "Importar abastecimento",
      icon: Fuel,
    },
    "Notas fiscais": {
      desc: "Entrada, conferÃªncia e apropriaÃ§Ã£o de notas fiscais de peÃ§as e serviÃ§os.",
      action: "Nova nota fiscal",
      icon: FileText,
    },
    ApropriaÃ§Ã£o: {
      desc: "ConsolidaÃ§Ã£o de partes, combustÃ­vel, manutenÃ§Ã£o e contrato.",
      action: "Gerar apropriaÃ§Ã£o",
      icon: BarChart3,
    },
    RelatÃ³rios: {
      desc: "Despesas operacionais e financeiras consolidadas, sem tratar locaÃ§Ã£o como receita.",
      action: "Exportar relatÃ³rio",
      icon: FileSpreadsheet,
    },
    "Obras e serviÃ§os": {
      desc: "Obras, frentes, ordens de trabalho, propostas e mediÃ§Ãµes.",
      action: "Nova obra",
      icon: HardHat,
    },
    Empresas: {
      desc: "Empresas administradas com contratos, mediÃ§Ãµes e operaÃ§Ã£o totalmente separados.",
      action: "Nova empresa",
      icon: Building2,
    },
    "Central administrativa": {
      desc: "Acesso rÃ¡pido Ã s empresas, usuÃ¡rios, permissÃµes e cadastros do sistema.",
      action: "Novo cadastro",
      icon: Settings,
    },
    "UsuÃ¡rios e permissÃµes": {
      desc: "Defina exatamente o que cada usuÃ¡rio pode visualizar, incluir, alterar ou excluir.",
      action: "Novo usuÃ¡rio",
      icon: ShieldCheck,
    },
    "Backup e sincronizaÃ§Ã£o": {
      desc: "Backups separados por empresa e lanÃ§amentos offline com sincronizaÃ§Ã£o automÃ¡tica.",
      action: "Gerar backup",
      icon: DatabaseBackup,
    },
    Cadastros: {
      desc: "Base administrativa e parÃ¢metros usados em todos os processos.",
      action: "Novo cadastro",
      icon: Settings,
    },
  };
  const m = meta[screen],
    I = m.icon;
  return (
    <>
      {screen !== "Ordens de ServiÃ§o" && screen !== "ManutenÃ§Ã£o" && (<div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#041E54] via-[#0A2E7A] to-[#06225E] px-6 py-4 text-white shadow-lg"><div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-[#DC2626]/90" /><div className="pointer-events-none absolute inset-y-0 left-[54%] w-24 -skew-x-12 bg-[#1D4ED8]/80" /><div className="relative z-10 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><I size={20} /></div><div><h2 className="text-lg font-extrabold tracking-tight">{screen}</h2><p className="text-xs text-blue-100">{m.desc}</p></div></div>{screen === "Contratos" && (<button onClick={() => setModal(m.action.toLowerCase())} className="rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-bold text-white shadow hover:bg-red-700 flex items-center gap-1.5"><Plus size={16} />{m.action}</button>)}</div></div>)}
      {screen === "Contratos" ? (
        <Contracts
          query={query}
          setQuery={setQuery}
          contracts={contracts}
          setModal={setModal}
        />
      ) : screen === "Equipamentos" ? (
        <EquipmentPage />
      ) : screen === "Partes diÃ¡rias" ? (
        <PartDailyPage setModal={setModal} setScreen={setScreen} />
      ) : screen === "Abastecimento" ? (
        <FuelManagementPage />
      ) : screen === "ServiÃ§os rÃ¡pidos" ? (
        <QuickServicesPage />
      ) : screen === "Notas fiscais" ? (
        <InvoicePage />
      ) : screen === "ManutenÃ§Ã£o" || screen === "Ordens de ServiÃ§o" ? (
        <MaintenancePage setModal={setModal} />
      ) : screen === "ApropriaÃ§Ã£o" ? (
        <Appropriation setModal={setModal} setScreen={setScreen} />
      ) : screen === "RelatÃ³rios" ? (
        <ReportsPage />
      ) : screen === "Obras e serviÃ§os" ? (
        <WorksPage />
      ) : screen === "UsuÃ¡rios e permissÃµes" ? (
        <PermissionsPage />
      ) : screen === "Backup e sincronizaÃ§Ã£o" ? (
        <BackupSyncPage />
      ) : screen === "Central administrativa" ? (
        <CentralAdminPage setScreen={setScreen} />
      ) : screen === "Cadastros" ? (
        <MasterDataPage />
      ) : screen === "Empresas" ? (
        <CompaniesPage setModal={setModal} />
      ) : (
        <GenericModule screen={screen} icon={I} setModal={setModal} />
      )}
    </>
  );
}

type FuelForm = {
  entryDate: string;
  rn: string;
  fleetNumber: string;
  plate: string;
  station: string;
  maintenanceLocation: string;
  driverName: string;
  product: string;
  productCode: string;
  liters: number;
  unitPrice: number;
  total: number;
  kilometer: number | null;
  hourmeter: number | null;
  isConvoyCredit?: boolean;
};

const emptyFuel = (): FuelForm => ({
  entryDate: new Date().toISOString().slice(0, 10), rn: "", fleetNumber: "", plate: "",
  station: "", maintenanceLocation: "ABASTECIMENTO", driverName: "", product: "Ã“LEO DIESEL S10", productCode: "000002",
  liters: 0, unitPrice: 0, total: 0, kilometer: null, hourmeter: null,
});

function FuelPage() {
  const [mode, setMode] = useState<"manual" | "import" | null>(null);
  const [form, setForm] = useState<FuelForm>(emptyFuel);
  const [companyId, setCompanyId] = useState("");
  const [entries, setEntries] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);
  const [errors, setErrors] = useState<{ row: number; error: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [equipmentOptions, setEquipmentOptions] = useState<{ id: string; fleetNumber: string; plate: string | null; description: string; operatorName: string | null }[]>([]);
  const [fuelProfessionals, setFuelProfessionals] = useState<any[]>([]);
  const [fuelSuppliers, setFuelSuppliers] = useState<any[]>([]);
  const [fuelMaintenanceLocations, setFuelMaintenanceLocations] = useState<any[]>([]);

  async function load(id?: string) {
    const selected = id || companyId;
    if (!selected) return;
    const response = await fetch(`/api/fuel?companyId=${encodeURIComponent(selected)}`);
    const data = await response.json();
    if (response.ok) setEntries(data.entries || []);
  }
  useEffect(() => {
    fetch("/api/companies").then((r) => r.json()).then((data) => {
      const id = data.companies?.[0]?.id || "";
      setCompanyId(id);
      if (id) { load(id); loadEquipmentOptions(id); }
    }).catch(() => setMessage("NÃ£o foi possÃ­vel carregar a empresa ativa."));
  }, []);
  function change<K extends keyof FuelForm>(key: K, value: FuelForm[K]) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "liters" || key === "unitPrice")
        next.total = Number((Number(next.liters) * Number(next.unitPrice)).toFixed(2));
      return next;
    });
  }
  async function loadEquipmentOptions(id = companyId) {
    if (!id) return;
    const [equipmentResponse, professionalsResponse, suppliersResponse, locationsResponse] = await Promise.all([
      fetch(`/api/equipment?companyId=${encodeURIComponent(id)}&dailyList=1`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}`),
      fetch(`/api/suppliers?companyId=${encodeURIComponent(id)}&purpose=fuel`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=local_manutencao`),
    ]);
    const [equipmentData, professionalsData, suppliersData, locationsData] = await Promise.all([equipmentResponse.json(), professionalsResponse.json(), suppliersResponse.json(), locationsResponse.json()]);
    if (equipmentResponse.ok) setEquipmentOptions(equipmentData.equipment || []);
    if (professionalsResponse.ok) setFuelProfessionals((professionalsData.records || []).filter((row: any) => row.active !== false));
    if (suppliersResponse.ok) setFuelSuppliers((suppliersData.suppliers || []).filter((row: any) => row.active !== false));
    if (locationsResponse.ok) {
      const rows = (locationsData.records || []).filter((row: any) => row.active !== false);
      setFuelMaintenanceLocations(rows);
      const abastecimento = rows.find((row: any) => /ABASTECIMENTO/i.test(`${row.name} ${row.description || ""}`));
      if (abastecimento) setForm((current) => ({ ...current, maintenanceLocation: abastecimento.name }));
    }
  }
  function selectFuelEquipment(field: "fleetNumber" | "plate", value: string) {
    const normalized = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const found = equipmentOptions.find((row) => field === "fleetNumber" ? row.fleetNumber === value : (row.plate || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === normalized);
    setForm((current) => ({ ...current, [field]: field === "plate" ? value.toUpperCase() : value, ...(found ? { fleetNumber: found.fleetNumber, plate: found.plate || "", driverName: found.operatorName || current.driverName } : {}) }));
    if (found) { const isC = /COMBOIO|\bCOMB[-\s]?\d/i.test(`${found.fleetNumber || ""} ${found.equipmentType || ""} ${found.description || ""}`); setForm((c) => ({ ...c, isConvoyCredit: isC })); setMessage(isC ? `Comboio ${found.fleetNumber} localizado. Marcado automaticamente como CrÃ©dito de Comboio (entrada para distribuir na frota).` : `Equipamento ${found.fleetNumber} localizado. Motorista preenchido automaticamente e liberado para alteraÃ§Ã£o.`); }
  }
  async function saveManual(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage(""); setMessageIsError(false); setErrors([]);
    const response = await offlineRequest("/api/fuel", { method: editingId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...form, id: editingId || undefined, companyId, source: "manual" }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) { setMessageIsError(true); setMessage(data.error || "NÃ£o foi possÃ­vel salvar."); setErrors(data.errors || []); return; }
    setMode(null); setForm(emptyFuel()); setEditingId("");
    if (data.queued) setMessage(data.message);
    else { setMessage(editingId ? "Abastecimento corrigido e concluÃ­do novamente." : "Abastecimento registrado com sucesso."); load(); }
  }
  function editFuel(row: any) {
    setEditingId(row.id); setForm({ entryDate: row.entryDate, rn: row.rn || "", fleetNumber: row.fleetNumber, plate: row.plate || "", station: row.station || "", maintenanceLocation: row.maintenanceLocation || "ABASTECIMENTO", driverName: row.driverName || "", product: row.product, productCode: row.productCode || "", liters: row.litersMilli / 1000, unitPrice: row.unitPriceMilli / 1000, total: row.totalCents / 100, kilometer: row.kilometer, hourmeter: row.hourmeter }); setMode("manual");
  }
  function checkFuelRequisition(value: string) {
    const requisition = value.trim();
    if (!requisition) return;
    const duplicate = entries.find((row) => String(row.rn || "").trim() === requisition && row.id !== editingId);
    if (duplicate) { setMessageIsError(true); setMessage(`A requisiÃ§Ã£o ${requisition} jÃ¡ foi lanÃ§ada no registro ${String(duplicate.systemNumber || 0).padStart(6, "0")}.`); }
  }
  async function downloadTemplate() {
    downloadStandardTemplate("/templates/modelo-abastecimento.xlsx", "1.CONTROLE_DE_ABASTECIMENTO.xlsx");
  }
  async function importFile(file?: File) {
    if (!file) return; setBusy(true); setMessage(""); setMessageIsError(false); setErrors([]);
    try {
      const XLSX = await import("xlsx");
      const book = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
      const preferred = book.SheetNames.find((name) => name.toUpperCase().includes("ABASTEC")) || book.SheetNames[0];
      const matrix = XLSX.utils.sheet_to_json<any[]>(book.Sheets[preferred], { header: 1, defval: "", raw: true });
      const headerIndex = matrix.findIndex((row) => row.some((value) => String(value).trim().toLowerCase() === "data") && row.some((value) => String(value).trim().toLowerCase() === "placa"));
      if (headerIndex < 0) throw new Error("CabeÃ§alho padrÃ£o nÃ£o encontrado. Baixe e use o modelo do sistema.");
      const headers = matrix[headerIndex].map((v) => String(v).trim());
      const pick = (row: any[], name: string) => row[headers.findIndex((h) => h.toLowerCase() === name.toLowerCase())];
      const dateValue = (value: any) => value instanceof Date ? value.toISOString().slice(0, 10) : String(value).includes("/") ? String(value).split("/").reverse().join("-") : String(value).slice(0, 10);
      const rows = matrix.slice(headerIndex + 1).filter((row) => row.some(Boolean)).map((row) => ({
        entryDate: dateValue(pick(row, "Data")), rn: String(pick(row, "RequisiÃ§Ã£o") || pick(row, "RN") || ""),
        fleetNumber: String(pick(row, "ID") || ""), plate: String(pick(row, "Placa") || ""),
        driverName: String(pick(row, "Motorista/Operador") || ""), station: String(pick(row, "Posto") || ""), maintenanceLocation: String(pick(row, "Local de manutenÃ§Ã£o") || "ABASTECIMENTO"),
        total: Number(pick(row, "Custo total R$") || 0), unitPrice: Number(pick(row, "PreÃ§o por litro") || 0),
        liters: Number(pick(row, "Litros abastecidos") || 0), product: String(pick(row, "Produto") || ""),
        kilometer: Number(pick(row, "Km Atual") || 0), hourmeter: Number(pick(row, "Horimetro Atual") || 0),
        productCode: String(pick(row, "CÃ³digo") || ""),
      }));
      const response = await offlineRequest("/api/fuel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, source: "spreadsheet", fileName: file.name, entries: rows }) });
      const data = await response.json();
      if (!response.ok) { setMessageIsError(true); setMessage(data.error || "ImportaÃ§Ã£o nÃ£o realizada."); setErrors(data.errors || []); }
      else { setMessage(`${data.imported} abastecimento(s) importado(s) com sucesso.`); setMode(null); load(); }
    } catch (error) { setMessageIsError(true); setMessage(error instanceof Error ? error.message : "Arquivo invÃ¡lido."); }
    setBusy(false);
  }
  async function updateInvoiceMeta(invoiceId: string, patch: { status?: string; fiscalLaunchNumber?: string }) { try { setBusy(true); const res = await offlineFetch("/api/invoices", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, invoiceId, action: "update_meta", ...patch }) }); const data = await res.json(); if (!res.ok) return setNotice(data.error || "Erro ao atualizar nota."); setInvoices((prev) => prev.map((it) => it.id === invoiceId ? { ...it, ...(patch.status !== undefined ? { status: data.status ?? patch.status } : {}), ...(patch.fiscalLaunchNumber !== undefined ? { fiscalLaunchNumber: data.fiscalLaunchNumber ?? patch.fiscalLaunchNumber } : {}) } : it)); setNotice("Nota fiscal atualizada."); } catch { setNotice("Erro ao atualizar nota."); } finally { setBusy(false); } } const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <button className="btn-primary" onClick={() => { setEditingId(""); setForm(emptyFuel()); setMode("manual"); }}><Plus size={17}/>Novo abastecimento</button>
        <button className="btn-secondary" onClick={() => setMode("import")}><Upload size={17}/>Importar planilha padrÃ£o</button>
        <button className="btn-secondary" onClick={downloadTemplate}><FileSpreadsheet size={17}/>Baixar planilha padrÃ£o</button>
      </div>
      {message && <div className={`rounded-xl border p-4 text-sm font-semibold ${messageIsError || errors.length ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>{message}{errors.slice(0, 8).map((e) => <div key={`${e.row}-${e.error}`} className="mt-1 font-normal">Linha {e.row}: {e.error}</div>)}</div>}
      {mode === "import" && <section className="panel p-5"><h3 className="font-bold">Importar abastecimentos</h3><p className="mt-1 text-sm text-slate-500">Aceita XLSX ou CSV no padrÃ£o do sistema. A importaÃ§Ã£o sÃ³ Ã© gravada se todas as linhas forem vÃ¡lidas.</p><label className="mt-4 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center"><Upload className="text-blue-700"/><span className="mt-2 font-semibold">Escolher planilha</span><span className="text-xs text-slate-500">ValidaÃ§Ã£o por frota/ID e/ou placa</span><input disabled={busy} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => importFile(e.target.files?.[0])}/></label><button className="btn-secondary mt-3" onClick={() => setMode(null)}>Cancelar</button></section>}
      {mode === "manual" && <form onSubmit={saveManual} className="panel p-5"><h3 className="font-bold">LanÃ§amento manual</h3><div className="mt-4 grid gap-4 md:grid-cols-4 xl:grid-cols-5">
        <FuelField label="NÂº do registro"><input readOnly className="input mt-1 bg-slate-100 font-semibold text-slate-500" value={editingId ? "Registro preservado" : "AutomÃ¡tico ao salvar"}/></FuelField>
        <FuelField label="Data"><input type="date" className="input mt-1" value={form.entryDate} onChange={(e) => change("entryDate", e.target.value)}/></FuelField>

        <FuelField label="RequisiÃ§Ã£o"><input className="input mt-1" value={form.rn} onChange={(e) => { change("rn", e.target.value); setMessage(""); setMessageIsError(false); }} onBlur={(e) => checkFuelRequisition(e.target.value)}/><span className="mt-1 block text-xs font-normal text-slate-500">NÃºmero do bloco encaminhado ao posto.</span></FuelField>

        <FuelField label="Frota / ID"><input list="fuel-fleet-options" className="input mt-1" value={form.fleetNumber} onChange={(e) => selectFuelEquipment("fleetNumber", e.target.value)} placeholder="Digite ou selecione"/><datalist id="fuel-fleet-options">{equipmentOptions.map((row) => <option key={row.id} value={row.fleetNumber}>{row.plate || "Sem placa"} â€¢ {row.description}</option>)}</datalist></FuelField>

        <FuelField label="Placa"><input list="fuel-plate-options" className="input mt-1 uppercase" value={form.plate} onChange={(e) => selectFuelEquipment("plate", e.target.value)} placeholder="Digite ou selecione"/><datalist id="fuel-plate-options">{equipmentOptions.filter((row) => row.plate).map((row) => <option key={row.id} value={row.plate || ""}>{row.fleetNumber} â€¢ {row.description}</option>)}</datalist></FuelField>

        <FuelField label="Motorista / operador"><input list="fuel-professional-options" className="input mt-1" value={form.driverName} onChange={(e) => change("driverName", e.target.value)} placeholder="Digite ou selecione"/><datalist id="fuel-professional-options">{fuelProfessionals.map((row) => <option key={row.id} value={row.name}>{row.code || "Profissional cadastrado"}</option>)}</datalist><span className="mt-1 block text-xs font-normal text-slate-500">Preenchido pelo equipamento, mas pode ser alterado pela lista.</span></FuelField>

        <FuelField label="Posto / fornecedor"><input list="fuel-supplier-options" className="input mt-1" value={form.station} onChange={(e) => change("station", e.target.value)} placeholder="Digite ou selecione"/><datalist id="fuel-supplier-options">{fuelSuppliers.map((row) => <option key={row.id} value={row.name}>{row.taxId || "Fornecedor cadastrado"}</option>)}</datalist></FuelField>

        <FuelField label="Local de manutenÃ§Ã£o"><select required className="input mt-1" value={form.maintenanceLocation} onChange={(e) => change("maintenanceLocation", e.target.value)}><option value="">Selecione</option>{fuelMaintenanceLocations.map((row) => <option key={row.id} value={row.name}>{row.name}{row.description ? ` â€¢ ${row.description}` : ""}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">Usa o cadastro existente de Locais de manutenÃ§Ã£o.</span></FuelField>

        <FuelField label="Produto"><select className="input mt-1" value={form.product} onChange={(e) => change("product", e.target.value)}><option>Ã“LEO DIESEL S10</option><option>Ã“LEO DIESEL S500</option><option>GASOLINA</option><option>ARLA 32</option></select></FuelField>

        <FuelField label="CÃ³digo"><input className="input mt-1" value={form.productCode} onChange={(e) => change("productCode", e.target.value)}/></FuelField>

        <FuelField label="Litros"><input required min="0.001" step="0.001" type="number" className="input mt-1" value={form.liters} onChange={(e) => change("liters", Number(e.target.value))}/></FuelField>

        <FuelField label="PreÃ§o por litro"><input required min="0.001" step="0.001" type="number" className="input mt-1" value={form.unitPrice} onChange={(e) => change("unitPrice", Number(e.target.value))}/></FuelField>

        <FuelField label="Valor total"><input readOnly type="text" className="input mt-1 bg-slate-50 font-semibold" value={new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(form.total || 0))}/></FuelField>

        <FuelField label="KM atual"><input min="0" type="number" className="input mt-1" value={form.kilometer ?? ""} onChange={(e) => change("kilometer", e.target.value ? Number(e.target.value) : null)}/></FuelField>

        <FuelField label="HorÃ­metro atual"><input min="0" type="number" className="input mt-1" value={form.hourmeter ?? ""} onChange={(e) => change("hourmeter", e.target.value ? Number(e.target.value) : null)}/></FuelField>
        <div className="md:col-span-3"><button type="button" onClick={() => setForm((c) => ({ ...c, isConvoyCredit: !c.isConvoyCredit }))} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${form.isConvoyCredit ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"}`}><span>â›½ {form.isConvoyCredit ? "âœ“ CrÃ©dito de Comboio ATIVO â€” este volume entrarÃ¡ no saldo do comboio para distribuir na frota (sem duplicar custo)" : "Marcar como CrÃ©dito de Comboio (entrada no tanque do comboio para distribuiÃ§Ã£o na frota)"}</span><span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold shadow-sm">{form.isConvoyCredit ? "CrÃ©dito Sim" : "Marcar CrÃ©dito"}</span></button></div>

      </div><div className="mt-5 flex gap-2"><button disabled={busy || !companyId} className="btn-primary">{busy ? "Salvando..." : "Salvar abastecimento"}</button><button type="button" className="btn-secondary" onClick={() => setMode(null)}>Cancelar</button></div></form>}
      
          <section className="panel overflow-hidden"><div className="panel-head"><div><h3>HistÃ³rico de abastecimentos</h3><p>Consulta rÃ¡pida dos lanÃ§amentos que alimentam a apropriaÃ§Ã£o.</p></div></div><div className="overflow-x-auto"><table className="min-w-[1050px]"><thead><tr><th>NÂº registro</th><th>RequisiÃ§Ã£o</th><th>Data</th><th>NÂº ID</th><th>Placa</th><th>Litros</th><th>Total</th><th>Status</th><th>NÂº LanÃ§amento Fiscal</th><th>AÃ§Ãµes</th></tr></thead><tbody>{entries.length ? entries.map((e) => <tr key={e.id}><td className="font-bold text-blue-800">{String(e.systemNumber || "â€”").padStart(6, "0")}</td><td>{e.rn || "â€”"}</td><td>{e.entryDate?.split("-").reverse().join("/")}</td><td className="font-semibold">{e.fleetNumber}</td><td>{e.plate || "Sem placa"}</td><td>{(e.litersMilli / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} L</td><td className="font-semibold">{money(e.totalCents)}</td><td><Badge tone={e.status === "draft" ? "amber" : "green"}>{e.status === "draft" ? "Reaberto" : "ConcluÃ­do"}</Badge></td><td><div className="flex flex-wrap gap-2"><button onClick={() => editFuel(e)} className="row-action"><Pencil size={14}/>Alterar</button>{e.status !== "draft" && <ReopenRequestButton companyId={companyId} module="fuel" entityType="fuel_entry" entityId={e.id} label={`Abastecimento ${e.fleetNumber} â€¢ ${e.entryDate}`} snapshot={e} onSent={setMessage}/>}<DeletionRequestButton companyId={companyId} module="fuel" entityType="fuel_entry" entityId={e.id} label={`Abastecimento ${e.fleetNumber} â€¢ ${e.entryDate}`} snapshot={e} onSent={(text) => { setMessage(text); load(); }}/></div></td></tr>) : <tr><td colSpan={9} className="py-10 text-center text-slate-500">Nenhum abastecimento registrado nesta empresa.</td></tr>}</tbody></table></div></section>
    </div>
  );
}

function FuelField({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm font-semibold">{label}{children}</label>;
}

function InvoicePage() {
  const today = new Date().toISOString().slice(0, 10);
  const emptyHeader = { invoiceNumber: "", series: "", documentModel: "55", issueDate: today, entryDate: today, dueDate: "", purchaseOrder: "", costCenter: "", supplierId: "", supplierName: "", accessKey: "", observation: "", pickedUp: false, stockUpdated: false };
  const [mode, setMode] = useState<"list" | "form">("list");
  const [nfSubTab, setNfSubTab] = useState<"notas" | "credito" | "comboio">("notas");
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [invoices, setInvoices] = useState<any[]>([]);
  const [invoiceSearch, setInvoiceSearch] = useState(""); const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<string[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [quotations, setQuotations] = useState<any[]>([]);
  const [showQuotation, setShowQuotation] = useState(false);
  const [equipmentOptions, setEquipmentOptions] = useState<any[]>([]); const [costCenterOptions, setCostCenterOptions] = useState<any[]>([]); const [maintenanceStatuses, setMaintenanceStatuses] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [productSummary, setProductSummary] = useState<any>(null);
  const [header, setHeader] = useState(emptyHeader);
  const [selectedOrderId, setSelectedOrderId] = useState(""); 
  const [items, setItems] = useState<any[]>([]);
  const [item, setItem] = useState({ productId: "", description: "", category: "PeÃ§as de manutenÃ§Ã£o", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unitPrice: 0, equipmentId: "", ncm: "", cfop: "", cst: "", freight: 0, discount: 0, ipi: 0, icms: 0, cbs: 0, ibs: 0, stockEntry: false });
  const [payments, setPayments] = useState([{ amount: 0, dueDate: "", paymentMethod: "Boleto" }]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState("");
  const total = items.reduce((sum, row) => sum + Number(row.quantity) * Number(row.unitPrice) - Number(row.discount || 0) + Number(row.freight || 0) + Number(row.ipi || 0), 0);
  async function load(id = companyId) {
    if (!id) return;
    const [listResponse, optionsResponse] = await Promise.all([fetch(`/api/invoices?companyId=${encodeURIComponent(id)}`), fetch(`/api/invoices?companyId=${encodeURIComponent(id)}&options=1`)]);
    const list = await listResponse.json(), options = await optionsResponse.json();
    if (listResponse.ok) setInvoices(list.invoices || []); else setNotice(list.error || "NÃ£o foi possÃ­vel carregar as notas.");
    if (optionsResponse.ok) { setSuppliers(options.suppliers || []); setOrders(options.orders || []); setEquipmentOptions(options.equipment || []); setProducts(options.products || []); } try { const ccRes = await fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=centro_custo`); const ccData = await ccRes.json(); if (ccRes.ok) setCostCenterOptions((ccData.records || []).filter((r: any) => r.active !== false)); const stRes = await fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=status_manutencao`); const stData = await stRes.json(); if (stRes.ok) setMaintenanceStatuses((stData.records || []).filter((r: any) => r.active !== false)); } catch {}
  }
  useEffect(() => { Promise.all([fetch("/api/companies").then((r) => r.ok ? r.json() : { companies: [] }).catch(() => ({ companies: [] })), fetch("/api/auth/me").then((r) => r.ok ? r.json() : null).catch(() => null)]).then(([data, me]) => { const rows = data.companies || []; const fallbackId = me?.user?.companyId || me?.companyId || ""; if (rows.length) { setCompanies(rows); const chosen = rows.find((c: any) => c.id === fallbackId) || rows[0]; setCompanyId(chosen.id); load(chosen.id); } else if (fallbackId) { setCompanies([{ id: fallbackId, tradeName: me?.user?.companyName || "Empresa vinculada" }]); setCompanyId(fallbackId); load(fallbackId); } else { setNotice("NÃ£o foi possÃ­vel carregar as empresas do usuÃ¡rio."); } }); }, []);
  async function selectOrder(orderId: string) {
    setSelectedOrderId(orderId); if (!orderId) return;
    const response = await fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&orderId=${encodeURIComponent(orderId)}`), data = await response.json();
    if (!response.ok) return setNotice(data.error || "NÃ£o foi possÃ­vel carregar os itens da O.S.");
    const matchedAsset = equipmentOptions.find((e) => e.id === data.order?.equipmentId); const pulledCc = data.order?.costCenter || matchedAsset?.costCenter || ""; if (pulledCc) setHeader((current) => ({ ...current, costCenter: pulledCc })); setItems(data.items || []); setNotice(`${data.items?.length || 0} item(ns) carregado(s) da O.S. ${data.order.orderNumber}.${pulledCc ? ` Centro de custo ${pulledCc} preenchido.` : ""} Confira os preÃ§os e impostos.`);
  }
  async function selectProduct(productId: string) {
    const product = products.find((row) => row.id === productId);
    setItem((current) => ({ ...current, productId, description: product?.name || "", category: product?.category || current.category }));
    if (!productId) return setProductSummary(null);
    const response = await fetch(`/api/products?companyId=${encodeURIComponent(companyId)}&productId=${encodeURIComponent(productId)}`);
    const data = await response.json();
    setProductSummary(response.ok ? data.summary : null);
  }
  function addItem(event: React.FormEvent) {
    event.preventDefault(); if (!item.description.trim() || item.quantity <= 0) return setNotice("Informe o produto/serviÃ§o e a quantidade.");
    const asset = equipmentOptions.find((row) => row.id === item.equipmentId);
    setItems((rows) => [...rows, { ...item, id: crypto.randomUUID(), equipmentLabel: asset ? `${asset.fleetNumber} â€¢ ${asset.plate || "Sem placa"}` : "Despesa geral da obra", maintenanceOrderId: selectedOrderId || null, orderNumber: orders.find((row) => row.id === selectedOrderId)?.orderNumber || "" }]);
    setItem((current) => ({ ...current, productId: "", description: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unitPrice: 0, freight: 0, discount: 0, ipi: 0, icms: 0, cbs: 0, ibs: 0, stockEntry: false }));
    setProductSummary(null);
  }
  function updatePayment(index: number, key: string, value: string | number) { setPayments((rows) => rows.map((row, i) => i === index ? { ...row, [key]: value } : row)); }
  async function editInvoice(invoiceId: string) {
    setBusy(true); setNotice("Carregando nota fiscal...");
    const response = await fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(invoiceId)}`), data = await response.json();
    setBusy(false); if (!response.ok) return setNotice(data.error || "NÃ£o foi possÃ­vel carregar a nota fiscal.");
    setEditingInvoiceId(invoiceId);
    setHeader({ ...emptyHeader, ...data.invoice, supplierId: data.invoice.supplierId || "", supplierName: data.invoice.supplierName || "" });
    setItems(data.items || []); setPayments(data.payments?.length ? data.payments : [{ amount: 0, dueDate: "", paymentMethod: "Boleto" }]); setSelectedOrderId(data.invoice.maintenanceOrderId || ""); setMode("form"); setNotice("Nota fiscal aberta para alteraÃ§Ã£o. Confira os dados e salve.");
  }
  async function generateInvoiceForm(invoice: any, automatic = false) {
    setBusy(true); setNotice(automatic ? "Nota fiscal salva. Gerando a FATURA para impressÃ£o..." : "Gerando a FATURA bilÃ­ngue no modelo padrÃ£o...");
    try {
      const [templateResponse, detailResponse] = await Promise.all([fetch("/templates/modelo-fatura-nota-fiscal.xlsx"), fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(invoice.id)}`)]);
      if (!templateResponse.ok) throw new Error("O modelo padrÃ£o da ficha nÃ£o foi encontrado.");
      const detail: any = await detailResponse.json();
      if (!detailResponse.ok) throw new Error(detail.error || "NÃ£o foi possÃ­vel carregar a nota fiscal.");
      
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const sheet = workbook.worksheets[0]; const itemsArr = Array.isArray(detail.items) ? detail.items : []; const itemsTotalCents = itemsArr.reduce((sum: number, it: any) => sum + Number(it.totalCents || Math.round((Number(it.quantity || 0) * Number(it.unitPrice ?? (Number(it.unitPriceCents || 0) / 100)) - Number(it.discount || 0) + Number(it.freight || 0) + Number(it.ipi || 0)) * 100)), 0); const totalCents = Number(detail.invoice.totalCents || invoice?.totalCents || 0) > 0 ? Number(detail.invoice.totalCents || invoice?.totalCents) : itemsTotalCents; const sumTax = (k: string) => { const fromInv = Number(detail.invoice?.[k] ?? invoice?.[k] ?? 0); if (fromInv > 0) return fromInv; const fromInvCents = Number(detail.invoice?.[k + "Cents"] ?? invoice?.[k + "Cents"] ?? 0); if (fromInvCents > 0) return fromInvCents / 100; return itemsArr.reduce((acc: number, it: any) => acc + Number(it?.[k] ?? (Number(it?.[k + "Cents"] || 0) / 100)), 0); }; const pisVal = sumTax("pis"), cofinsVal = sumTax("cofins"), inssVal = sumTax("inss"), irrfVal = sumTax("irrf") || sumTax("irrl"), csllVal = sumTax("csll"), issVal = sumTax("iss"), icmsVal = sumTax("icms"); const withheldCents = Math.round((pisVal + cofinsVal + inssVal + irrfVal + csllVal + issVal + icmsVal) * 100); const netCents = Math.max(0, totalCents - withheldCents); const issue = String(detail.invoice.issueDate || invoice?.issueDate || "").split("-"); if (issue.length === 3 && issue[0]) { sheet.getCell("N3").value = `${issue[0]}å¹´ ${issue[1]}æœˆ ${issue[2]}æ—¥` + "\n" + `${issue[2]} de ${issue[1]} de ${issue[0]}`; sheet.getCell("N3").alignment = { horizontal: "center", vertical: "middle", wrapText: true }; } const supObj = (Array.isArray(suppliers) ? suppliers : []).find((s: any) => s.id === detail.invoice.supplierId || String(s.name || "").trim().toUpperCase() === String(detail.invoice.supplierName || "").trim().toUpperCase()); let parsedCnpj = ""; try { if (supObj?.description && String(supObj.description).startsWith("{")) { const dObj = JSON.parse(supObj.description); parsedCnpj = dObj.cnpj || dObj.taxId || dObj.document || ""; } } catch {} const cnpjVal = detail.invoice.supplierCnpj || supObj?.taxId || supObj?.cnpj || parsedCnpj || ""; const todayNow = new Date(); const tY = todayNow.getFullYear(); const tM = String(todayNow.getMonth() + 1).padStart(2, "0"); const tD = String(todayNow.getDate()).padStart(2, "0"); sheet.getCell("N3").value = `${tY}å¹´ ${tM}æœˆ ${tD}æ—¥\n${tD} de ${tM} de ${tY}`; sheet.getCell("N3").alignment = { horizontal: "center", vertical: "middle", wrapText: true }; const obsVal = String(detail.invoice.observation || invoice?.observation || "").replace(/\s*\[LF:[^\]]*\]/g, "").trim(); const itemsDesc = [...new Set(itemsArr.map((it: any) => String(it.description || "").trim()).filter(Boolean))].join(" / "); const serviceDesc = obsVal || itemsDesc; sheet.getCell("D4").value = [String(detail.invoice.supplierName || invoice?.supplierName || "").trim(), cnpjVal ? `CNPJ: ${cnpjVal}` : "", serviceDesc].filter(Boolean).join(" â€” "); sheet.getCell("D4").alignment = { horizontal: "left", vertical: "middle", wrapText: true }; const eqIds = [...new Set([detail.invoice.equipmentId, ...itemsArr.map((it: any) => it.equipmentId)].filter(Boolean))]; const eqLabels = eqIds.map((eid: any) => { const eq = (Array.isArray(equipmentOptions) ? equipmentOptions : []).find((e: any) => e.id === eid); return eq ? `${eq.plate || eq.fleetNumber || ""}${eq.plate && eq.fleetNumber ? ` (${eq.fleetNumber})` : ""}`.trim() : ""; }).filter(Boolean); const lineNote = eqLabels.length ? `Placa: ${eqLabels.join(", ")}` : serviceDesc; sheet.getCell("B7").value = `NF ${detail.invoice.invoiceNumber}${lineNote ? ` â€¢ ${lineNote}` : ""}`; sheet.getCell("B7").alignment = { horizontal: "left", vertical: "middle", wrapText: true }; sheet.getCell("E7").value = 1; sheet.getCell("F7").value = totalCents / 100; const taxCols: Array<[string, number]> = [["G", pisVal], ["H", cofinsVal], ["I", inssVal], ["J", irrfVal], ["K", csllVal], ["L", issVal], ["M", icmsVal]]; taxCols.forEach(([col, val]) => { if (val > 0) { sheet.getCell(`${col}7`).value = val; sheet.getCell(`${col}13`).value = val; sheet.getCell(`${col}7`).numFmt = "#,##0.00"; sheet.getCell(`${col}13`).numFmt = "#,##0.00"; } }); sheet.getCell("N7").value = netCents / 100; sheet.getCell("F13").value = totalCents / 100; sheet.getCell("N13").value = netCents / 100; ["F7", "N7", "F13", "N13"].forEach((addr) => { sheet.getCell(addr).numFmt = "#,##0.00"; }); sheet.getCell("D14").value = chineseUppercaseMoney(netCents); sheet.getCell("D14").alignment = { horizontal: "left", vertical: "middle", wrapText: true }; sheet.getCell("O7").value = obsVal; const output = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(output)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = `FATURA_NF_${detail.invoice.invoiceNumber}.xlsx`; link.click(); URL.revokeObjectURL(url);
      setNotice(`FATURA da NF ${detail.invoice.invoiceNumber} gerada no modelo padrÃ£o e pronta para impressÃ£o e assinatura.`);
      return true;
    } catch (error) { setNotice(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel gerar a FATURA."); return false; }
    finally { setBusy(false); }
  }
  async function generateGroupedInvoiceForm() {
    const selectedRows = invoices.filter((r: any) => selectedInvoiceIds.includes(r.id));
    if (selectedRows.length < 2) return setNotice("Selecione pelo menos 2 notas fiscais do mesmo fornecedor para emitir uma fatura agrupada.");
    const firstSupplier = String(selectedRows[0].supplierName || "").trim().toLowerCase();
    const sameSupplier = selectedRows.every((r: any) => String(r.supplierName || "").trim().toLowerCase() === firstSupplier);
    if (!sameSupplier) return setNotice("Selecione apenas notas fiscais do MESMO fornecedor para agrupar em uma Ãºnica fatura.");
    setBusy(true);
    setNotice(`Gerando FATURA agrupada com ${selectedRows.length} notas fiscais...`);
    try {
      const [templateResponse, ...detailResponses] = await Promise.all([
        fetch("/templates/modelo-fatura-nota-fiscal.xlsx"),
        ...selectedRows.map((r: any) => fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(r.id)}`)),
      ]);
      if (!templateResponse.ok) throw new Error("O modelo padrÃ£o da ficha nÃ£o foi encontrado.");
      const details = await Promise.all(detailResponses.map((r) => r.json()));
      const ExcelJS = (await import("exceljs")).default;
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const sheet = workbook.worksheets[0];
      const base = details[0].invoice || selectedRows[0];
      const nfNumbers = details.map((d: any) => d.invoice?.invoiceNumber).filter(Boolean).join(", ");
      const dates = details.map((d: any) => String(d.invoice?.issueDate || "").split("-").reverse().join("/")).filter(Boolean).join(", ");
      let totalCents = 0, pisVal = 0, cofinsVal = 0, inssVal = 0, irrfVal = 0, csllVal = 0, issVal = 0, icmsVal = 0;
      const qLabels: string[] = [];
      for (const d of details) {
        const inv = d.invoice || {};
        totalCents += Number(inv.totalCents || 0);
        pisVal += Number(inv.pisCents || 0) / 100;
        cofinsVal += Number(inv.cofinsCents || 0) / 100;
        inssVal += Number(inv.inssCents || 0) / 100;
        irrfVal += Number(inv.irrfCents || 0) / 100;
        csllVal += Number(inv.csllCents || 0) / 100;
        issVal += Number(inv.issCents || 0) / 100;
        icmsVal += Number(inv.icmsCents || 0) / 100;
        for (const it of (d.items || [])) {
          if (it.description) qLabels.push(`${it.description} (NF ${inv.invoiceNumber})`);
        }
      }
      const totalTaxes = pisVal + cofinsVal + inssVal + irrfVal + csllVal + issVal + icmsVal;
      const netCents = Math.max(0, totalCents - Math.round(totalTaxes * 100));
      sheet.getCell("B7").value = `NFs ${nfNumbers} (EmissÃµes: ${dates}) - ${qLabels.slice(0, 6).join("; ")}`;
      sheet.getCell("B7").alignment = { horizontal: "left", vertical: "middle", wrapText: true };
      sheet.getCell("E7").value = selectedRows.length;
      sheet.getCell("F7").value = totalCents / 100;
      const taxCols: Array<[string, number]> = [["G", pisVal], ["H", cofinsVal], ["I", inssVal], ["J", irrfVal], ["K", csllVal], ["L", issVal], ["M", icmsVal]];
      taxCols.forEach(([col, val]) => { if (val > 0) { sheet.getCell(`${col}7`).value = val; sheet.getCell(`${col}13`).value = val; sheet.getCell(`${col}7`).numFmt = "#,##0.00"; sheet.getCell(`${col}13`).numFmt = "#,##0.00"; } });
      sheet.getCell("N7").value = netCents / 100;
      sheet.getCell("F13").value = totalCents / 100;
      sheet.getCell("N13").value = netCents / 100;
      ["F7", "N7", "F13", "N13"].forEach((addr) => { sheet.getCell(addr).numFmt = "#,##0.00"; });
      sheet.getCell("O7").value = `Fatura agrupada (${selectedRows.length} NFs) - Fornecedor: ${base.supplierName || ""}`;
      const output = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(output)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = `FATURA_AGRUPADA_${String(base.supplierName || "FORNECEDOR").replace(/[^a-zA-Z0-9]/g, "_")}_${selectedRows.length}NFs.xlsx`; link.click(); URL.revokeObjectURL(url);
      setNotice(`FATURA agrupada das NFs (${nfNumbers}) gerada com sucesso! Total: R$ ${(totalCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel gerar a FATURA agrupada.");
    } finally {
      setBusy(false);
    }
  }
  async function saveInvoice() {
    setBusy(true); setNotice("");
    const response = await offlineRequest("/api/invoices", { method: editingInvoiceId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, invoiceId: editingInvoiceId || undefined, action: editingInvoiceId ? "update" : undefined, ...header, maintenanceOrderId: selectedOrderId || null, payments, items }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setNotice(data.error || "NÃ£o foi possÃ­vel salvar a nota fiscal.");
    setNotice(data.queued ? data.message : `Nota fiscal salva e enviada para conferÃªncia. Total: ${(data.totalCents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);
    if (!data.queued) {
      const savedInvoice = { id: data.id, invoiceNumber: header.invoiceNumber };
      setHeader(emptyHeader); setItems([]); setPayments([{ amount: 0, dueDate: "", paymentMethod: "Boleto" }]); setSelectedOrderId(""); setEditingInvoiceId("");
      await load(); setMode("list");
      await generateInvoiceForm(savedInvoice, true);
    }
  }
  async function updateInvoiceMeta(invoiceId: string, patch: { status?: string; fiscalLaunchNumber?: string }) { try { setBusy(true); const res = await offlineFetch("/api/invoices", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, invoiceId, action: "update_meta", ...patch }) }); const data = await res.json(); if (!res.ok) return setNotice(data.error || "Erro ao atualizar nota."); setInvoices((prev) => prev.map((it) => it.id === invoiceId ? { ...it, ...(patch.status !== undefined ? { status: data.status ?? patch.status } : {}), ...(patch.fiscalLaunchNumber !== undefined ? { fiscalLaunchNumber: data.fiscalLaunchNumber ?? patch.fiscalLaunchNumber } : {}) } : it)); setNotice("Nota fiscal atualizada."); } catch { setNotice("Erro ao atualizar nota."); } finally { setBusy(false); } } const money = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const filteredInvoices = invoices.filter((row) => `${row.invoiceNumber || ""} ${row.supplierName || ""} ${row.costCenter || ""} ${row.purchaseOrder || ""} ${row.issueDate || ""} ${row.entryDate || ""}`.toLowerCase().includes(invoiceSearch.toLowerCase()));
  return <div className="space-y-5">
    <FuelCreditNotesManager companyId={companyId} suppliers={suppliers} activeTab={nfSubTab} onTabChange={setNfSubTab} />
    <div className="flex flex-wrap items-end justify-between gap-3"><div className="flex flex-wrap gap-2"><button type="button" onClick={() => { setMode("list"); setEditingInvoiceId(""); }} className={mode === "list" ? "btn-primary" : "btn-secondary"}>Notas registradas</button><button type="button" onClick={() => { setEditingInvoiceId(""); setHeader(emptyHeader); setItems([]); setPayments([{ amount: 0, dueDate: "", paymentMethod: "Boleto" }]); setMode("form"); }} className={mode === "form" ? "btn-primary" : "btn-secondary"}><Plus size={17}/>Entrada de nota fiscal</button><button onClick={() => downloadStandardTemplate("/templates/modelo-fatura-nota-fiscal.xlsx", "3.MODELO DE ANEXO PARA FATURAS E NOTAS FISCAIS.xlsx")} className="btn-secondary"><Download size={17}/>Baixar modelo padrÃ£o</button></div><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); load(e.target.value); }}><option value="">Selecione</option>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">Origem: Central administrativa â†’ Empresas</span></label></div>
    {notice && <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm font-semibold text-blue-900">{notice}</div>}
    {mode === "list" ? <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Localizador de notas fiscais lanÃ§adas</h3><p>{filteredInvoices.length} de {invoices.length} registro(s) na empresa selecionada. ApÃ³s cada lanÃ§amento, a FATURA Ã© gerada automaticamente para assinatura.</p></div><label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"><Search size={16} className="text-slate-400"/><input className="w-72 max-w-full bg-transparent text-sm outline-none" value={invoiceSearch} onChange={(e) => setInvoiceSearch(e.target.value)} placeholder="NF, fornecedor, centro de custo ou pedido"/></label></div><div className="overflow-x-auto"><table><thead><tr><th className="w-8"><input type="checkbox" checked={filteredInvoices.length > 0 && filteredInvoices.every((r: any) => selectedInvoiceIds.includes(r.id))} onChange={(e) => setSelectedInvoiceIds(e.target.checked ? filteredInvoices.map((r: any) => r.id) : [])} title="Selecionar todas"/></th><th>NF</th><th>EmissÃ£o</th><th>Fornecedor</th><th>Centro de custo</th><th>Pedido</th><th>Total</th><th>Status</th><th>NÂº LanÃ§amento Fiscal</th><th>AÃ§Ãµes</th></tr></thead><tbody>{filteredInvoices.map((row) => <tr key={row.id}><td className="font-bold">{row.invoiceNumber}</td><td>{row.issueDate?.split("-").reverse().join("/")}</td><td>{row.supplierName}</td><td>{row.costCenter}</td><td>{row.purchaseOrder || "â€”"}</td><td className="font-semibold">{money(Number(row.totalCents || 0))}</td><td><select className="input min-w-[165px] py-1 text-xs" value={row.status || "pending_review"} disabled={busy} onChange={(e) => updateInvoiceMeta(row.id, { status: e.target.value })}><option value="pending_review">Aguardando conferÃªncia</option><option value="approved">Aprovada</option><option value="cancelled">Cancelada</option>{maintenanceStatuses.map((st: any) => <option key={st.id} value={st.name}>{st.name}</option>)}{row.status && !["pending_review","approved","cancelled",...maintenanceStatuses.map((s:any)=>s.name)].includes(row.status) ? <option value={row.status}>{row.status}</option> : null}</select></td><td><input className="input w-36 py-1 text-xs" defaultValue={row.fiscalLaunchNumber || ""} placeholder="NÂº lanÃ§amento" onBlur={(e) => { if ((e.target.value || "").trim() !== (row.fiscalLaunchNumber || "")) updateInvoiceMeta(row.id, { fiscalLaunchNumber: e.target.value.trim() }); }} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} /></td><td><div className="flex flex-wrap gap-2"><button onClick={() => generateInvoiceForm(row)} disabled={busy} className="row-action"><FileSpreadsheet size={14}/>Imprimir FATURA</button><button onClick={() => editInvoice(row.id)} className="row-action"><Pencil size={14}/>Editar</button><DeletionRequestButton companyId={companyId} module="invoices" entityType="fiscal_invoice" entityId={row.id} label={`NF ${row.invoiceNumber} â€¢ ${row.supplierName}`} snapshot={row} onSent={setNotice}/></div></td></tr>)}{!filteredInvoices.length && <tr><td colSpan={9} className="py-10 text-center text-slate-500">{invoices.length ? "Nenhuma nota encontrada com este filtro." : "Nenhuma nota fiscal registrada."}</td></tr>}</tbody></table></div></section> : <section className="panel overflow-hidden">
      <div className="panel-head"><div><h3>{editingInvoiceId ? "Alterar Nota Fiscal de Entrada" : "Cadastro de Nota Fiscal de Entrada"}</h3><p>{editingInvoiceId ? "Edite os dados, itens e parcelas da nota fiscal." : "Dados da NFe, itens, O.S. e parcelamento."}</p></div><div className="text-right"><div className="text-xs text-slate-500">Total NFe</div><div className="text-xl font-black">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div></div>
      <div className="grid gap-3 border-b border-slate-200 p-5 md:grid-cols-4"><FuelField label="NÃºmero"><input required className="input mt-1" value={header.invoiceNumber} onChange={(e) => setHeader({ ...header, invoiceNumber: e.target.value })}/></FuelField>
<FuelField label="SÃ©rie"><input className="input mt-1" value={header.series} onChange={(e) => setHeader({ ...header, series: e.target.value })}/></FuelField>
<FuelField label="Modelo"><input className="input mt-1" value={header.documentModel} onChange={(e) => setHeader({ ...header, documentModel: e.target.value })}/></FuelField>
<FuelField label="Data de emissÃ£o"><input type="date" className="input mt-1" value={header.issueDate} onChange={(e) => setHeader({ ...header, issueDate: e.target.value })}/></FuelField>
<FuelField label="Data de entrada"><input type="date" className="input mt-1" value={header.entryDate} onChange={(e) => setHeader({ ...header, entryDate: e.target.value })}/></FuelField>
<FuelField label="NÂº pedido / requisiÃ§Ã£o"><input className="input mt-1" value={header.purchaseOrder} onChange={(e) => setHeader({ ...header, purchaseOrder: e.target.value })}/></FuelField>
<FuelField label="Fornecedor (RazÃ£o Social)"><input list="invoice-suppliers" required className="input mt-1" value={header.supplierName} onChange={(e) => { const supplier = suppliers.find((row) => row.name === e.target.value); setHeader({ ...header, supplierName: e.target.value, supplierId: supplier?.id || "" }); }}/><datalist id="invoice-suppliers">{suppliers.map((row) => <option key={row.id} value={row.name}/>)}</datalist></FuelField>
<FuelField label="Centro de custo"><input required list="invoice-cost-centers" className="input mt-1" value={header.costCenter} onChange={(e) => setHeader({ ...header, costCenter: e.target.value })} placeholder="Selecione ou digite o centro de custo"/><datalist id="invoice-cost-centers">{(Array.isArray(costCenterOptions) ? costCenterOptions : []).map((cc: any) => <option key={cc.id} value={cc.code ? `${cc.code} - ${cc.name}` : cc.name}/>)}</datalist></FuelField>
<FuelField label="Vencimento"><input type="date" className="input mt-1" value={header.dueDate} onChange={(e) => setHeader({ ...header, dueDate: e.target.value })}/></FuelField>
<FuelField label="NÂº da O.S."><select className="input mt-1" value={selectedOrderId} onChange={(e) => selectOrder(e.target.value)}><option value="">Sem O.S. / lanÃ§amento direto</option>{orders.map((row) => <option key={row.id} value={row.id}>{row.orderNumber} â€¢ {row.fleetNumber} â€¢ {row.plate || "Sem placa"}</option>)}</select></FuelField>
<FuelField label="Chave de acesso NF-e"><input className="input mt-1" maxLength={44} value={header.accessKey} onChange={(e) => setHeader({ ...header, accessKey: e.target.value.replace(/\D/g, "") })} placeholder="44 dÃ­gitos"/></FuelField>
<FuelField label="ObservaÃ§Ã£o"><input className="input mt-1" value={header.observation} onChange={(e) => setHeader({ ...header, observation: e.target.value })}/></FuelField>
<div className="flex items-end gap-4 pb-2"><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={header.pickedUp} onChange={(e) => setHeader({ ...header, pickedUp: e.target.checked })}/>Retirada</label><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={header.stockUpdated} onChange={(e) => setHeader({ ...header, stockUpdated: e.target.checked })}/>Atualizar estoque</label></div></div>
      <div className="border-b border-blue-200 bg-blue-50 px-5 py-3 text-sm text-blue-900"><strong>Itens da O.S.:</strong> ao escolher uma ordem de compra e serviÃ§os, os itens cadastrados nela sÃ£o carregados automaticamente.</div>
      <form onSubmit={addItem} className="grid gap-3 border-b border-slate-200 bg-slate-50 p-4 md:grid-cols-4 xl:grid-cols-6"><FuelField label="Produto / serviÃ§o (digite cÃ³digo ou nome)"><input list="invoice-products" className="input mt-1" value={item.description} onChange={(e) => { const v = e.target.value; const list = Array.isArray(products) ? products : []; const matched = list.find((p) => `${p.code} â€¢ ${p.name}` === v || String(p.code || "").trim() === v.trim() || String(p.name || "").trim().toLowerCase() === v.trim().toLowerCase()); if (matched) selectProduct(matched.id); else setItem((cur) => ({ ...cur, productId: "", description: v })); }} placeholder="Digite cÃ³digo ou nome do produto"/><datalist id="invoice-products">{(Array.isArray(products) ? products : []).map((row) => <option key={row.id} value={`${row.code} â€¢ ${row.name}`}/>)}</datalist></FuelField>
<FuelField label="DescriÃ§Ã£o"><input required className="input mt-1" value={item.description} onChange={(e) => setItem({ ...item, description: e.target.value })}/></FuelField>
<FuelField label="Categoria"><input required list="invoice-categories" className="input mt-1" value={item.category} onChange={(e) => setItem({ ...item, category: e.target.value })}/><datalist id="invoice-categories">{[...new Set((Array.isArray(products) ? products : []).map((row) => row.category).filter(Boolean))].map((value) => <option key={value} value={value}/>)}</datalist></FuelField>
<FuelField label="Quantidade"><input type="number" min="0.001" step="0.001" className="input mt-1" value={item.quantity} onChange={(e) => { const q = Number(e.target.value); setItem({ ...item, quantity: q, endsAt: item.startsAt ? calcContractEndDate(item.startsAt, q) : "" }); }}/></FuelField>
<FuelField label="PreÃ§o unitÃ¡rio"><input type="number" min="0" step="0.01" className="input mt-1" value={item.unitPrice} onChange={(e) => setItem({ ...item, unitPrice: Number(e.target.value) })}/></FuelField>
<FuelField label="Equipamento"><select className="input mt-1" value={item.equipmentId} onChange={(e) => { const eqId = e.target.value; const eqObj = equipmentOptions.find((r) => r.id === eqId); if (!header.costCenter && eqObj?.costCenter) setHeader((c) => ({ ...c, costCenter: eqObj.costCenter })); setItem({ ...item, equipmentId: eqId }); }}><option value="">Despesa geral da obra</option>{equipmentOptions.map((row) => <option key={row.id} value={row.id}>{row.fleetNumber} â€¢ {row.plate || "Sem placa"}</option>)}</select></FuelField>
{productSummary && <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm xl:col-span-6"><strong>HistÃ³rico desta compra:</strong> menor preÃ§o {productSummary.minimumPriceCents == null ? "ainda nÃ£o registrado" : money(productSummary.minimumPriceCents)}{productSummary.minimumSupplier ? ` â€¢ ${productSummary.minimumSupplier}` : ""}; Ãºltima compra {productSummary.lastPurchaseDate ? productSummary.lastPurchaseDate.split("-").reverse().join("/") : "nÃ£o registrada"}{productSummary.lastSupplier ? ` â€¢ ${productSummary.lastSupplier}` : ""}.</div>}<FuelField label="NCM"><input className="input mt-1" value={item.ncm} onChange={(e) => setItem({ ...item, ncm: e.target.value })}/></FuelField>
<FuelField label="CFOP"><input className="input mt-1" value={item.cfop} onChange={(e) => setItem({ ...item, cfop: e.target.value })}/></FuelField>
<FuelField label="CST"><input className="input mt-1" value={item.cst} onChange={(e) => setItem({ ...item, cst: e.target.value })}/></FuelField>
<FuelField label="Frete"><input type="number" step="0.01" className="input mt-1" value={item.freight} onChange={(e) => setItem({ ...item, freight: Number(e.target.value) })}/></FuelField>
<FuelField label="IPI"><input type="number" step="0.01" className="input mt-1" value={item.ipi} onChange={(e) => setItem({ ...item, ipi: Number(e.target.value) })}/></FuelField>
<FuelField label="ICMS"><input type="number" step="0.01" className="input mt-1" value={item.icms} onChange={(e) => setItem({ ...item, icms: Number(e.target.value) })}/></FuelField><FuelField label="CBS"><input type="number" step="0.01" className="input mt-1" value={item.cbs} onChange={(e) => setItem({ ...item, cbs: Number(e.target.value) })}/></FuelField><FuelField label="IBS"><input type="number" step="0.01" className="input mt-1" value={item.ibs} onChange={(e) => setItem({ ...item, ibs: Number(e.target.value) })}/></FuelField>
<FuelField label="Desconto"><input type="number" step="0.01" className="input mt-1" value={item.discount} onChange={(e) => setItem({ ...item, discount: Number(e.target.value) })}/></FuelField>
<FuelField label="Destino desta compra"><select className="input mt-1" value={item.stockEntry ? "stock" : "direct"} onChange={(e) => setItem({ ...item, stockEntry: e.target.value === "stock" })}><option value="direct">Uso direto / vinculado Ã  O.S.</option><option value="stock">Entrada no estoque</option></select></FuelField>
<div className="xl:col-span-6"><button className="btn-secondary"><Plus size={17}/>Adicionar item</button></div></form>
      <div className="overflow-x-auto"><table className="min-w-[1050px]"><thead><tr><th>Produto / serviÃ§o</th><th>Categoria</th><th>Equipamento</th><th>O.S.</th><th>Qtde.</th><th>PreÃ§o unit.</th><th>Frete</th><th>IPI</th><th>ICMS</th><th>CBS</th><th>IBS</th><th>Desc.</th><th>Total</th><th></th></tr></thead><tbody>{items.map((row) => <tr key={row.id}><td className="font-semibold">{row.description}</td><td>{row.category}</td><td>{row.equipmentLabel || "Despesa geral"}</td><td>{row.orderNumber || "â€”"}</td><td>{row.quantity}</td><td>{Number(row.unitPrice).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td>{Number(row.freight || 0).toFixed(2)}</td><td>{Number(row.ipi || 0).toFixed(2)}</td><td>{Number(row.icms || 0).toFixed(2)}</td><td>{Number(row.cbs || 0).toFixed(2)}</td><td>{Number(row.ibs || 0).toFixed(2)}</td><td>{Number(row.discount || 0).toFixed(2)}</td><td className="font-bold">{(Number(row.quantity) * Number(row.unitPrice) - Number(row.discount || 0) + Number(row.freight || 0) + Number(row.ipi || 0)).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td><button onClick={() => setItems((current) => current.filter((currentRow) => currentRow.id !== row.id))} className="row-action text-red-700"><Trash2 size={14}/></button></td></tr>)}{!items.length && <tr><td colSpan={14} className="py-8 text-center text-slate-500">Selecione uma O.S. ou adicione os itens manualmente.</td></tr>}</tbody></table></div>
      <div className="border-t border-slate-200 p-5"><div className="flex items-center justify-between"><h4 className="font-bold">Parcelamento</h4><button type="button" onClick={() => setPayments((rows) => [...rows, { amount: 0, dueDate: "", paymentMethod: "Boleto" }])} className="btn-secondary"><Plus size={15}/>Adicionar parcela</button></div><div className="mt-3 space-y-2">{payments.map((payment, index) => <div key={index} className="grid gap-2 md:grid-cols-[80px_1fr_1fr_1fr_auto]"><div className="self-center text-sm font-bold">{index + 1}Âª</div><input type="number" step="0.01" className="input" value={payment.amount} onChange={(e) => updatePayment(index, "amount", Number(e.target.value))} placeholder="Valor"/><input type="date" className="input" value={payment.dueDate} onChange={(e) => updatePayment(index, "dueDate", e.target.value)}/><select className="input" value={payment.paymentMethod} onChange={(e) => updatePayment(index, "paymentMethod", e.target.value)}><option>Boleto</option><option>PIX</option><option>TransferÃªncia / TED</option><option>CartÃ£o</option></select><button type="button" onClick={() => setPayments((rows) => rows.filter((_, i) => i !== index))} className="row-action text-red-700"><Trash2 size={15}/></button></div>)}</div></div>
      <div className="flex justify-end border-t border-slate-200 p-5"><button disabled={busy || !companyId || !items.length} onClick={saveInvoice} className="btn-primary disabled:opacity-50"><CheckCircle2 size={17}/>{busy ? "Salvando..." : editingInvoiceId ? "Salvar alteraÃ§Ãµes e gerar FATURA" : "Salvar NF e gerar FATURA"}</button></div>
    </section>}
  </div>;
}

function InvoicePageLegacy() {
  const [mode, setMode] = useState<"list" | "form">("list");
  const [nfSubTab, setNfSubTab] = useState<"notas" | "credito" | "comboio">("notas");
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState("OS-26005");
  const [items, setItems] = useState([{ id: "1", description: "Filtro de Ã³leo", category: "PeÃ§as de manutenÃ§Ã£o", quantity: 2, unit: 185, equipment: "208 â€¢ PDS-4E66", order: "OS-26005" }]);
  const [item, setItem] = useState({ description: "", category: "PeÃ§as de manutenÃ§Ã£o", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 0, equipment: "", order: "" });
  const [notice, setNotice] = useState("");
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); if (rows[0]) { setCompanyId(rows[0].id); loadEquipment(rows[0].id); } }).catch(() => setNotice("NÃ£o foi possÃ­vel carregar as empresas.")); }, []);
  const total = items.reduce((sum, row) => sum + row.quantity * row.unit, 0);
  function addInvoiceItem(event: React.FormEvent) {
    event.preventDefault();
    if (!item.description || item.quantity <= 0) return setNotice("Informe a descriÃ§Ã£o e a quantidade do item.");
    setItems((rows) => [...rows, { ...item, order: selectedOrder, id: crypto.randomUUID() }]);
    setItem((row) => ({ ...row, description: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 0 }));
    setNotice("Item incluÃ­do na nota fiscal.");
  }
  function selectOrder(order: string) {
    setSelectedOrder(order);
    if (!order) {
      setItems([]);
      return setNotice("Selecione uma O.S. para carregar os itens automaticamente.");
    }
    const orderItems = order === "OS-26005"
      ? [
          { id: crypto.randomUUID(), description: "Filtro de Ã³leo", category: "PeÃ§as de manutenÃ§Ã£o", quantity: 2, unit: 185, equipment: "208 â€¢ PDS-4E66", order },
          { id: crypto.randomUUID(), description: "ServiÃ§o de revisÃ£o preventiva", category: "ServiÃ§o terceirizado", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 740, equipment: "208 â€¢ PDS-4E66", order },
        ]
      : [
          { id: crypto.randomUUID(), description: "Barra de nylon", category: "PeÃ§as de manutenÃ§Ã£o", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 14.52, equipment: "372 â€¢ OUU-9I25", order },
          { id: crypto.randomUUID(), description: "Porca 12 mm", category: "PeÃ§as de manutenÃ§Ã£o", quantity: 4, unit: 0.25, equipment: "372 â€¢ OUU-9I25", order },
          { id: crypto.randomUUID(), description: "Arruela", category: "PeÃ§as de manutenÃ§Ã£o", quantity: 4, unit: 1.30, equipment: "372 â€¢ OUU-9I25", order },
        ];
    setItems(orderItems);
    setNotice(`${orderItems.length} item(ns) carregado(s) automaticamente da ${order}. Confira os valores da nota fiscal.`);
  }
  return <div className="space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-3"><div className="flex flex-wrap gap-2"><button onClick={() => { setSelected(null); setItems([]); setMode("list"); }} className={mode === "list" ? "btn-primary" : "btn-secondary"}>Notas registradas</button><button onClick={() => setMode("form")} className={mode === "form" ? "btn-primary" : "btn-secondary"}><Plus size={17}/>Entrada de nota fiscal</button></div><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); try { localStorage.setItem("frota_master_co", e.target.value); } catch {} }}>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">Origem: Central administrativa â†’ Empresas</span></label></div>
    {mode === "list" ? <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Notas fiscais de entrada</h3><p>Compra de peÃ§as, serviÃ§os e despesas vinculadas Ã  obra.</p></div><button className="btn-secondary"><FileSpreadsheet size={17}/>Exportar</button></div><div className="overflow-x-auto"><table className="min-w-[900px]"><thead><tr><th>NF</th><th>EmissÃ£o</th><th>Fornecedor</th><th>Centro de custo</th><th>Pedido</th><th className="text-right">Total</th><th>Status</th><th></th></tr></thead><tbody>
      <tr><td className="font-semibold">2580</td><td>23/09/2026</td><td>ACN Roberto PeÃ§as</td><td>Canto do Buriti</td><td>052311</td><td className="text-right font-semibold">R$ 1.480,00</td><td><Badge tone="amber">Aguardando conferÃªncia</Badge></td><td><button className="row-action" onClick={() => setMode("form")}>Abrir</button></td></tr>
      <tr><td className="font-semibold">10459</td><td>21/09/2026</td><td>Resolve BGR Ltda.</td><td>Ribeiro GonÃ§alves</td><td>052247</td><td className="text-right font-semibold">R$ 3.275,60</td><td><Badge tone="green">Aprovada</Badge></td><td><button className="row-action">Abrir</button></td></tr>
    </tbody></table></div></section> : <div className="grid gap-5 xl:grid-cols-[1fr_310px]">
      <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Entrada de nota fiscal</h3><p>CabeÃ§alho, itens e vÃ­nculo financeiro em uma Ãºnica rotina.</p></div><div className="text-right"><div className="text-xs text-slate-500">Total calculado</div><div className="text-xl font-bold">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div></div>
        <div className="grid gap-3 border-b border-slate-200 p-5 md:grid-cols-4">
          <FuelField label="NÃºmero da NF"><input className="input mt-1" defaultValue="2580"/></FuelField>
<FuelField label="SÃ©rie"><input className="input mt-1" defaultValue="1"/></FuelField>
<FuelField label="Data de emissÃ£o"><input type="date" className="input mt-1" defaultValue="2026-09-23"/></FuelField>
<FuelField label="Data de entrada"><input type="date" className="input mt-1" defaultValue="2026-09-25"/></FuelField>

          <FuelField label="Fornecedor (RazÃ£o Social)"><select className="input mt-1"><option>ACN Roberto PeÃ§as</option><option>Resolve BGR Ltda.</option></select></FuelField>
<FuelField label="Nome fantasia"><input className="input mt-1" defaultValue="ACN PeÃ§as"/></FuelField>
<FuelField label="EndereÃ§o"><input className="input mt-1"/></FuelField>
<FuelField label="Bairro"><input className="input mt-1"/></FuelField>
<FuelField label="Cidade"><input className="input mt-1"/></FuelField>
<FuelField label="UF"><input className="input mt-1 uppercase" maxLength={2}/></FuelField>
<FuelField label="Contato"><input className="input mt-1"/></FuelField>
<FuelField label="Vencimento"><input type="date" className="input mt-1" defaultValue="2026-10-23"/></FuelField>
<FuelField label="Pedido / requisiÃ§Ã£o"><input className="input mt-1" defaultValue="052311"/></FuelField>
<FuelField label="Centro de custo"><select className="input mt-1"><option>Canto do Buriti</option><option>ColÃ´nia do Gurgueia</option><option>UruÃ§uÃ­</option><option>Ribeiro GonÃ§alves</option></select></FuelField>

          <FuelField label="NÂº da Ordem de ServiÃ§o"><select className="input mt-1" value={selectedOrder} onChange={(e) => selectOrder(e.target.value)}><option value="">Selecione a O.S.</option><option value="OS-26005">OS-26005 â€¢ Frota 208</option><option value="OS-27992">OS-27992 â€¢ Frota 372</option></select></FuelField>

          <FuelField label="ObservaÃ§Ã£o"><input className="input mt-1" defaultValue="AquisiÃ§Ã£o de peÃ§as para manutenÃ§Ã£o"/></FuelField>
<FuelField label="Forma de pagamento"><select className="input mt-1"><option>TransferÃªncia / TED</option><option>Boleto</option><option>PIX</option></select></FuelField>
<FuelField label="Valor da parcela"><input type="number" className="input mt-1" value={total} readOnly/></FuelField>
<div className="flex items-end gap-4 pb-2"><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-blue-700"/>Retirada</label><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-blue-700"/>Atualizar estoque</label></div>
        </div>
        <div className="border-b border-slate-200 p-5">
          <div className="flex flex-wrap items-end gap-3"><FuelField label="Chave de acesso da NF-e"><input className="input mt-1 min-w-[330px]" placeholder="44 dÃ­gitos"/></FuelField>
<button className="btn-secondary"><Upload size={17}/>Ler XML da NF-e</button><span className="pb-2 text-sm text-slate-500">Fornecedor, produtos, NCM, CFOP, CST, valores e tributos serÃ£o preenchidos pelo XML.</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-6">{["ICMS", "IPI", "PIS/COFINS", "ISS", "CBS 2026", "IBS 2026"].map((tax) => <div key={tax} className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-bold uppercase text-slate-500">{tax}</div><div className="mt-1 font-semibold">Conforme XML</div></div>)}</div>
          <div className="mt-3 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900"><strong>Regra fiscal:</strong> o sistema registra os tributos informados na nota e valida NCM, CFOP e CST. NÃ£o aplica uma alÃ­quota fixa nem soma novamente tributos jÃ¡ incluÃ­dos no valor do item. CBS e IBS ficam destacados separadamente durante a transiÃ§Ã£o de 2026.</div>
        </div>
        <div className="border-b border-blue-200 bg-blue-50 px-5 py-3 text-sm text-blue-900"><strong>Carregamento automÃ¡tico:</strong> ao selecionar a O.S., todos os itens vinculados a ela sÃ£o trazidos para a nota fiscal. NÃ£o Ã© necessÃ¡rio importar novamente.</div>
        <div className="grid gap-3 border-b border-slate-200 p-5 sm:grid-cols-2 xl:grid-cols-5"><FuelField label="Total frete"><input type="number" step="0.01" className="input mt-1" defaultValue="0"/></FuelField>
<FuelField label="Desconto"><input type="number" step="0.01" className="input mt-1" defaultValue="0"/></FuelField>
<FuelField label="Total IPI"><input type="number" step="0.01" className="input mt-1" defaultValue="0"/></FuelField>
<FuelField label="Total ICMS"><input type="number" step="0.01" className="input mt-1" defaultValue="0"/></FuelField>
<FuelField label="Total da NFe"><input readOnly className="input mt-1 bg-slate-50 font-bold" value={total.toFixed(2)}/></FuelField>
</div>
        <form onSubmit={addInvoiceItem} className="grid gap-3 bg-slate-50 p-4 md:grid-cols-4"><FuelField label="Produto / serviÃ§o adicional"><input className="input mt-1" value={item.description} onChange={(e) => setItem({...item, description: e.target.value})} placeholder="Somente se nÃ£o estiver na O.S."/></FuelField>
<FuelField label="Categoria"><select className="input mt-1" value={item.category} onChange={(e) => setItem({...item, category: e.target.value})}><option>PeÃ§as de manutenÃ§Ã£o</option><option>ServiÃ§o terceirizado</option><option>Borracharia</option><option>Lava-jato</option><option>LubrificaÃ§Ã£o</option><option>Abastecimento</option></select></FuelField>
<FuelField label="Quantidade"><input type="number" min="0.001" step="0.001" className="input mt-1" value={item.quantity} onChange={(e) => setItem({...item, quantity: Number(e.target.value)})}/></FuelField>
<FuelField label="PreÃ§o unitÃ¡rio"><input type="number" min="0" step="0.01" className="input mt-1" value={item.unit} onChange={(e) => setItem({...item, unit: Number(e.target.value)})}/></FuelField>
<FuelField label="Equipamento (ID ou placa)"><input className="input mt-1" value={item.equipment} onChange={(e) => setItem({...item, equipment: e.target.value})} placeholder="Preenchido pela O.S."/></FuelField>
<div className="flex items-end md:col-span-3"><button className="btn-secondary"><Plus size={17}/>Adicionar item fora da O.S.</button></div></form>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3"><div className="text-sm font-semibold">Itens carregados da {selectedOrder || "O.S."}</div><Badge tone="green">AutomÃ¡tico</Badge></div>
        <div className="overflow-x-auto"><table className="min-w-[1050px]"><thead><tr><th>Produto / serviÃ§o</th><th>Categoria</th><th>Equipamento</th><th>O.S.</th><th>Qtde.</th><th>PreÃ§o unit.</th><th>Frete</th><th>IPI</th><th>ICMS</th><th>Desconto</th><th className="text-right">Total</th></tr></thead><tbody>{items.map((row) => <tr key={row.id}><td className="font-semibold">{row.description}</td><td>{row.category}</td><td>{row.equipment || "Despesa geral da obra"}</td><td>{row.order || "â€”"}</td><td>{row.quantity}</td><td>{row.unit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td>R$ 0,00</td><td>R$ 0,00</td><td>R$ 0,00</td><td>R$ 0,00</td><td className="text-right font-semibold">{(row.quantity * row.unit).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td></tr>)}</tbody></table></div>
        {notice && <div className="border-t border-slate-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-800">{notice}</div>}
        <div className="flex flex-wrap justify-between gap-3 border-t border-slate-200 p-4"><span className="text-sm text-slate-500">O sistema bloquearÃ¡ NF duplicada pelo fornecedor, nÃºmero e data de emissÃ£o.</span><div className="flex gap-2"><button className="btn-secondary">Salvar rascunho</button><button className="btn-primary" onClick={() => setNotice("Nota enviada para conferÃªncia. ApÃ³s aprovaÃ§Ã£o, os valores alimentarÃ£o os relatÃ³rios financeiros.")}><CheckCircle2 size={17}/>Enviar para conferÃªncia</button></div></div>
      </section>
      <aside className="space-y-4"><div className="panel p-5"><h3 className="font-bold">Fluxo da nota</h3><div className="mt-4 space-y-3"><Progress label="1. Entrada" value="ConcluÃ­da"/><Progress label="2. Itens e vÃ­nculos" value={`${items.length} item(ns)`}/><Progress label="3. ConferÃªncia" value="Pendente"/><Progress label="4. Financeiro" value="ApÃ³s aprovaÃ§Ã£o"/></div></div><div className="rounded-2xl bg-[#0b1930] p-5 text-white"><h3 className="font-bold">IntegraÃ§Ã£o automÃ¡tica</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Cada item pode ser apropriado por obra, centro de custo, equipamento e O.S. Isso evita lanÃ§ar a mesma despesa novamente em outro mÃ³dulo.</p></div></aside>
    </div>}
  </div>;
}

function MaintenancePage({ setModal: _setModal }: { setModal: (s: string) => void }) {
  const [companies, setCompanies] = useState<any[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [equipmentRows, setEquipmentRows] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [quotations, setQuotations] = useState<any[]>([]);
  const [showQuotation, setShowQuotation] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [mode, setMode] = useState<"list" | "new">("list");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("pending_actions");
  const [editingItemId, setEditingItemId] = useState("");
  const [closingDate, setClosingDate] = useState("");
  const [orderDetailTab, setOrderDetailTab] = useState<"order" | "items">("order");
  const [nextOrderNumber, setNextOrderNumber] = useState("0001"), [editingOrderId, setEditingOrderId] = useState("");
  const emptyOrder = { orderKind: "daily_maintenance", equipmentId: "", orderNumber: "", originMaintenanceOrderId: "", quotationMapId: "", startedAt: new Date().toISOString().slice(0, 10), maintenanceType: "Corretiva", maintenanceStatus: "Em lanÃ§amento", maintenanceFormType: "normal_repair", serviceType: "", description: "", requestedBy: "", preparedBy: "", maintenanceLocation: "", costCenter: "", kilometer: "", hourmeter: "", notifyLessor: true };
  const emptyItem = { itemType: "part", productService: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unitPrice: 0, discount: 0, supplierName: "", invoiceNumber: "", paymentResponsibility: "company", itemOrigin: "direct_purchase", serviceClass: "Corretiva", tirePreviousIdentification: "", tireCurrentIdentification: "", tireDot: "", tireCondition: "new", tireRemovedDestination: "stock", batteryCertificateNumber: "", batteryInvoiceNumber: "", observation: "" };
  const [orderForm, setOrderForm] = useState<any>(emptyOrder);
  const [itemForm, setItemForm] = useState<any>(emptyItem);
  const emptyQuotation = { number: "", needs: [{ description: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: "UN" }], observation: "", costCenter: "", options: [{ supplierName: "", total: 0, paymentTerms: "", deliveryDays: 0, validityDate: "", selected: true }, { supplierName: "", total: 0, paymentTerms: "", deliveryDays: 0, validityDate: "", selected: false }] };
  const [quotationForm, setQuotationForm] = useState<any>(emptyQuotation);
  const [maintenanceSuppliers, setMaintenanceSuppliers] = useState<any[]>([]), [maintenanceProducts, setMaintenanceProducts] = useState<any[]>([]), [maintenanceProfessionals, setMaintenanceProfessionals] = useState<any[]>([]), [maintenanceCosts, setMaintenanceCosts] = useState<any[]>([]), [maintenanceTypes, setMaintenanceTypes] = useState<any[]>([]), [maintenanceServiceTypes, setMaintenanceServiceTypes] = useState<any[]>([]), [maintenanceLocations, setMaintenanceLocations] = useState<any[]>([]), [maintenanceStatuses, setMaintenanceStatuses] = useState<any[]>([]), [productCategories, setProductCategories] = useState<any[]>([]);

  async function loadCompany(id: string) {
    if (!id) return;
    const [assetsResponse, ordersResponse, quotationsResponse, supplierResponse, productResponse, professionalResponse, costResponse, typeResponse, serviceTypeResponse, locationResponse, statusResponse, categoryResponse] = await Promise.all([fetch(`/api/equipment?companyId=${encodeURIComponent(id)}`), fetch(`/api/maintenance?companyId=${encodeURIComponent(id)}`), fetch(`/api/quotations?companyId=${encodeURIComponent(id)}`), fetch(`/api/suppliers?companyId=${encodeURIComponent(id)}`), fetch(`/api/products?companyId=${encodeURIComponent(id)}`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=profissional`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=centro_custo`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=tipo_manutencao`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=tipo_servico_manutencao`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=local_manutencao`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=status_manutencao`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=categoria_produto`)]);
    const assetsData = await assetsResponse.json(), ordersData = await ordersResponse.json(), quotationsData = await quotationsResponse.json(), supplierData = await supplierResponse.json(), productData = await productResponse.json(), professionalData = await professionalResponse.json(), costData = await costResponse.json(), typeData = await typeResponse.json(), serviceTypeData = await serviceTypeResponse.json(), locationData = await locationResponse.json(), statusData = await statusResponse.json(), categoryData = await categoryResponse.json();
    setEquipmentRows(assetsData.equipment || []); setOrders(ordersData.orders || []); setNextOrderNumber(ordersData.nextOrderNumber || "0001"); setQuotations(quotationsData.quotations || []); setSelected(null); setItems([]);
    setMaintenanceSuppliers((supplierData.suppliers || []).filter((row: any) => row.active !== false)); setMaintenanceProducts((productData.products || []).filter((row: any) => row.active !== false)); setMaintenanceProfessionals((professionalData.records || []).filter((row: any) => row.active)); setMaintenanceCosts((costData.records || []).filter((row: any) => row.active)); setMaintenanceTypes((typeData.records || []).filter((row: any) => row.active)); setMaintenanceServiceTypes((serviceTypeData.records || []).filter((row: any) => row.active)); setMaintenanceLocations((locationData.records || []).filter((row: any) => row.active)); setMaintenanceStatuses((statusData.records || []).filter((row: any) => row.active)); setProductCategories((categoryData.records || []).filter((row: any) => row.active));
  }
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); if (rows[0]) { setCompanyId(rows[0].id); loadCompany(rows[0].id); } }); }, []);
  async function openOrder(order: any) {
    setSelected(order); setClosingDate(order.closedAt || new Date().toLocaleDateString("en-CA", { timeZone: "America/Fortaleza" })); setOrderDetailTab("order"); setMode("list"); setMessage(""); setEditingItemId(""); setItemForm(emptyItem);
    if (order.orderKind === "purchase_service") { const response = await fetch(`/api/maintenance/items?companyId=${encodeURIComponent(companyId)}&orderId=${encodeURIComponent(order.id)}`), data = await response.json(); setItems(data.items || []); } else setItems([]);
  }
  async function createOrder(event: React.FormEvent) {
    event.preventDefault(); setMessage("");
    setSaving(true);
    const response = await offlineRequest("/api/maintenance", { method: editingOrderId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, ...orderForm, maintenanceOrderId: editingOrderId || undefined, action: editingOrderId ? "update" : undefined, kilometer: orderForm.kilometer === "" ? null : Number(orderForm.kilometer), hourmeter: orderForm.hourmeter === "" ? null : Number(orderForm.hourmeter) }) });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel abrir a O.S.");
    setMessage(editingOrderId ? "O.S. atualizada com sucesso." : orderForm.orderKind === "daily_maintenance" ? "O.S. operacional aberta. O equipamento entrou em manutenÃ§Ã£o." : "O.S. Financeira / ADM aberta e pronta para receber peÃ§as e serviÃ§os.");
    if (data.emailDraft?.mailto) window.location.href = data.emailDraft.mailto;
    const createdId = data.maintenanceOrderId;
    const createdKind = orderForm.orderKind;
    setOrderForm(emptyOrder); setEditingOrderId(""); setMode("list"); await loadCompany(companyId);
    if (!editingOrderId && createdId) {
      const refreshedResponse = await fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`);
      const refreshedData = await refreshedResponse.json();
      const createdOrder = (refreshedData.orders || []).find((row: any) => row.id === createdId);
      if (createdOrder) {
        await openOrder(createdOrder);
        setOrderDetailTab(createdKind === "purchase_service" ? "items" : "order");
        setMessage(createdKind === "purchase_service" ? `O.S. ${data.orderNumber} aberta. Lance agora os produtos e serviÃ§os.` : `O.S. ${data.orderNumber} aberta com sucesso.`);
      }
    }
  }
  function editOrder(order: any) { setEditingOrderId(order.id); setOrderForm({ ...emptyOrder, ...order, kilometer: order.kilometer ?? "", hourmeter: order.hourmeter ?? "" }); setSelected(null); setShowQuotation(false); setMode("new"); setMessage(""); }
  async function addItem(event: React.FormEvent) {
    event.preventDefault(); if (!selected) return;
    const response = await offlineRequest("/api/maintenance/items", { method: editingItemId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, id: editingItemId || undefined, maintenanceOrderId: selected.id, ...itemForm }) });
    const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel incluir o item.");
    setItemForm(emptyItem); setEditingItemId(""); setMessage(editingItemId ? "Item e valores atualizados com sucesso. A Ficha deverÃ¡ ser impressa novamente." : data.appropriationDestination === "Reembolso de avarias" ? "Item incluÃ­do. Ao concluir a O.S., o valor seguirÃ¡ para Reembolso ao locador." : "Item incluÃ­do. O valor seguirÃ¡ para o custo da obra apÃ³s a conclusÃ£o."); await openOrder({ ...selected, requestApprovalStatus: "draft", requestPrintedAt: null });
  }
  function editItem(row: any) { setEditingItemId(row.id); setItemForm({ ...emptyItem, itemType: row.itemType, productService: row.productService, quantity: Number(row.quantityMilli) / 1000, unitPrice: Number(row.unitPriceCents) / 100, discount: Number(row.discountCents || 0) / 100, supplierName: row.supplierName || "", invoiceNumber: row.invoiceNumber || "", paymentResponsibility: row.paymentResponsibility, itemOrigin: row.itemOrigin || "direct_purchase", serviceClass: row.serviceClass, tirePreviousIdentification: row.tirePreviousIdentification || "", tireCurrentIdentification: row.tireCurrentIdentification || "", tireDot: row.tireDot || "", tireCondition: row.tireCondition || "new", tireRemovedDestination: row.tireRemovedDestination || "stock", batteryCertificateNumber: row.batteryCertificateNumber || "", batteryInvoiceNumber: row.batteryInvoiceNumber || "", observation: row.observation || "" }); setMessage("Altere os dados do item e confirme."); }
  async function deleteItem(row: any) { if (!selected || !window.confirm(`Excluir o item "${row.productService}" desta O.S.?`)) return; const response = await offlineRequest("/api/maintenance/items", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, id: row.id }) }); const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel excluir o item."); if (editingItemId === row.id) { setEditingItemId(""); setItemForm(emptyItem); } setMessage("Item excluÃ­do da O.S. com sucesso."); await openOrder({ ...selected, requestApprovalStatus: "draft", requestPrintedAt: null }); }
  async function finishOrder() {
    if (!selected) return;
    const effectiveClosingDate = closingDate.trim();
    if (!effectiveClosingDate) return setMessage("Informe a data real de encerramento da O.S.");
    const response = await offlineRequest("/api/maintenance", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, maintenanceOrderId: selected.id, action: "close", closedAt: effectiveClosingDate }) });
    const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel concluir a O.S.");
    setMessage(selected.orderKind === "purchase_service" ? "O.S. concluÃ­da. Custos enviados para a apropriaÃ§Ã£o." : "O.S. concluÃ­da. Equipamento liberado e perÃ­odo de manutenÃ§Ã£o encerrado."); await loadCompany(companyId); const refreshedResponse = await fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`); const refreshedData = await refreshedResponse.json(); const refreshedOrder = (refreshedData.orders || []).find((row: any) => row.id === selected.id); if (refreshedOrder) { setSelected(refreshedOrder); setClosingDate(refreshedOrder.closedAt || effectiveClosingDate); }
  }
  async function printRequestSheet() {
    if (!selected || !items.length) return setMessage("Lance todos os produtos e servi\u00e7os antes de imprimir a Ficha.");
    if (items.some((row) => row.itemOrigin !== "stock_withdrawal" && !row.supplierName)) {
      return setMessage("Informe o fornecedor de cada item comprado antes de imprimir a Ficha.");
    }
    const respList = Array.from(new Set(items.map((r: any) => String(r.paymentResponsibility || "")).filter(Boolean)));
    const pagtoLabel = respList.includes("lessor")
      ? (respList.length > 1 ? "REEMBOLSO PARCIAL" : "REEMBOLSO (Locador)")
      : respList.includes("company_charge_lessor")
        ? "N\u00c3O (Desconto Locador)"
        : "N\u00c3O (Custo Obra)";
    const ft = String(selected.maintenanceFormType || "");
    const chk = (ok: boolean) => (ok ? "&#9745;" : "&#9744;");
    let fleetType = String(selected.equipmentType || selected.category || "").trim();
    if (!fleetType || /locad|pr[o\u00f3]pri/i.test(fleetType)) {
      try {
        const eqR = await fetch("/api/equipment?companyId=" + encodeURIComponent(companyId), { cache: "no-store" });
        if (eqR.ok) {
          const eqD = await eqR.json();
          const norm = (v: any) => String(v || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
          const found = (eqD.equipment || []).find((e: any) => e.id === selected.equipmentId)
            || (eqD.equipment || []).find((e: any) => norm(e.plate) && norm(e.plate) === norm(selected.plate || selected.fleetNumber));
          fleetType = String(found?.type || found?.category || found?.equipmentType || fleetType || "").trim();
        }
      } catch {}
    }
    const totalFinal = items.reduce((acc, r) => acc + Number(r.totalCents || 0), 0) / 100;
    const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const rowsHtml = Array.from({ length: 16 }, (_, idx) => {
      const it = items[idx];
      const det = it ? [it.productService, it.supplierName ? `(${it.supplierName})` : "", it.observation || ""].filter(Boolean).join(" - ") : "";
      return `<tr>
        <td style="text-align:center">${idx + 1}</td>
        <td style="text-align:left;padding:3px 6px">${det}</td>
        <td style="text-align:center">${it ? (Number(it.quantityMilli || 0) / 1000).toLocaleString("pt-BR") : ""}</td>
        <td style="text-align:center">${it ? (it.unit || "UN") : ""}</td>
        <td style="text-align:right;padding:3px 6px">${it ? fmt(Number(it.unitPriceCents || 0) / 100) : ""}</td>
        <td style="text-align:right;padding:3px 6px">${it ? fmt(Number(it.discountCents || 0) / 100) : ""}</td>
        <td style="text-align:right;padding:3px 6px">${it ? fmt(Number(it.totalCents || 0) / 100) : ""}</td>
      </tr>`;
    }).join("");
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Pedido Manuten\u00e7\u00e3o OS ${selected.orderNumber}</title>
      <style>@page{size:A4 landscape;margin:8mm}body{font-family:Arial,sans-serif;font-size:10px;color:#000}table{width:100%;border-collapse:collapse}td,th{border:1px solid #000;padding:4px 5px;vertical-align:middle}.hdr{display:flex;align-items:center;justify-content:space-between;border:1px solid #000;border-bottom:none;padding:6px 10px}</style>
      </head><body>
      <div class="hdr"><img src="/assets/sepco1-logo-template.png" style="height:36px"/><div style="text-align:center;flex:1"><div style="font-size:15px;font-weight:700">Pedido de Manuten\u00e7\u00e3o e Repara\u00e7\u00e3o de Ve\u00edculos</div><div style="font-size:12px;font-weight:700">\u8f66 \u8f86 \u4fdd \u517b \u7ef4 \u4fee \u7533 \u8bf7 \u8868</div></div><div style="width:110px"></div></div>
      <table>
        <tr><td colspan="4"><b>No. ${selected.orderNumber || ""}</b></td><td colspan="3" style="text-align:right"><b>Data da aplica\u00e7\u00e3o: ${String(selected.startedAt || "").slice(0, 10)}</b></td></tr>
        <tr><th>PLACA<br/>\u76d8\u5b50</th><td>${selected.plate || selected.fleetNumber || ""}</td><th>LOCADOR</th><td>${selected.lessorName || ""}</td><th>FRENTE DE SERVI\u00c7O</th><td colspan="2">${selected.costCenter || ""}</td></tr>
        <tr><th>Modelo<br/>\u578b\u53f7</th><td colspan="3">${selected.equipmentModel || selected.equipmentDescription || ""}</td><th>Motorista<br/>\u53f8\u673a</th><td colspan="2">${selected.operatorName || ""}</td></tr>
        <tr><th>Tipo Frota<br/>\u673a\u961f\u7c7b\u578b</th><td>${fleetType}</td><th>Pagto/Res.<br/>\u4ed8\u6b3e/\u8d23\u4efb</th><td><b>${pagtoLabel}</b></td><td>${chk(ft === "normal_repair")} Reparo Normal</td><td>${chk(ft === "accident_repair")} Repara\u00e7\u00e3o de Acidentes</td><td>${chk(ft === "maintenance")} Manuten\u00e7\u00e3o</td></tr>
        <tr><th>Descri\u00e7\u00e3o<br/>\u60c5\u51b5\u63cf\u8ff0</th><td colspan="6" style="height:36px;vertical-align:top">${selected.description || ""}</td></tr>
        <tr><th colspan="7" style="background:#f2f4f8">Itens de manuten\u00e7\u00e3o e or\u00e7amento &nbsp;&nbsp; \u7ef4\u4fee\u9879\u76ee\u53ca\u4ef7\u683c\u4f30\u7b97</th></tr>
        <tr style="background:#f8fafc"><th>Itens</th><th>Detalhar</th><th>QTDE</th><th>UNID.</th><th>Valor unit.</th><th>Desconto</th><th>Valor total</th></tr>
        ${rowsHtml}
        <tr><th colspan="6" style="text-align:right">PRE\u00c7O FINAL</th><th style="text-align:right">${fmt(totalFinal)}</th></tr>
        <tr><td colspan="2" style="height:44px;vertical-align:bottom;text-align:center"><b>Gerente \u7ecf\u7406</b></td><td colspan="2" style="vertical-align:bottom;text-align:center"><b>Subgerente \u526f\u7ecf\u7406</b></td><td style="vertical-align:bottom;text-align:center"><b>Verificador \u5ba1\u6279</b></td><td colspan="2" style="vertical-align:bottom;text-align:center"><b>Requerente \u7533\u8bf7\u4eba</b><br/>${selected.requestedBy || ""}</td></tr>
        <tr><td colspan="7" style="height:32px;vertical-align:top"><b>OBSERVA\u00c7\u00c3O:</b> ${selected.notes || ""}</td></tr>
      </table><script>window.onload=function(){window.print();}</script></body></html>`;
    const win = window.open("", "_blank");
    if (win) { win.document.open(); win.document.write(html); win.document.close(); }
    await offlineRequest("/api/maintenance", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, maintenanceOrderId: selected.id, action: "mark_printed" }) });
    await loadOrders(selected.id);
  }
  async function approvalAction(action: "request_approval" | "approve") { if (!selected) return; const response = await offlineRequest("/api/maintenance", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, maintenanceOrderId: selected.id, action }) }); const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel atualizar a Ficha."); const nextStatus = action === "approve" ? "approved" : "pending"; setSelected({ ...selected, maintenanceStatus: action === "approve" ? "Ficha aprovada" : "Aguardando aprovaÃ§Ã£o da Ficha", requestApprovalStatus: nextStatus }); setMessage(action === "approve" ? "Ficha de Pedido aprovada. A O.S. jÃ¡ pode ser concluÃ­da." : "Ficha enviada para aprovaÃ§Ã£o com todos os itens e fornecedores informados."); }
  async function saveQuotation(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    const description = JSON.stringify({ needs: quotationForm.needs.filter((row:any)=>row.description.trim()), observation: quotationForm.observation.trim() });
    const response = await offlineRequest("/api/quotations", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, ...quotationForm, description }) });
    const data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar o mapa de cotaÃ§Ã£o.");
    setQuotationForm(emptyQuotation); setShowQuotation(false); setMessage("Mapa de cotaÃ§Ã£o aprovado e disponÃ­vel para vincular Ã  O.S. Financeira / ADM."); await loadCompany(companyId);
  }
  function updateQuotationOption(index: number, key: string, value: any) { setQuotationForm((current: any) => ({ ...current, options: current.options.map((row: any, rowIndex: number) => rowIndex === index ? { ...row, [key]: value } : row) })); }
  const operationalOrders = orders.filter((row) => row.orderKind === "daily_maintenance");
  function registeredStatusName(key: string, fallback: string) {
    return maintenanceStatuses.find((row) => registeredWorkflowKey(row) === key)?.name || fallback;
  }
  function orderWorkflowStatus(row: any) {
    if (row.status === "closed") return { key: "closed", label: registeredStatusName("closed", "ConcluÃ­da"), tone: "green" as const };
    if (row.orderKind === "daily_maintenance") return { key: "operational", label: registeredStatusName("operational", "Em andamento"), tone: "blue" as const };
    if (row.requestApprovalStatus === "approved") return { key: "approved", label: registeredStatusName("approved", "Ficha aprovada"), tone: "green" as const };
    if (row.requestApprovalStatus === "pending") return { key: "pending_approval", label: registeredStatusName("pending_approval", "Aguardando aprovaÃ§Ã£o da Ficha"), tone: "amber" as const };
    if (row.requestPrintedAt) return { key: "awaiting_signature", label: registeredStatusName("awaiting_signature", "Aguardando assinatura da Ficha"), tone: "amber" as const };
    return { key: "entry", label: registeredStatusName("entry", "Em lanÃ§amento"), tone: "slate" as const };
  }
  function maintenanceStatusTone(value: string) {
    const normalized = String(value || "").toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (normalized.includes("concl") || normalized.includes("aprov")) return "green" as const;
    if (normalized.includes("cancel") || normalized.includes("reprov")) return "red" as const;
    if (normalized.includes("aguard") || normalized.includes("pend")) return "amber" as const;
    if (normalized.includes("andamento") || normalized.includes("execucao")) return "blue" as const;
    return "slate" as const;
  }
  const normalizedOrderSearch = orderSearch.trim().toLocaleLowerCase("pt-BR");
  const [orderFolderTab, setOrderFolderTab] = useState<"purchase_service" | "daily_maintenance">("purchase_service");
  const visibleOrders = orders.filter((row) => {
    const workflow = orderWorkflowStatus(row);
    const matchesSearch = !normalizedOrderSearch || [row.orderNumber, row.fleetNumber, row.plate, row.equipmentDescription].some((value) => String(value || "").toLocaleLowerCase("pt-BR").includes(normalizedOrderSearch));
    if (!matchesSearch) return false;
    if (normalizedOrderSearch && orderStatusFilter === "pending_actions") return true;
    if (orderStatusFilter === "all") return true;
    if (orderStatusFilter === "pending_actions") return workflow.key !== "approved" && workflow.key !== "closed";
    return workflow.key === orderStatusFilter;
  });
  const defaultWorkflowStatusOptions = [
    { key: "entry", label: "Em lanÃ§amento" },
    { key: "awaiting_signature", label: "Aguardando assinatura da Ficha" },
    { key: "pending_approval", label: "Aguardando aprovaÃ§Ã£o da Ficha" },
    { key: "approved", label: "Ficha aprovada" },
    { key: "operational", label: "Operacional em andamento" },
    { key: "closed", label: "ConcluÃ­das" },
  ];
  function registeredWorkflowKey(row: any) {
    const value = `${row.code || ""} ${row.name || ""}`.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (value.includes("assinatura")) return "awaiting_signature";
    if (value.includes("aguard") && value.includes("aprov")) return "pending_approval";
    if (value.includes("aprov")) return "approved";
    if (value.includes("concl") || value.includes("encerr")) return "closed";
    if (value.includes("andamento") || value.includes("operacional")) return "operational";
    if (value.includes("lancamento") || value.includes("abert")) return "entry";
    return "";
  }
  const registeredStatusOptions = maintenanceStatuses.map((row) => ({ key: registeredWorkflowKey(row), label: row.name })).filter((row) => row.key);
  const workflowStatusOptions = registeredStatusOptions.length ? registeredStatusOptions : defaultWorkflowStatusOptions;
  const selectedTotal = items.reduce((sum, row) => sum + Number(row.totalCents || 0), 0) / 100;
  const itemClassificationText = `${itemForm.productService || ""} ${itemForm.serviceClass || ""}`.toLocaleLowerCase("pt-BR");
  const isTireItem = /pneu|borracharia/.test(itemClassificationText);
  const isBatteryItem = /bateria/.test(itemClassificationText);
  return <div className="space-y-5">
    <datalist id="maintenance-suppliers">{maintenanceSuppliers.map((row) => <option key={row.id} value={row.name}>{row.taxId || "Fornecedor cadastrado"}</option>)}</datalist>
    <datalist id="maintenance-products">{maintenanceProducts.map((row) => <option key={row.id} value={row.name}>{row.category || "Produto ou serviÃ§o"}</option>)}</datalist>
    <datalist id="maintenance-professionals">{maintenanceProfessionals.map((row) => <option key={row.id} value={row.name}>{row.code || "Profissional cadastrado"}</option>)}</datalist>
    <datalist id="maintenance-costs">{maintenanceCosts.map((row) => <option key={row.id} value={row.name}>{row.code || "Centro de custo"}</option>)}</datalist>
    <datalist id="maintenance-locations">{maintenanceLocations.map((row) => <option key={row.id} value={row.name}>{row.code || "Local de manutenÃ§Ã£o"}</option>)}</datalist>
    {mode === "list" && !selected && <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#041E54] via-[#0A2E7A] to-[#06225E] px-6 py-4 text-white shadow-lg"><div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-[#DC2626]/90" /><div className="pointer-events-none absolute inset-y-0 left-[54%] w-24 -skew-x-12 bg-[#1D4ED8]/80" /><div className="relative z-10 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><Wrench size={20} /></div><div><h2 className="text-lg font-extrabold tracking-tight">Ordem de ServiÃ§os</h2><p className="text-xs text-blue-100">GestÃ£o de manutenÃ§Ã£o, peÃ§as e serviÃ§os</p></div></div><div className="flex flex-wrap items-end gap-2"><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); loadCompany(e.target.value); }}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></label><button type="button" onClick={() => setShowQuotation(true)} className="btn-secondary"><FileSpreadsheet size={17}/>Mapa de cotaÃ§Ã£o</button><button type="button" onClick={() => { setEditingOrderId(""); setOrderForm({ orderNumber: "", orderKind: "purchase_service", originMaintenanceOrderId: "", equipmentId: "", equipmentSearch: "", quotationMapId: "", maintenanceType: "Desgaste normal", maintenanceStatus: "Em lanÃ§amento", serviceType: "", costCenter: "", requestedBy: "", preparedBy: "", maintenanceLocation: "", kilometer: "", hourmeter: "", startedAt: new Date().toISOString().slice(0, 10), description: "" }); setMode("new"); }} className="btn-primary"><Plus size={17}/>Nova ordem de serviÃ§o</button></div></div></div>}
    {showQuotation && <section className="panel overflow-hidden"><form onSubmit={saveQuotation}><div className="panel-head"><div><h3>Novo mapa de cotaÃ§Ã£o</h3><p>Inclua todos os objetos e marque um ou mais fornecedores premiados.</p></div><button type="button" onClick={() => setShowQuotation(false)} className="btn-secondary">Fechar</button></div><div className="grid gap-3 p-5 md:grid-cols-2"><FuelField label="NÃºmero do mapa"><input required className="input mt-1" value={quotationForm.number} onChange={(e) => setQuotationForm({ ...quotationForm, number: e.target.value })}/></FuelField><FuelField label="Centro de custo"><input required className="input mt-1" value={quotationForm.costCenter} onChange={(e) => setQuotationForm({ ...quotationForm, costCenter: e.target.value })}/></FuelField></div><div className="border-t border-slate-200 p-5"><div className="mb-3 flex items-center justify-between"><div><h4 className="font-bold">Objetos / necessidades a cotar</h4><p className="text-sm text-slate-500">O mesmo mapa pode reunir vÃ¡rios materiais ou serviÃ§os.</p></div><button type="button" onClick={()=>setQuotationForm((c:any)=>({...c,needs:[...c.needs,{description:"",quantity:1,unit:"UN"}]}))} className="btn-secondary"><Plus size={16}/>Adicionar objeto</button></div><div className="space-y-2">{quotationForm.needs.map((need:any,index:number)=><div key={index} className="grid gap-2 md:grid-cols-[1fr_120px_100px_44px]"><input required className="input" placeholder="DescriÃ§Ã£o do material, serviÃ§o ou necessidade" value={need.description} onChange={(e)=>setQuotationForm((c:any)=>({...c,needs:c.needs.map((r:any,i:number)=>i===index?{...r,description:e.target.value}:r)}))}/><input required type="number" min="0.001" step="0.001" className="input" value={need.quantity} onChange={(e)=>setQuotationForm((c:any)=>({...c,needs:c.needs.map((r:any,i:number)=>i===index?{...r,quantity:Number(e.target.value)}:r)}))}/><input required className="input" placeholder="UN" value={need.unit} onChange={(e)=>setQuotationForm((c:any)=>({...c,needs:c.needs.map((r:any,i:number)=>i===index?{...r,unit:e.target.value}:r)}))}/>{quotationForm.needs.length>1?<button type="button" onClick={()=>setQuotationForm((c:any)=>({...c,needs:c.needs.filter((_:any,i:number)=>i!==index)}))} className="row-action text-red-700"><Trash2 size={16}/></button>:<span/>}</div>)}</div></div><div className="border-t border-slate-200 p-5"><FuelField label="ObservaÃ§Ãµes do mapa"><textarea className="input mt-1 min-h-24" placeholder="CondiÃ§Ãµes especiais, escopo, justificativas ou informaÃ§Ãµes para a aprovaÃ§Ã£o" value={quotationForm.observation} onChange={(e)=>setQuotationForm({...quotationForm,observation:e.target.value})}/></FuelField></div><div className="overflow-x-auto"><table className="min-w-[900px]"><thead><tr><th>Premiado</th><th>Fornecedor</th><th>Valor total</th><th>CondiÃ§Ã£o de pagamento</th><th>Prazo de entrega</th><th>Validade</th><th></th></tr></thead><tbody>{quotationForm.options.map((row: any, index: number) => <tr key={index}><td><input type="checkbox" checked={row.selected} onChange={(e) => updateQuotationOption(index, "selected", e.target.checked)} className="h-4 w-4 accent-blue-700"/></td><td><input required className="input" value={row.supplierName} onChange={(e) => updateQuotationOption(index, "supplierName", e.target.value)}/></td><td><input required type="number" min="0" step="0.01" className="input" value={row.total} onChange={(e) => updateQuotationOption(index, "total", Number(e.target.value))}/></td><td><input className="input" value={row.paymentTerms} onChange={(e) => updateQuotationOption(index, "paymentTerms", e.target.value)}/></td><td><input type="number" min="0" className="input" value={row.deliveryDays} onChange={(e) => updateQuotationOption(index, "deliveryDays", Number(e.target.value))}/></td><td><input type="date" className="input" value={row.validityDate} onChange={(e) => updateQuotationOption(index, "validityDate", e.target.value)}/></td><td>{quotationForm.options.length > 2 && <button type="button" onClick={() => setQuotationForm((current: any) => ({ ...current, options: current.options.filter((_: any, i: number) => i !== index) }))} className="row-action text-red-700"><Trash2 size={15}/></button>}</td></tr>)}</tbody></table></div><div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 p-4"><button type="button" onClick={() => setQuotationForm((current: any) => ({ ...current, options: [...current.options, { supplierName: "", total: 0, paymentTerms: "", deliveryDays: 0, validityDate: "", selected: false }] }))} className="btn-secondary"><Plus size={16}/>Adicionar proposta</button><button disabled={saving} className="btn-primary"><CheckCircle2 size={17}/>Aprovar mapa de cotaÃ§Ã£o</button></div></form></section>}
    <div className={mode === "list" && !selected ? "grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]" : "w-full space-y-5"}>
      <section className="panel overflow-hidden">
        {mode === "new" ? <form onSubmit={createOrder}>
          <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-[#041E54] via-[#0A2E7A] to-[#06225E] px-6 py-4 text-white"><div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-[#DC2626]/90" /><div className="pointer-events-none absolute inset-y-0 left-[54%] w-24 -skew-x-12 bg-[#1D4ED8]/80" /><div className="relative z-10 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><Wrench size={20} /></div><div><h3 className="text-lg font-extrabold">{editingOrderId ? "Editar Ordem de ServiÃ§o" : "Abertura da Ordem de ServiÃ§o"}</h3><p className="text-xs text-blue-100">Preencha os dados para formalizaÃ§Ã£o da O.S.</p></div></div><button type="button" onClick={() => { setEditingOrderId(""); setMode("list"); }} className="rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white ring-1 ring-white/25 hover:bg-white/25">Voltar</button></div></div>
          <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">
            <FuelField label="NÃºmero da O.S."><input readOnly className="input mt-1 bg-slate-100 font-bold" value={orderForm?.orderNumber || nextOrderNumber || ""}/></FuelField>

            <FuelField label="Data de abertura"><input type="date" className="input mt-1" value={orderForm?.startedAt || ""} onChange={(e) => setOrderForm({ ...orderForm, startedAt: e.target.value })}/></FuelField>

            <FuelField label="Tipo da O.S."><select className="input mt-1" value={orderForm?.orderKind || "purchase_service"} onChange={(e) => setOrderForm({ ...orderForm, orderKind: e.target.value, originMaintenanceOrderId: "" })}><option value="daily_maintenance">Operacional â€” mecÃ¢nicos</option><option value="purchase_service">Financeira / ADM â€” compras e serviÃ§os</option></select></FuelField>

            <FuelField label="Equipamento"><select required className="input mt-1" value={orderForm.equipmentId} onChange={(e) => setOrderForm({ ...orderForm, equipmentId: e.target.value })}><option value="">Selecione ID ou placa</option>{equipmentRows.map((row) => <option key={row.id} value={row.id}>{row.fleetNumber} â€¢ {row.plate || "Sem placa"} â€¢ {row.description}</option>)}</select></FuelField>

        {orderForm.orderKind === "purchase_service" && <FieldFuel label="O.S. operacional de origem"><select className="input mt-1" value={orderForm?.originMaintenanceOrderId || ""} onChange={(e) => { const oid = e.target.value; const orig = orders.find((r) => r.id === oid); setOrderForm({ ...orderForm, originMaintenanceOrderId: oid, equipmentId: orig?.equipmentId || orderForm.equipmentId, description: orig?.description ? orig.description : orderForm.description, cause: (orig as any)?.cause || (orderForm as any).cause } as any); }}><option value="">Compra direta â€” sem origem</option>{orders.filter((row) => row.orderKind === "daily_maintenance" && (!orderForm.equipmentId || row.equipmentId === orderForm.equipmentId)).map((row) => <option key={row.id} value={row.id}>{row.orderNumber} Â· {row.fleetNumber} Â· {String(row.description || row.maintenanceType || "").slice(0, 65)}</option>)}</select></FieldFuel>}

        {orderForm.orderKind === "purchase_service" && <FieldFuel label="Mapa de cotaÃ§Ã£o aprovado"><select className="input mt-1" value={orderForm?.quotationMapId || ""} onChange={(e) => setOrderForm({ ...orderForm, quotationMapId: e.target.value })}><option value="">Sem mapa â€” justificar no processo</option>{(typeof quotationMaps !== "undefined" && Array.isArray(quotationMaps) ? quotationMaps : []).map((row: any) => { const opts = Array.isArray(row?.options) ? row.options : []; const chosen = opts.filter((option: any) => option?.selected); return <option key={row.id} value={row.id}>{row.number} â€” {chosen.map((option: any) => option?.supplierName).filter(Boolean).join(", ") || "Sem fornecedor premiado"} â€” {(chosen.reduce((sum: number, option: any) => sum + Number(option?.totalCents || 0), 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</option>; })}</select></FieldFuel>}

        <FieldFuel label="Causa"><select required className="input mt-1" value={orderForm?.maintenanceType || ""} onChange={(e) => setOrderForm({ ...orderForm, maintenanceType: e.target.value, cause: e.target.value } as any)}><option value="">Selecione a causa</option><option value="AVARIA">AVARIA (Erro de operaÃ§Ã£o / Batida)</option><option value="DESGASTE NORMAL">DESGASTE NORMAL (Uso diÃ¡rio / PeÃ§a gasta)</option><option value="DANOS POR ACESSO">DANOS POR ACESSO (Pista ruim / Buracos / Poeira)</option><option value="FALHA INTERNA/DEFEITO">FALHA INTERNA/DEFEFEITO (PeÃ§a que quebra sozinha / Defeito de fÃ¡brica)</option></select></FieldFuel>

            <FuelField label="Status da O.S."><select className="input mt-1" value={orderForm?.maintenanceStatus || ""} onChange={(e) => setOrderForm({ ...orderForm, maintenanceStatus: e.target.value })}>{maintenanceStatuses.length ? maintenanceStatuses.map((row) => <option key={row.id} value={row.name}>{row.name}</option>) : <><option>Em lanÃ§amento</option><option>Aguardando assinatura da Ficha</option><option>Aguardando aprovaÃ§Ã£o da Ficha</option><option>Ficha aprovada</option><option>Em andamento</option><option>ConcluÃ­da</option></>}</select></FuelField>

        <FieldFuel label="Tipo de serviÃ§o"><select required className="input mt-1" value={orderForm?.serviceType || ""} onChange={(e) => setOrderForm({ ...orderForm, serviceType: e.target.value })}><option value="">Selecione o tipo de serviÃ§o</option>{maintenanceServiceTypes.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></FieldFuel>

            <FuelField label="Centro de custo"><input required list="maintenance-costs" className="input mt-1" value={orderForm?.costCenter || ""} onChange={(e) => setOrderForm({ ...orderForm, costCenter: e.target.value })} placeholder="Selecione um cadastro"/></FuelField>

            <FuelField label="Requisitante"><input list="maintenance-professionals" className="input mt-1" value={orderForm?.requestedBy || ""} onChange={(e) => setOrderForm({ ...orderForm, requestedBy: e.target.value })} placeholder="Selecione um profissional"/></FuelField>

            <FuelField label="Elaborador / mecÃ¢nico"><input list="maintenance-professionals" className="input mt-1" value={orderForm?.preparedBy || ""} onChange={(e) => setOrderForm({ ...orderForm, preparedBy: e.target.value })} placeholder="Selecione um profissional"/></FuelField>

            <FuelField label="Local da manutenÃ§Ã£o"><input list="maintenance-locations" className="input mt-1" value={orderForm?.maintenanceLocation || ""} onChange={(e) => setOrderForm({ ...orderForm, maintenanceLocation: e.target.value })} placeholder="Selecione um local"/></FuelField>

            <FuelField label="KM atual"><input type="number" min="0" className="input mt-1" value={orderForm?.kilometer ?? ""} onChange={(e) => setOrderForm({ ...orderForm, kilometer: e.target.value })}/></FuelField>

            <FuelField label="HorÃ­metro atual"><input type="number" min="0" className="input mt-1" value={orderForm?.hourmeter ?? ""} onChange={(e) => setOrderForm({ ...orderForm, hourmeter: e.target.value })}/></FuelField><FuelField label="Data de abertura"><input type="date" required className="input mt-1" value={orderForm?.startedAt || ""} onChange={(e) => setOrderForm({ ...orderForm, startedAt: e.target.value })}/></FuelField><FuelField label="Data de encerramento"><input type="date" className="input mt-1" value={orderForm?.closedAt || ""} onChange={(e) => setOrderForm({ ...orderForm, closedAt: e.target.value })}/></FuelField>

            <div className="md:col-span-2 xl:col-span-4"><div className="text-sm font-semibold">ClassificaÃ§Ã£o para a Ficha / ç”³è¯·è¡¨åˆ†ç±»</div><div className="mt-2 grid gap-2 md:grid-cols-3">{[{ value: "normal_repair", pt: "Reparo normal", cn: "Conserto de quebras ou desgaste natural de uso." }, { value: "accident_repair", pt: "ReparaÃ§Ã£o de acidentes", cn: "Batidas, sinistros, avarias ou danos por mau uso." }, { value: "maintenance", pt: "ManutenÃ§Ã£o", cn: "RevisÃ£o programada, troca de Ã³leo e filtros." }].map((option) => <label key={option.value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${orderForm.maintenanceFormType === option.value ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white"}`}><input type="radio" name="maintenance-form-type" className="h-4 w-4 accent-blue-700" checked={orderForm.maintenanceFormType === option.value} onChange={() => setOrderForm({ ...orderForm, maintenanceFormType: option.value })}/><span><span className="block font-bold">{option.pt}</span><span className="text-xs text-slate-500">{option.cn}</span></span></label>)}</div></div>

            <div className="md:col-span-2 xl:col-span-3"><FuelField label="ObservaÃ§Ã£o / descriÃ§Ã£o da necessidade ou defeito"><textarea required className="input mt-1 min-h-24" value={orderForm?.description || ""} onChange={(e) => setOrderForm({ ...orderForm, description: e.target.value })} placeholder="Informe a observaÃ§Ã£o geral da ordem de serviÃ§o"/></FuelField>
</div>
          </div>
          <div className="border-t border-slate-200 bg-slate-50 p-5">{orderForm.orderKind === "purchase_service" ? <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900"><strong>Ficha de Pedido:</strong> abra a O.S. primeiro, lance todos os produtos e serviÃ§os com seus respectivos fornecedores e somente depois solicite a aprovaÃ§Ã£o da Ficha.</div> : <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-blue-700" checked={orderForm.notifyLessor} onChange={(e) => setOrderForm({ ...orderForm, notifyLessor: e.target.checked })}/>Preparar aviso por e-mail ao locador</label>}</div>
          <div className="flex justify-end gap-2 border-t border-slate-200 p-4"><button type="button" onClick={() => { setEditingOrderId(""); setMode("list"); }} className="btn-secondary">Cancelar</button><button disabled={saving} className="btn-primary"><CheckCircle2 size={17}/>{saving ? "Salvando..." : editingOrderId ? "Salvar alteraÃ§Ãµes" : "Abrir O.S."}</button></div>
        
  </form> : selected ? <div className="space-y-5">
  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#041E54] via-[#0A2E7A] to-[#06225E] px-6 py-4 text-white shadow-lg">
    <div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-[#DC2626]/90" />
    <div className="pointer-events-none absolute inset-y-0 left-[54%] w-24 -skew-x-12 bg-[#1D4ED8]/80" />
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><Wrench size={20} /></div>
        <div><h3 className="text-lg font-extrabold tracking-tight">Ordem de ServiÃ§os</h3><p className="text-xs text-blue-100">GestÃ£o de manutenÃ§Ã£o, peÃ§as e serviÃ§os</p></div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-lg bg-white/15 px-3 py-1.5 ring-1 ring-white/20">O.S. nÂº: <strong>{selected.orderNumber}</strong></span>
        <span className="rounded-lg bg-white/15 px-3 py-1.5 ring-1 ring-white/20">Data: <strong>{selected.startedAt || "-"}</strong></span><button type="button" onClick={() => { setSelected(null); setEditingItemId(""); setItemForm(emptyItem); setMessage(""); }} className="rounded-lg bg-white px-3 py-1.5 text-slate-900 font-bold hover:bg-slate-100 transition">Voltar</button>
      </div>
    </div>
  </div>
  <div className="grid gap-4 lg:grid-cols-3">
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="text-base font-extrabold text-[#061E52]">Detalhes da Ordem de ServiÃ§o</div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">{selected.fleetNumber} Â· {selected.plate || "Sem placa"} Â· {selected.equipmentDescription}</span>
          {selected.status !== "closed" && <button type="button" onClick={() => editOrder(selected)} className="btn-secondary text-xs"><Pencil size={14} />Alterar / editar</button>}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">NÃºmero da O.S.</div><div className="mt-1 text-sm font-extrabold text-slate-900">{selected.orderNumber}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Abertura</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.startedAt || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Encerramento</div><div className="mt-1 text-sm font-bold text-slate-900">{(selected.closedAt || (selected.orderKind === "purchase_service" ? selected.startedAt : "")) || "Em aberto"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Status da O.S.</div><div className="mt-1"><Badge tone={maintenanceStatusTone(selected.maintenanceStatus)}>{selected.maintenanceStatus || orderWorkflowStatus(selected).label}</Badge></div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">SituaÃ§Ã£o do fluxo</div><div className="mt-1 text-sm font-bold text-slate-900">{orderWorkflowStatus(selected).label}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Tipo de manutenÃ§Ã£o</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.maintenanceType || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Tipo de serviÃ§o</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.serviceType || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">ClassificaÃ§Ã£o da Ficha</div><div className="mt-1 text-xs font-bold text-slate-900">{selected.maintenanceFormType === "accident_repair" ? "ReparaÃ§Ã£o de acidentes" : selected.maintenanceFormType === "maintenance" ? "ManutenÃ§Ã£o" : "Reparo normal"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">Centro de custo</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.costCenter || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">ResponsÃ¡vel</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.preparedByName || selected.preparedBy || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">KM</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.kilometer?.toString() || "-"}</div></div>
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3"><div className="text-[11px] font-bold uppercase text-slate-500">HorÃ­metro</div><div className="mt-1 text-sm font-bold text-slate-900">{selected.hourmeter?.toString() || "-"}</div></div>
      </div>
      <div className="mt-3 rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5"><div className="text-[11px] font-bold uppercase text-slate-500">DescriÃ§Ã£o</div><div className="mt-1 min-h-[48px] text-sm text-slate-800">{selected.description || "-"}</div></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <div className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-2.5 ring-1 ring-blue-100"><div><div className="text-xs font-bold text-slate-600">Total da O.S.</div><div className="text-lg font-black text-[#061E52]">{items.reduce((s: number, r: any) => s + Number(r.totalCents || 0) / 100, 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div></div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => { setSelected(null); setItems([]); setMode("list"); }} className="btn-secondary">Voltar Ã  lista</button>
          {selected.orderKind === "purchase_service" && <>
            <button type="button" disabled={!items.length} onClick={printRequestSheet} className="btn-secondary disabled:opacity-50"><Printer size={16} />Exportar PDF / Ficha</button>
            <button type="button" disabled={!items.length} onClick={async () => { try { await exportMaintenanceOrderXlsx({ ...selected, companyId }, items); if (selected.status !== "closed") { await offlineRequest("/api/maintenance", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, maintenanceOrderId: selected.id, action: "mark_printed" }) }); await loadOrders(selected.id); } } catch (e: any) { setMessage(e?.message || "Erro ao exportar ficha Excel."); } }} className="btn-secondary disabled:opacity-50"><Download size={16} />Exportar Excel (.xlsx)</button>
            {selected.approvalStatus === "not_requested" && <button type="button" disabled={!items.length || saving} onClick={() => approvalAction("request_approval")} className="rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-red-700 disabled:opacity-50">Solicitar aprovaÃ§Ã£o da Ficha</button>}
          </>}
        </div>
      </div>
    </div>
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h4 className="text-sm font-extrabold text-[#061E52]">Fluxo da Ordem de ServiÃ§o</h4><div className="mt-3 space-y-2.5"><Progress label="1. FormalizaÃ§Ã£o e lanÃ§amento" value="ConcluÃ­do" /><Progress label="2. Ficha aprovada" value={selected.approvalStatus === "approved" ? "Aprovada" : "Pendente"} /><Progress label="3. O.S. e execuÃ§Ã£o" value={selected.maintenanceStatus || "Em execuÃ§Ã£o"} /><Progress label="4. Pagamento" value="Empresa ou locador" /><Progress label="5. ApropriaÃ§Ã£o" value="Linha 41 reembolso" /></div></div>
      <div className="rounded-2xl bg-[#061E52] p-5 text-white shadow-md"><h4 className="flex items-center gap-2 text-sm font-extrabold"><DollarSign size={17} />Regra financeira</h4><p className="mt-2 text-xs leading-relaxed text-blue-100">Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra automaticamente como reembolso na linha 41 da ApropriaÃ§Ã£o.</p></div>
    </div>
  </div>
{selected.orderKind === "purchase_service" && <div className="space-y-4">
    {selected.status !== "closed" && <form onSubmit={addItem} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2 text-base font-extrabold text-[#061E52]"><Plus size={18} />PeÃ§as e ServiÃ§os â€” Adicionar Item</div>
      <div className="grid items-end gap-3 md:grid-cols-6">
        <FieldFuel label="Tipo *"><select className="input mt-1" value={itemForm.itemType} onChange={(e) => setItemForm({ ...itemForm, itemType: e.target.value })}><option value="part">PeÃ§a</option><option value="service">ServiÃ§o</option></select></FieldFuel>
        <FieldFuel label="Produto / ServiÃ§o *"><select required className="input mt-1" value={itemForm.productService} onChange={(e) => { const product = maintenanceProducts.find((row) => row.name === e.target.value); setItemForm({ ...itemForm, productService: e.target.value, serviceClass: product?.category || itemForm.serviceClass }); }}><option value="">Selecione um item...</option>{maintenanceProducts.filter((row) => itemForm.itemType === "service" ? row.itemType === "service" : row.itemType !== "service").map((row) => <option key={row.id} value={row.name}>{row.code} Â· {row.name}</option>)}</select></FieldFuel>
        <FieldFuel label="Quantidade *"><input required type="number" min="0.001" step="0.001" className="input mt-1" value={itemForm.quantity} onChange={(e) => setItemForm({ ...itemForm, quantity: Number(e.target.value) })} /></FieldFuel>
        <FieldFuel label="Vlr. UnitÃ¡rio (R$) *"><input required type="number" min="0" step="0.01" placeholder="R$ 0,00" className="input mt-1" value={itemForm.unitPrice ? itemForm.unitPrice : ""} onChange={(e) => setItemForm({ ...itemForm, unitPrice: e.target.value === "" ? 0 : Number(e.target.value) })} /></FieldFuel>
        <FieldFuel label="Desconto (R$)"><input type="number" min="0" step="0.01" placeholder="R$ 0,00" className="input mt-1" value={itemForm.discount ? itemForm.discount : ""} onChange={(e) => setItemForm({ ...itemForm, discount: e.target.value === "" ? 0 : Number(e.target.value) })} /></FieldFuel>
        <div><span className="text-xs font-semibold text-slate-600">Total do Item</span><div className="mt-1 flex h-[42px] items-center rounded-xl border border-blue-200 bg-blue-50 px-3 text-sm font-black text-[#061E52]">{(Math.max(0, Number(itemForm.quantity) * Number(itemForm.unitPrice) - Number(itemForm.discount || 0))).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <FieldFuel label="Origem / Movimento *"><select className="input mt-1" value={itemForm.itemOrigin} onChange={(e) => { const origin = e.target.value; setItemForm({ ...itemForm, itemOrigin: origin, paymentResponsibility: origin === "lessor_purchase" ? "lessor" : itemForm.paymentResponsibility, supplierName: origin === "stock_withdrawal" ? "" : itemForm.supplierName }); }}><option value="direct_purchase">Compra direta para esta O.S.</option><option value="stock_withdrawal">Retirada do estoque</option><option value="lessor_purchase">Compra pelo locador Â· reembolso</option></select></FieldFuel>
        <FieldFuel label="Fornecedor *"><select required={itemForm.itemOrigin !== "stock_withdrawal"} disabled={itemForm.itemOrigin === "stock_withdrawal"} className="input mt-1 disabled:bg-slate-100" value={itemForm.supplierName} onChange={(e) => setItemForm({ ...itemForm, supplierName: e.target.value })}><option value="">{itemForm.itemOrigin === "stock_withdrawal" ? "Estoque interno" : "Selecione o fornecedor..."}</option>{maintenanceSuppliers.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></FieldFuel>
        <FieldFuel label="Pagamento / Responsabilidade *"><select className="input mt-1" value={itemForm.paymentResponsibility} onChange={(e) => setItemForm({ ...itemForm, paymentResponsibility: e.target.value })}><option value="company">Empresa paga Â· custo da obra</option><option value="lessor">Locador paga Â· reembolso na mediÃ§Ã£o</option><option value="company_charge_lessor">Empresa paga Â· descontar do locador</option></select></FieldFuel>
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[260px]"><FieldFuel label="ObservaÃ§Ã£o do Item"><input className="input mt-1" value={itemForm.observation} onChange={(e) => setItemForm({ ...itemForm, observation: e.target.value })} placeholder="Detalhes do item, justificativa ou aplicaÃ§Ã£o..." /></FieldFuel></div>
        <button type="submit" className="btn-primary h-[42px]"><Plus size={16} />{editingItemId ? "Salvar item" : "Adicionar Item"}</button>
      </div>
    </form>}
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-3 text-sm font-extrabold text-[#061E52]">Itens da Ordem de ServiÃ§os</div>
      <div className="overflow-x-auto">
        <table className="min-w-[980px] w-full text-left text-xs">
          <thead className="bg-[#061E52] text-white"><tr><th className="px-3 py-2.5">#</th><th className="px-3 py-2.5">Tipo</th><th className="px-3 py-2.5">Produto / ServiÃ§o</th><th className="px-3 py-2.5">Fornecedor</th><th className="px-3 py-2.5">Qtd.</th><th className="px-3 py-2.5">Vlr. Unit. (R$)</th><th className="px-3 py-2.5">Desconto (R$)</th><th className="px-3 py-2.5">Vlr. Item (R$)</th><th className="px-3 py-2.5">Pagamento</th><th className="px-3 py-2.5">AÃ§Ãµes</th></tr></thead>
          <tbody>{items.length ? items.map((row: any, idx: number) => <tr key={row.id} className="border-b border-slate-100"><td className="px-3 py-2.5 font-bold">{idx + 1}</td><td className="px-3 py-2.5">{row.itemType === "service" ? "ServiÃ§o" : "PeÃ§a"}</td><td className="px-3 py-2.5 font-semibold">{row.productService}</td><td className="px-3 py-2.5">{row.supplierName || "Estoque interno"}</td><td className="px-3 py-2.5">{Number(row.quantityMilli) / 1000}</td><td className="px-3 py-2.5">{(Number(row.unitPriceCents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td className="px-3 py-2.5">{(Number(row.discountCents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td className="px-3 py-2.5 font-bold">{(Number(row.totalCents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td className="px-3 py-2.5"><Badge tone={row.paymentResponsibility === "company" ? "blue" : "amber"}>{row.paymentResponsibility === "lessor" ? "Reembolso" : row.paymentResponsibility === "company_charge_lessor" ? "Desconto locador" : "Custo obra"}</Badge></td><td className="px-3 py-2.5">{selected.status !== "closed" && <div className="flex flex-wrap gap-1.5"><button type="button" onClick={() => editItem(row)} className="row-action"><Pencil size={13} />Editar</button><button type="button" onClick={() => void deleteItem(row)} className="row-action text-rose-700 hover:bg-rose-50"><Trash2 size={13} />Excluir</button></div>}</td></tr>) : <tr><td colSpan={10} className="py-8 text-center text-slate-500">Nenhum item lanÃ§ado ainda.</td></tr>}</tbody>
        </table>
      </div>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 text-sm font-extrabold text-[#061E52]">Totais da OS</div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-blue-50 p-3.5 ring-1 ring-blue-100"><div className="text-xs font-semibold text-slate-600">Total Bruto</div><div className="mt-1 text-lg font-black text-[#061E52]">{items.reduce((s: number, r: any) => s + (Number(r.totalCents || 0) + Number(r.discountCents || 0)) / 100, 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>
        <div className="rounded-xl bg-red-50 p-3.5 ring-1 ring-red-100"><div className="text-xs font-semibold text-slate-600">Total Desconto</div><div className="mt-1 text-lg font-black text-[#DC2626]">{items.reduce((s: number, r: any) => s + Number(r.discountCents || 0) / 100, 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>
        <div className="rounded-xl bg-[#061E52] p-3.5 text-white"><div className="text-xs font-semibold text-blue-200">Total da Ordem de ServiÃ§os</div><div className="mt-1 text-lg font-black">{items.reduce((s: number, r: any) => s + Number(r.totalCents || 0) / 100, 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>
      </div>
    </div>
  </div>}
</div> : <><div className="panel-head items-end"><div><h3>Fila de Ordens de ServiÃ§o</h3><div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={() => setOrderFolderTab("purchase_service")} className={orderFolderTab === "purchase_service" ? "btn-primary" : "btn-secondary"}>O.S. Financeira / Compras ({visibleOrders.filter((r) => r.orderKind !== "daily_maintenance").length})</button><button type="button" onClick={() => setOrderFolderTab("daily_maintenance")} className={orderFolderTab === "daily_maintenance" ? "btn-primary" : "btn-secondary"}>O.S. Operacional â€” FrotaManu ({visibleOrders.filter((r) => r.orderKind === "daily_maintenance").length})</button></div><p>{visibleOrders.length} registro(s). A tela inicia mostrando somente as O.S. que ainda precisam de aÃ§Ã£o.</p></div><div className="flex flex-wrap gap-2"><label className="flex min-w-72 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"><Search size={16}/><input className="w-full bg-transparent text-sm outline-none" value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} placeholder="Buscar O.S., ID/frota ou placa"/></label><select className="input min-w-64" value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)}><option value="pending_actions">Somente pendÃªncias</option><option value="all">Todas as O.S.</option><option value="entry">Em lanÃ§amento</option><option value="awaiting_signature">Aguardando assinatura da Ficha</option><option value="pending_approval">Aguardando aprovaÃ§Ã£o da Ficha</option><option value="approved">Ficha aprovada</option><option value="operational">Operacional em andamento</option><option value="closed">ConcluÃ­das</option></select></div></div><div className="overflow-x-auto"><table className="min-w-[1050px]"><thead><tr><th>NÃºmero</th><th>Tipo</th><th>Equipamento</th><th>Abertura</th><th>Encerramento / saÃ­da</th><th>Causa</th><th>Centro de custo</th><th>Status da O.S.</th><th>AÃ§Ãµes</th></tr></thead><tbody>{visibleOrders.filter((row) => orderFolderTab === "daily_maintenance" ? row.orderKind === "daily_maintenance" : row.orderKind !== "daily_maintenance").length ? visibleOrders.filter((row) => orderFolderTab === "daily_maintenance" ? row.orderKind === "daily_maintenance" : row.orderKind !== "daily_maintenance").map((row) => { const workflow = orderWorkflowStatus(row); return <tr key={row.id}><td className="font-semibold">{row.orderNumber}</td><td><Badge tone={row.orderKind === "daily_maintenance" ? "blue" : "amber"}>{row.orderKind === "daily_maintenance" ? "Operacional" : "Compras e serviÃ§os"}</Badge></td><td><div className="font-semibold">ID {row.fleetNumber}</div><div className="text-xs text-slate-500">{row.plate || "Sem placa"}</div></td><td>{row.startedAt?.split("-").reverse().join("/")}</td><td>{row.closedAt ? String(row.closedAt).slice(0, 10).split("-").reverse().join("/") : "-"}</td><td>{(() => { const rawC = String((row as any).cause || "").trim(); if (rawC) return rawC; const desc = String(row.description || ""); if (desc.includes(" â€” ")) return desc.split(" â€” ").at(0); return row.maintenanceType; })()}</td><td>{row.costCenter || "â€”"}</td><td className="min-w-[185px]"><select className="input min-w-[175px] py-1 text-xs font-semibold" value={row.status === "closed" ? "Conclu\u00eddo" : (row.maintenanceStatus || workflow.label)} onChange={async (e) => { const nextStatus = e.target.value; const res = await offlineRequest("/api/maintenance", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, maintenanceOrderId: row.id, action: "set_status", maintenanceStatus: nextStatus }) }); if (res.ok) await loadCompany(companyId); }}><option value="Em lanÃ§amento">Em lanÃ§amento</option><option value="Aguardando Assinatura">Aguardando Assinatura</option><option value="Aguardando AprovaÃ§Ã£o">Aguardando AprovaÃ§Ã£o</option><option value="Ficha aprovada">Ficha aprovada</option><option value="Em compra / cotaÃ§Ã£o">Em compra / cotaÃ§Ã£o</option><option value="Em execuÃ§Ã£o">Em execuÃ§Ã£o</option><option value="ConcluÃ­do">ConcluÃ­do</option><option value="Cancelado">Cancelado</option></select><div className="mt-1 text-xs text-slate-500">Fluxo: {workflow.label}</div></td><td><div className="flex flex-wrap gap-2"><button onClick={() => openOrder(row)} className="row-action">{row.status === "closed" ? "Visualizar" : "Abrir"}</button>{row.status === "closed" && <ReopenRequestButton companyId={companyId} module="maintenance" entityType="maintenance_order" entityId={row.id} label={`O.S. ${row.orderNumber}`} snapshot={row} onSent={setMessage}/>}<DeletionRequestButton companyId={companyId} module="maintenance" entityType="maintenance_order" entityId={row.id} label={`O.S. ${row.orderNumber}`} snapshot={row} onSent={setMessage}/></div></td></tr>; }) : <tr><td colSpan={9} className="py-10 text-center text-slate-500">Nenhuma O.S. encontrada para este filtro.</td></tr>}</tbody></table></div></>}
        {message && <div className="border-t border-slate-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-900">{message}</div>}
      </section>
      {mode === "list" && !selected && <aside className="space-y-4"><div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-sm font-extrabold text-[#061E52]">Fluxo da Ordem de ServiÃ§o</h3><div className="mt-4 space-y-3"><Progress label="1. SolicitaÃ§Ã£o e orÃ§amento" value="Conferir"/><Progress label="2. Ficha aprovada" value="ObrigatÃ³ria"/><Progress label="3. O.S. e execuÃ§Ã£o" value="Registrar"/><Progress label="4. Pagamento" value="Empresa ou locador"/><Progress label="5. ApropriaÃ§Ã£o" value="ApÃ³s concluir"/></div></div><div className="rounded-2xl bg-[#0b1930] p-5 text-white"><h3 className="font-bold">Regra financeira</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Pagamento direto pela empresa exige Nota Fiscal vinculada Ã  O.S. Pagamento pelo locador entra como reembolso somente depois da conferÃªncia e conclusÃ£o.</p></div></aside>}
    </div>
  </div>;
}

function MaintenancePageLegacy({ setModal }: { setModal: (s: string) => void }) {
  const [orderKind, setOrderKind] = useState<"daily" | "purchase">("purchase");
  const [tab, setTab] = useState<"order" | "items">("order");
  const [closed, setClosed] = useState(false);
  const [originOrder, setOriginOrder] = useState("OS-MEC-02601");
  const [message, setMessage] = useState("");
  const [items, setItems] = useState([
    { id: "1", type: "PeÃ§a", name: "FILTRO AR APE7590", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 250, invoice: "2580", supplier: "ACN ROBERTO", payment: "SEPCO1", category: "Preventiva" },
  ]);
  const [item, setItem] = useState({ type: "PeÃ§a", name: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 0, invoice: "", supplier: "", payment: "SEPCO1", category: "Preventiva" });
  const total = items.reduce((sum, current) => sum + current.quantity * current.unit, 0);
  function addItem(event: React.FormEvent) {
    event.preventDefault();
    if (!item.name || item.quantity <= 0) return setMessage("Informe a peÃ§a ou serviÃ§o e a quantidade.");
    setItems((current) => [...current, { ...item, id: crypto.randomUUID() }]);
    setItem((current) => ({ ...current, name: "", quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), unit: 0, invoice: "" }));
    setMessage("Item incluÃ­do na O.S. A apropriaÃ§Ã£o serÃ¡ atualizada somente apÃ³s a conclusÃ£o.");
  }
  function finish() {
    if (!items.length) return setMessage("Inclua pelo menos uma peÃ§a ou serviÃ§o antes de concluir.");
    setClosed(true);
    setMessage("O.S. concluÃ­da. PeÃ§as e serviÃ§os enviados para a apropriaÃ§Ã£o.");
  }
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-3">
        <button onClick={() => setOrderKind("daily")} className={orderKind === "daily" ? "btn-primary" : "btn-secondary"}><Wrench size={17}/>O.S. MecÃ¢nica diÃ¡ria</button>
        <button onClick={() => setOrderKind("purchase")} className={orderKind === "purchase" ? "btn-primary" : "btn-secondary"}><FileText size={17}/>O.S. Compra e serviÃ§os</button>
      </div>
      {orderKind === "daily" ? <DailyMaintenanceOrder setModal={setModal}/> : <div className="grid gap-5 xl:grid-cols-[1fr_310px]">
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
          <button onClick={() => setTab("order")} className={tab === "order" ? "btn-primary" : "btn-secondary"}>Ordem de serviÃ§o</button>
          <button onClick={() => setTab("items")} className={tab === "items" ? "btn-primary" : "btn-secondary"}>PeÃ§as e serviÃ§os</button>
          <div className="ml-auto text-right"><div className="text-xs text-slate-500">Total da O.S.</div><div className="text-lg font-bold">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>
        </div>
        {tab === "order" ? <div className="p-5">
          <div className="grid gap-4 md:grid-cols-4">
            <MaintenanceInfo label="NÃºmero" value="OS-26005"/><MaintenanceInfo label="Data de emissÃ£o" value="24/09/2026"/><MaintenanceInfo label="Requisitante" value="Adaildo da Silva"/><MaintenanceInfo label="Elaborador" value="JÃºlia"/>
            <MaintenanceInfo label="Equipamento" value="001 - QWJ-9994"/><MaintenanceInfo label="Marca" value="VW Amarok"/><MaintenanceInfo label="Tipo" value="Pick-up 4x4"/><MaintenanceInfo label="RequisiÃ§Ã£o" value="052311"/>
            <MaintenanceInfo label="Tipo de manutenÃ§Ã£o" value="Preventiva"/><MaintenanceInfo label="Local" value="Terceirizado"/><MaintenanceInfo label="Centro de custos" value="Canto do Buriti"/><MaintenanceInfo label="Tipo de serviÃ§o" value="Preventiva"/>
            <MaintenanceInfo label="KM atual" value="123.456"/><MaintenanceInfo label="HorÃ­metro" value="â€”"/><MaintenanceInfo label="Status" value={closed ? "ConcluÃ­da" : "Aberta"}/><MaintenanceInfo label="Data de encerramento" value={closed ? "24/09/2026" : "â€”"}/>
          </div>
          <div className="mt-4 grid gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 md:grid-cols-[1fr_2fr]">
            <FuelField label="O.S. operacional de origem">
              <select disabled={closed} className="input mt-1 bg-white" value={originOrder} onChange={(e) => setOriginOrder(e.target.value)}>
                <option value="">Abertura direta â€” sem O.S. operacional</option>
                <option value="OS-MEC-02601">OS-MEC-02601 â€” Frota 208 â€” Motor</option>
                <option value="OS-MEC-02598">OS-MEC-02598 â€” Frota 208 â€” Sistema elÃ©trico</option>
              </select>
            </FuelField>

            <div className="self-end pb-2 text-sm text-blue-800">{originOrder ? <>Vinculada Ã  manutenÃ§Ã£o <strong>{originOrder}</strong>. Os custos seguem para a apropriaÃ§Ã£o, mas a situaÃ§Ã£o operacional continua controlada pela O.S. mecÃ¢nica.</> : <>Compra ou serviÃ§o direto, sem alterar a situaÃ§Ã£o operacional do equipamento.</>}</div>
          </div>
          <div className="mt-4 rounded-xl bg-slate-50 p-4"><div className="text-xs font-semibold uppercase text-slate-500">ObservaÃ§Ã£o</div><p className="mt-1 text-sm">RevisÃ£o preventiva e substituiÃ§Ã£o de filtros.</p></div>
          <div className="mt-5 flex flex-wrap gap-2"><button onClick={() => setTab("items")} className="btn-primary">Adicionar peÃ§as e serviÃ§os</button><button onClick={() => setModal("nova o.s.")} className="btn-secondary"><Plus size={17}/>Nova O.S.</button></div>
        </div> : <div>
          <form onSubmit={addItem} className="grid gap-3 border-b border-slate-200 bg-slate-50 p-4 md:grid-cols-4">
            <FuelField label="Tipo"><select disabled={closed} className="input mt-1" value={item.type} onChange={(e) => setItem({ ...item, type: e.target.value })}><option>PeÃ§a</option><option>ServiÃ§o</option></select></FuelField>

            <FuelField label="Produto / serviÃ§o"><input disabled={closed} className="input mt-1" value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} placeholder="Selecione ou descreva"/></FuelField>

            <FuelField label="Quantidade"><input disabled={closed} type="number" min="0.001" step="0.001" className="input mt-1" value={item.quantity} onChange={(e) => setItem({ ...item, quantity: Number(e.target.value) })}/></FuelField>

            <FuelField label="PreÃ§o unitÃ¡rio"><input disabled={closed} type="number" min="0" step="0.01" className="input mt-1" value={item.unit} onChange={(e) => setItem({ ...item, unit: Number(e.target.value) })}/></FuelField>

            <FuelField label="Nota fiscal"><input disabled={closed} className="input mt-1" value={item.invoice} onChange={(e) => setItem({ ...item, invoice: e.target.value })}/></FuelField>

            <FuelField label="Fornecedor"><input disabled={closed} className="input mt-1" value={item.supplier} onChange={(e) => setItem({ ...item, supplier: e.target.value })}/></FuelField>

            <FuelField label="Pagamento"><select disabled={closed} className="input mt-1" value={item.payment} onChange={(e) => setItem({ ...item, payment: e.target.value })}><option>SEPCO1</option><option>Locador</option></select></FuelField>

            <FuelField label="Classe / categoria"><select disabled={closed} className="input mt-1" value={item.category} onChange={(e) => setItem({ ...item, category: e.target.value })}><option>Preventiva</option><option>Corretiva</option><option>Avaria</option><option>Borracharia</option><option>Lava-jato</option><option>LubrificaÃ§Ã£o</option></select></FuelField>

            <div className="md:col-span-4"><button disabled={closed} className="btn-primary"><Plus size={17}/>Incluir item</button></div>
          </form>
          <div className="overflow-x-auto"><table className="min-w-[950px]"><thead><tr><th>Produto / serviÃ§o</th><th>Tipo</th><th>Qtde.</th><th>PreÃ§o unit.</th><th>Total</th><th>NF</th><th>Fornecedor</th><th>Pagamento</th><th>Destino na apropriaÃ§Ã£o</th></tr></thead><tbody>{items.map((row) => <tr key={row.id}><td className="font-semibold">{row.name}</td><td>{row.type}</td><td>{row.quantity}</td><td>{row.unit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td className="font-semibold">{(row.quantity * row.unit).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td>{row.invoice || "â€”"}</td><td>{row.supplier || "â€”"}</td><td>{row.payment}</td><td><Badge tone={row.payment === "Locador" ? "amber" : "blue"}>{row.payment === "Locador" ? "Reembolso de avarias" : row.category}</Badge></td></tr>)}</tbody></table></div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4"><span className="text-sm text-slate-500">Itens da O.S. aberta nÃ£o entram na apropriaÃ§Ã£o.</span><button disabled={closed} onClick={finish} className="btn-primary"><CheckCircle2 size={17}/>{closed ? "O.S. concluÃ­da" : "Concluir O.S. e alimentar apropriaÃ§Ã£o"}</button></div>
        </div>}
        {message && <div className="border-t border-slate-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700">{message}</div>}
      </section>
      <aside className="space-y-4"><div className="panel p-5"><h3 className="font-bold">Fluxo financeiro</h3><div className="mt-4 space-y-3"><Progress label="Origem operacional" value={originOrder || "Abertura direta"}/><Progress label="PeÃ§as e serviÃ§os" value={`${items.length} item(ns)`}/><Progress label="Valor total" value={total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}/><Progress label="ApropriaÃ§Ã£o" value={closed ? "Alimentada" : "Aguardando conclusÃ£o"}/></div></div><div className="rounded-2xl bg-[#0b1930] p-5 text-white"><h3 className="font-bold">Regra do locador</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Quando o pagamento estiver como Locador, o valor serÃ¡ lanÃ§ado automaticamente em Reembolso de avarias apÃ³s a conclusÃ£o da O.S.</p></div></aside>
    </div>}
    </div>
  );
}

function DailyMaintenanceOrder({ setModal }: { setModal: (s: string) => void }) {
  const [closed, setClosed] = useState(false);
  return <div className="grid gap-5 xl:grid-cols-[1fr_310px]">
    <section className="panel p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-bold">O.S. MecÃ¢nica diÃ¡ria</h3><p className="text-sm text-slate-500">Registro operacional aberto pelos mecÃ¢nicos.</p></div><Badge tone={closed ? "green" : "amber"}>{closed ? "ConcluÃ­da" : "Em andamento"}</Badge></div>
      <div className="mt-5 grid gap-4 md:grid-cols-4"><MaintenanceInfo label="NÃºmero" value="OS-MEC-02601"/><MaintenanceInfo label="Data de abertura" value="24/09/2026"/><MaintenanceInfo label="MecÃ¢nico" value="Carlos Souza"/><MaintenanceInfo label="Requisitante" value="Supervisor Transporte"/><MaintenanceInfo label="Equipamento" value="208 - PDS-4E66"/><MaintenanceInfo label="KM atual" value="55.204"/><MaintenanceInfo label="HorÃ­metro" value="1.848"/><MaintenanceInfo label="Local" value="Oficina do canteiro"/><MaintenanceInfo label="Tipo" value="Corretiva"/><MaintenanceInfo label="Sistema" value="Motor"/><MaintenanceInfo label="Centro de custos" value="Canto do Buriti"/><MaintenanceInfo label="SituaÃ§Ã£o" value={closed ? "Liberado" : "Em manutenÃ§Ã£o"}/></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-slate-200 p-4"><div className="text-xs font-semibold uppercase text-slate-400">Defeito informado</div><p className="mt-2 text-sm">Perda de potÃªncia e ruÃ­do no motor.</p></div><div className="rounded-xl border border-slate-200 p-4"><div className="text-xs font-semibold uppercase text-slate-400">ServiÃ§o executado</div><p className="mt-2 text-sm">DiagnÃ³stico, reaperto e teste operacional.</p></div></div>
      <div className="mt-5 flex flex-wrap gap-2"><button disabled={closed} onClick={() => setClosed(true)} className="btn-primary"><CheckCircle2 size={17}/>{closed ? "Equipamento liberado" : "Concluir serviÃ§o e liberar equipamento"}</button><button onClick={() => setModal("nova o.s.")} className="btn-secondary"><Plus size={17}/>Nova O.S. diÃ¡ria</button></div>
    </section>
    <aside className="space-y-4"><div className="panel p-5"><h3 className="font-bold">IntegraÃ§Ã£o operacional</h3><div className="mt-4 space-y-3"><Progress label="HistÃ³rico do equipamento" value="Atualizado"/><Progress label="Parte diÃ¡ria" value={closed ? "PerÃ­odo encerrado" : "Status M"}/><Progress label="Dias parados" value={closed ? "Calculados" : "Em contagem"}/><Progress label="ApropriaÃ§Ã£o financeira" value="Sem valor direto"/></div></div><div className="rounded-2xl bg-blue-700 p-5 text-white"><h3 className="font-bold">Quando houver compra</h3><p className="mt-2 text-sm leading-relaxed text-blue-100">PeÃ§as compradas ou serviÃ§os terceirizados devem ser registrados na O.S. Compra e serviÃ§os, vinculada a esta manutenÃ§Ã£o.</p></div></aside>
  </div>;
}

function MaintenanceInfo({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-slate-200 p-3"><div className="text-xs font-semibold uppercase text-slate-400">{label}</div><div className="mt-1 text-sm font-semibold">{value}</div></div>;
}
function Contracts({ query, setQuery, setModal: _setModal }: { query: string; setQuery: (s: string) => void; contracts: any[]; setModal: (s: string) => void }) {
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState("");
  const [rows, setRows] = useState<any[]>([]), [detail, setDetail] = useState<any | null>(null), [equipmentOptions, setEquipmentOptions] = useState<any[]>([]), [projectOptions, setProjectOptions] = useState<any[]>([]);
  const [supplierOptions, setSupplierOptions] = useState<any[]>([]), [activeTab, setActiveTab] = useState("Contratos"), [showCreate, setShowCreate] = useState(false), [documentType, setDocumentType] = useState("Proposta assinada");
  const [createDraft, setCreateDraft] = useState<any>({ number: "", object: "", contractType: "LocaÃ§Ã£o sem mÃ£o de obra", documentKind: "initial", parentContractId: "", amendmentNumber: 0, supplierId: "", projectName: "", startsAt: "", endsAt: "", equipmentId: "", equipmentSearch: "", quantity: "1", monthlyEquipment: "", monthlyOperator: "", mobilization: "", demobilization: "" });
  const [message, setMessage] = useState(""), [adding, setAdding] = useState(false), [saving, setSaving] = useState(false);
  const [editingContract, setEditingContract] = useState(false), [contractDraft, setContractDraft] = useState<any>({});
  const [formalizationDraft, setFormalizationDraft] = useState({ status: "not_informed", note: "" });
  const [editingItemId, setEditingItemId] = useState(""), [itemDraft, setItemDraft] = useState<any>({});
  const emptyItem = { equipmentId: "", startsAt: "", endsAt: "", billingMode: "Mensal", monthlyEquipment: 0, monthlyOperator: 0, mobilization: 0, demobilization: 0, quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), status: "mobilized" };
  const [item, setItem] = useState<any>(emptyItem);
  async function load(id = companyId) {
    if (!id) return;
    const [response, optionsResponse, projectsResponse] = await Promise.all([
      fetch(`/api/contracts?companyId=${encodeURIComponent(id)}`),
      fetch(`/api/contracts?companyId=${encodeURIComponent(id)}&options=1`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=obra`),
    ]);
    const [data, options, projects] = await Promise.all([response.json(), optionsResponse.json(), projectsResponse.json()]);
    if (response.ok) setRows(data.contracts || []); else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os contratos.");
    if (optionsResponse.ok) { setEquipmentOptions(options.equipment || []); setSupplierOptions((options.suppliers || []).filter((row: any) => row.id && row.name && Object.prototype.hasOwnProperty.call(row, "tradeName"))); }
    if (projectsResponse.ok) setProjectOptions((projects.records || []).filter((row: any) => row.active));
  }
  async function createContract(event: React.FormEvent) {
    event.preventDefault();
    const parent = createDraft.documentKind === "amendment" ? rows.find((row: any) => row.id === createDraft.parentContractId) : null;
    const supplier = supplierOptions.find((row: any) => row.id === (parent?.supplierId || createDraft.supplierId));
    if (createDraft.documentKind === "amendment" && !parent) return setMessage("Selecione o contrato inicial para este aditivo.");
    if (!supplier && !parent?.supplierName) return setMessage("Selecione uma locadora/fornecedora cadastrada.");
    if (!createDraft.equipmentId) return setMessage("Selecione o equipamento jÃ¡ cadastrado na Frota.");
    setSaving(true); setMessage("");
    const normalizedType = /com.*(mÃ£o|operador)/i.test(String(parent?.contractType || createDraft.contractType)) ? "LocaÃ§Ã£o com mÃ£o de obra" : "LocaÃ§Ã£o sem mÃ£o de obra";
    const response = await offlineRequest("/api/contracts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
      companyId, number: createDraft.number, object: createDraft.object, contractType: normalizedType,
      documentKind: createDraft.documentKind, parentContractId: parent?.id || undefined, amendmentNumber: createDraft.amendmentNumber,
      supplierId: supplier?.id || parent?.supplierId || undefined, supplierName: supplier?.name || parent?.supplierName || "", projectName: createDraft.projectName,
      startsAt: createDraft.startsAt, endsAt: createDraft.endsAt,
      items: [{ equipmentId: createDraft.equipmentId, startsAt: createDraft.startsAt, endsAt: createDraft.endsAt,
        monthlyEquipment: Number(createDraft.monthlyEquipment || 0),
        monthlyOperator: normalizedType === "LocaÃ§Ã£o com mÃ£o de obra" ? Number(createDraft.monthlyOperator || 0) : 0,
        mobilization: Number(createDraft.mobilization || 0), demobilization: Number(createDraft.demobilization || 0), quantity: Number(createDraft.quantity || 1), billingMode: "Mensal" }]
    }) });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel cadastrar o contrato.");
    setShowCreate(false);
    setCreateDraft({ number: "", object: "", contractType: "LocaÃ§Ã£o sem mÃ£o de obra", documentKind: "initial", parentContractId: "", amendmentNumber: 0, supplierId: "", projectName: "", startsAt: "", endsAt: "", equipmentId: "", equipmentSearch: "", quantity: "1", monthlyEquipment: "", monthlyOperator: "", mobilization: "", demobilization: "" });
    await load(companyId); setMessage("Contrato cadastrado; valores e perÃ­odo individual jÃ¡ podem alimentar a ApropriaÃ§Ã£o.");
  }  async function uploadContractDocument(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!detail) return;
    const formElement = event.currentTarget, form = new FormData(formElement);
    form.set("companyId", companyId); form.set("contractId", detail.contract.id); form.set("documentType", documentType);
    setSaving(true); setMessage("");
    const response = await fetch("/api/contract-documents", { method: "POST", body: form });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel anexar o documento.");
    await openContract(detail.contract.id); setMessage("Documento anexado ao contrato. O histÃ³rico permanece vinculado.");
  }  async function openContract(contractId: string) { const response = await fetch(`/api/contracts?companyId=${encodeURIComponent(companyId)}&contractId=${encodeURIComponent(contractId)}`), data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel abrir o contrato."); setDetail(data); setFormalizationDraft({ status: data.contract.formalizationStatus || "not_informed", note: data.contract.formalizationNote || "" }); setAdding(false); setEditingContract(false); setEditingItemId(""); setItem(emptyItem); setMessage(""); }
  async function addEquipment(event: React.FormEvent) { event.preventDefault(); if (!detail) return; setSaving(true); setMessage(""); const response = await offlineRequest("/api/contracts", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, contractId: detail.contract.id, action: "add_equipment", item }) }), data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel adicionar o equipamento."); setAdding(false); setItem(emptyItem); await openContract(detail.contract.id); await load(companyId); setMessage("Equipamento adicionado ao contrato. O histÃ³rico das mediÃ§Ãµes foi preservado."); }
  function startContractEdit() { setContractDraft({ number: detail.contract.number, object: detail.contract.object, supplierName: detail.contract.supplierName || "", projectName: detail.contract.projectName || "", status: detail.contract.status || "active" }); setEditingContract(true); }
  async function saveFormalizationStatus() { if (!detail) return; setSaving(true); setMessage(""); const c = detail.contract; const response = await offlineRequest("/api/contracts", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, contractId: c.id, action: "update_contract", contract: { number: c.number, object: c.object, supplierName: c.supplierName, projectName: c.projectName, status: c.status, formalizationStatus: formalizationDraft.status, formalizationNote: formalizationDraft.note } }) }); const data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "Could not update formalization status."); await openContract(c.id); await load(companyId); setMessage("Formalization status saved to contract history."); }
  async function saveContract(event: React.FormEvent) { event.preventDefault(); setSaving(true); const response = await offlineRequest("/api/contracts", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, contractId: detail.contract.id, action: "update_contract", contract: contractDraft }) }), data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel alterar o contrato."); await openContract(detail.contract.id); await load(companyId); setMessage("Contrato alterado. A movimentaÃ§Ã£o foi registrada no histÃ³rico."); }
  async function deleteContractDocument(doc: any) {
    if (!detail?.contract?.id || !doc?.id) return;
    if (!window.confirm(`Deseja realmente excluir o documento "${doc.fileName}"?`)) return;
    setSaving(true);
    const response = await offlineRequest(`/api/contract-documents?companyId=${encodeURIComponent(companyId)}&fileId=${encodeURIComponent(doc.id)}`, { method: "DELETE" });
    const data = await response.json().catch(() => ({}));
    setSaving(false);
    if (!response.ok) return setMessage(data.error || "N?o foi poss?vel excluir o documento.");
    await openContract(detail.contract.id);
    setMessage("Documento exclu?do com sucesso.");
  }
  function startItemEdit(row: any) { setItemDraft({ startsAt: row.startsAt || "", endsAt: row.endsAt || "", quantity: Number(row.quantityMilli || 1000) / 1000, billingMode: row.billingMode, monthlyEquipment: Number(row.monthlyEquipmentCents || 0) / 100, monthlyOperator: Number(row.monthlyOperatorCents || 0) / 100, mobilization: Number(row.mobilizationCents || 0) / 100, demobilization: Number(row.demobilizationCents || 0) / 100, quantity: Number(row.quantityMilli || 1000) / 1000, status: row.status }); setEditingItemId(row.id); }
  async function saveItem(event: React.FormEvent) { event.preventDefault(); setSaving(true); const response = await offlineRequest("/api/contracts", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, contractId: detail.contract.id, action: "update_equipment", itemId: editingItemId, item: itemDraft }) }), data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel alterar o equipamento."); await openContract(detail.contract.id); await load(companyId); setMessage("Dados do equipamento alterados. A movimentaÃ§Ã£o foi registrada no histÃ³rico."); }
  function printContractAnnex() {
    if (!detail) return;
    const contract = detail.contract;
    const equipmentRows = (detail.items || []).map((row: any, index: number) => `<tr><td>${index + 1}</td><td>${row.fleetNumber || "â€”"}</td><td>${row.plate || "â€”"}</td><td>${row.description || "â€”"}<br><small>${[row.brand, row.model].filter(Boolean).join(" / ")}</small></td><td>${row.startsAt.split("-").reverse().join("/")} a ${row.endsAt.split("-").reverse().join("/")}</td><td>${row.billingMode}</td><td>${money(row.monthlyEquipmentCents)}</td><td>${money(row.monthlyOperatorCents)}</td><td>${money(row.mobilizationCents)}</td><td>${money(row.demobilizationCents)}</td></tr>`).join("");
    const popup = window.open("", "_blank", "width=1100,height=800");
    if (!popup) return setMessage("O navegador bloqueou a impressÃ£o. Permita pop-ups para imprimir o Anexo do Contrato.");
    popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Anexo do Contrato ${contract.number}</title><style>@page{size:A4 landscape;margin:12mm}body{font-family:Arial,sans-serif;color:#111;font-size:11px}header{display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #ed1c24;padding-bottom:10px;margin-bottom:14px}h1{font-size:20px;margin:0;color:#0b1930}.logo{font-weight:900;color:#ed1c24;font-size:18px}.info{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}.box{border:1px solid #b8c2d0;padding:8px;min-height:42px}.label{font-size:9px;font-weight:bold;color:#64748b;text-transform:uppercase;margin-bottom:4px}table{width:100%;border-collapse:collapse}th{background:#0b1930;color:white;font-size:9px;padding:7px;border:1px solid #536176}td{padding:7px;border:1px solid #aab3c0;vertical-align:top}.signatures{display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:55px;text-align:center}.line{border-top:1px solid #111;padding-top:7px}.footer{margin-top:20px;color:#64748b;font-size:9px;text-align:center}</style></head><body><header><div><h1>ANEXO DO CONTRATO / åˆåŒé™„ä»¶</h1><div>RelaÃ§Ã£o de equipamentos vinculados / å…³è”è®¾å¤‡æ¸…å•</div></div><div class="logo">SEPCO1</div></header><section class="info"><div class="box"><div class="label">Contrato / åˆåŒ</div><strong>${contract.number}</strong></div><div class="box"><div class="label">Locador / å‡ºç§Ÿæ–¹</div><strong>${contract.supplierName || "â€”"}</strong></div><div class="box"><div class="label">Obra / é¡¹ç›®</div><strong>${contract.projectName || "â€”"}</strong></div><div class="box"><div class="label">VigÃªncia / æœ‰æ•ˆæœŸ</div><strong>${contract.startsAt.split("-").reverse().join("/")} a ${contract.endsAt.split("-").reverse().join("/")}</strong></div><div class="box" style="grid-column:span 2"><div class="label">Objeto / åˆåŒæ ‡çš„</div><strong>${contract.object}</strong></div><div class="box"><div class="label">Valor total / æ€»é‡‘é¢</div><strong>${money(contract.totalCents)}</strong></div><div class="box"><div class="label">Valor mensal / æœˆé‡‘é¢</div><strong>${money(contract.monthlyAmountCents)}</strong></div></section><table><thead><tr><th>ITEM</th><th>ID</th><th>PLACA<br>è½¦ç‰Œ</th><th>EQUIPAMENTO<br>è®¾å¤‡</th><th>PERÃODO<br>æœŸé—´</th><th>MODALIDADE<br>æ–¹å¼</th><th>VALOR EQUIP.<br>è®¾å¤‡é‡‘é¢</th><th>OPERADOR<br>æ“ä½œå‘˜</th><th>MOBILIZAÃ‡ÃƒO<br>è¿›åœº</th><th>DESMOBILIZAÃ‡ÃƒO<br>é€€åœº</th></tr></thead><tbody>${equipmentRows || '<tr><td colspan="10" style="text-align:center">Nenhum equipamento vinculado.</td></tr>'}</tbody></table><div class="signatures"><div class="line">CONTRATANTE / æ‰¿ç§Ÿæ–¹</div><div class="line">LOCADOR / å‡ºç§Ÿæ–¹</div></div><div class="footer">Anexo emitido pelo sistema Frota One em ${new Date().toLocaleDateString("pt-BR")}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`);
    popup.document.close();
  }
  function printContractAnnexModel() {
    if (!detail) return;
    const contract = detail.contract;
    const fmt = (cents = 0) => (Number(cents) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const equipmentRows = (detail.items || []).map((row: any, index: number) => {
      const days = countContractBillableDays(row.startsAt, row.endsAt);
      const mob = Number(row.mobilizationCents || 0), demob = Number(row.demobilizationCents || 0);
      const monthlyEquipment = Number(row.monthlyEquipmentCents || 0), monthlyOperator = Number(row.monthlyOperatorCents || 0);
      const equipmentTotal = Math.round(monthlyEquipment * days / 30);
      const operatorTotal = Math.round(monthlyOperator * days / 30);
      const contractTotal = equipmentTotal + operatorTotal + mob + demob;
      const dailyEquipment = monthlyEquipment / 30, dailyOperator = monthlyOperator / 30;
      const daysLabel = String(days);
      const isAmendment = detail.contract.documentKind === "amendment";
      const dailyCombined = Math.round((monthlyEquipment + monthlyOperator) / 30);
      return `<tr><td>${index + 1}</td><td class="desc">${row.plate || "-"} - ${row.description || "-"}${[row.brand,row.model].filter(Boolean).length ? ` - ${[row.brand,row.model].filter(Boolean).join(" / ")}` : ""}</td><td>${row.billingMode}</td><td>${row.startsAt.split("-").reverse().join("/")}</td><td>${row.endsAt.split("-").reverse().join("/")}</td><td>${mob ? "1,00" : ""}</td><td>${mob ? fmt(mob) : ""}</td><td>${mob ? fmt(mob) : ""}</td><td>${demob ? "1,00" : ""}</td><td>${demob ? fmt(demob) : ""}</td><td>${demob ? fmt(demob) : ""}</td><td>${fmt(mob + demob)}</td><td>${isAmendment ? "" : daysLabel}</td><td>${!isAmendment && monthlyOperator ? fmt(Math.round(dailyOperator)) : ""}</td><td>${isAmendment ? "" : fmt(Math.round(dailyEquipment))}</td><td>${isAmendment ? "" : fmt(equipmentTotal)}</td><td>${isAmendment ? "" : fmt(contractTotal)}</td><td>${isAmendment ? daysLabel : ""}</td><td>${isAmendment ? fmt(dailyCombined) : ""}</td><td>${isAmendment ? fmt(equipmentTotal + operatorTotal) : ""}</td><td>${isAmendment ? fmt(contractTotal) : ""}</td><td>${daysLabel}</td><td>${fmt(dailyCombined)}</td><td>${fmt(mob + demob)}</td><td>${fmt(contractTotal)}</td></tr>`;
    }).join("");
    const isWithOperator = (detail.items || []).some((row: any) => Number(row.monthlyOperatorCents || 0) > 0);
    const isAmendmentDocument = detail.contract.documentKind === "amendment";
    const totalMob = (detail.items || []).reduce((s: number, r: any) => s + Number(r.mobilizationCents || 0), 0), totalDemob = (detail.items || []).reduce((s: number, r: any) => s + Number(r.demobilizationCents || 0), 0), totalContract = (detail.items || []).reduce((s: number, r: any) => s + Math.round((Number(r.monthlyEquipmentCents || 0) + Number(r.monthlyOperatorCents || 0)) * countContractBillableDays(r.startsAt, r.endsAt) / 30) + Number(r.mobilizationCents || 0) + Number(r.demobilizationCents || 0), 0);
    const popup = window.open("", "_blank", "width=1400,height=900");
    if (!popup) return setMessage("O navegador bloqueou a impressÃ£o. Permita pop-ups para imprimir o Anexo I.");
    popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Anexo I - ${contract.number}</title><style>@page{size:A4 landscape;margin:7mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#111;margin:0;font-size:7px}header{height:64px;border-top:1px solid #111;border-bottom:3px double #111;display:grid;grid-template-columns:180px 1fr 120px;align-items:center}header img{width:145px;max-height:55px;object-fit:contain}h1{font-size:16px;font-weight:500;text-align:center;line-height:1.25;margin:0}.ct{text-align:right;font-size:13px;font-weight:bold;padding-right:8px}.type{display:grid;grid-template-columns:180px 1fr 40px 2.7fr;border-bottom:1px solid #111;min-height:54px;align-items:center}.type>div{padding:5px}.type-title{text-align:center;font-size:9px;font-weight:bold}.check{border:1px solid #111;text-align:center;font-size:16px;font-weight:bold;padding:2px!important}.supplier{text-align:center;font-size:10px;font-weight:bold}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #555;text-align:center;padding:3px 2px;vertical-align:middle}thead th{background:#bfbfbf;font-weight:bold;line-height:1.15}thead .group{font-size:7px}tbody td{height:27px}.desc{text-align:left;color:#e11;font-weight:bold;font-size:6.5px;line-height:1.15}tfoot td{background:#d9e2f3;font-weight:bold;font-size:8px;height:25px}.w-item{width:3.2%}.w-desc{width:13.2%}.w-mode{width:5%}.w-date{width:5%}.notes{margin-top:8px;border:1px solid #777;min-height:38px;padding:5px;font-size:8px}.global{margin-left:auto;margin-top:8px;width:310px;border:1px solid #333;display:grid;grid-template-columns:2fr 1fr;font-size:10px;font-weight:bold}.global div{padding:7px;border-right:1px solid #333;text-align:center}.global div:last-child{border:0}@media print{button{display:none}}</style></head><body><header><img src="${location.origin}/assets/sepco1-logo-template.png"><h1>Anexo I - Contrato ${contract.number}<br>Planilha de Quantidades e PreÃ§os æ•°é‡å’Œä»·æ ¼ç”µå­è¡¨æ ¼</h1><div class="ct">NÂº CT<br>${contract.number}</div></header><section class="type"><div class="type-title">1. TIPO DE CONTRATO :</div><div>LOCAÃ‡ÃƒO DE EQUIPAMENTO SEM OPERADOR<br>æ— æ“ä½œå‘˜çš„è®¾å¤‡ç§Ÿèµ<br><br>LOCAÃ‡ÃƒO DE EQUIPAMENTO COM OPERADOR<br>å¸¦æ“ä½œå‘˜çš„è®¾å¤‡ç§Ÿèµ</div><div><div class="check">${isWithOperator ? "" : "X"}</div><div class="check" style="margin-top:6px">${isWithOperator ? "X" : ""}</div></div><div class="supplier">${contract.supplierName || "â€”"}</div></section><table><thead><tr><th rowspan="2" class="w-item">Item</th><th rowspan="2" class="w-desc">DescriÃ§Ã£o æè¿°</th><th rowspan="2" class="w-mode">Modalidade de cobranÃ§a</th><th colspan="2">PerÃ­odo æ—¶æœŸ</th><th colspan="3">MobilizaÃ§Ã£o åŠ¨å‘˜</th><th colspan="3">DesmobilizaÃ§Ã£o å¤å‘˜</th><th rowspan="2">Total Geral<br>ç´¯è®¡:</th><th colspan="5" class="group">CONTRATO</th><th colspan="4" class="group">ADITIVO I</th><th colspan="4" class="group">TOTAL GERAL ç´¯è®¡</th></tr><tr><th class="w-date">Data InÃ­cio<br>å¼€å§‹æ—¥æœŸ</th><th class="w-date">Data de TÃ©rmino<br>ç»“æŸæ—¥æœŸ</th><th>Quant.<br>æ•°é‡</th><th>Valor UnitÃ¡rio<br>å•ä½ä»·å€¼</th><th>Total<br>å…¨éƒ¨çš„</th><th>Quant.<br>æ•°é‡</th><th>Valor UnitÃ¡rio<br>å•ä½ä»·å€¼</th><th>Total<br>å…¨éƒ¨çš„</th><th>Tempo de Contrato<br>åˆåŒæœŸ QUANT.</th><th>Valor Operador</th><th>Valor UnitÃ¡rio<br>å•ä½ä»·å€¼</th><th>Sub-Total<br>å…¨éƒ¨çš„</th><th>Total Geral<br>å…¨éƒ¨çš„</th><th>Tempo Aditivo<br>æ·»åŠ æ—¶é—´ QUANT.</th><th>Valor UnitÃ¡rio<br>å•ä½ä»·å€¼</th><th>Sub-Total<br>å…¨éƒ¨çš„</th><th>Total Geral<br>å…¨éƒ¨çš„</th><th>Quant. Total<br>æ•°é‡</th><th>Valor UnitÃ¡rio<br>å•ä½ä»·å€¼</th><th>Valor Un+mob/desmob</th><th>Total<br>å…¨éƒ¨çš„</th></tr></thead><tbody>${equipmentRows || '<tr><td colspan="25">Nenhum equipamento vinculado.</td></tr>'}</tbody><tfoot><tr><td colspan="5">TOTAL GERAL ç´¯è®¡:</td><td></td><td></td><td>${fmt(totalMob)}</td><td></td><td></td><td>${fmt(totalDemob)}</td><td></td><td colspan="5">R$ ${isAmendmentDocument ? "-" : fmt(totalContract)}</td><td colspan="4">R$ ${isAmendmentDocument ? fmt(totalContract) : "-"}</td><td colspan="4">R$ ${fmt(totalContract)}</td></tr></tfoot></table><div class="notes"><strong>ObservaÃ§Ãµes / å¤‡æ³¨:</strong><br>${contract.object || ""}</div><div class="global"><div>VALOR TOTAL DO ANEXO : R$</div><div>R$ ${fmt(totalContract)}</div></div><script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`);
    popup.document.close();
  }
  async function exportAnexoExcel() {
    if (!detail) return;
    setSaving(true); setMessage("");
    try {
      const templateResponse = await fetch("/templates/anexo-i-modelo.xlsx");
      if (!templateResponse.ok) throw new Error("NÃ£o foi possÃ­vel abrir o modelo oficial do Anexo I.");
      
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const worksheet = workbook.worksheets[0];
      if (!worksheet) throw new Error("O modelo do Anexo I nÃ£o contÃ©m uma planilha.");
      const sourceItems = detail.items || [];
      const extraRows = Math.max(0, sourceItems.length - 37);
      if (extraRows) {
        worksheet.spliceRows(50, 0, ...Array.from({ length: extraRows }, () => []));
        const styleSource = worksheet.getRow(49);
        for (let r = 50; r < 50 + extraRows; r++) {
          const row = worksheet.getRow(r); row.height = styleSource.height;
          for (let c = 1; c <= 25; c++) row.getCell(c).style = JSON.parse(JSON.stringify(styleSource.getCell(c).style));
        }
      }
      const totalRow = 50 + extraRows;
      const dataEnd = 12 + sourceItems.length;
      for (let r = 13; r < totalRow; r++) {
        const row = worksheet.getRow(r);
        row.hidden = r > dataEnd;
        for (let c = 1; c <= 25; c++) row.getCell(c).value = null;
      }
      worksheet.getCell("A3").value = "Anexo I - " + (detail.contract.documentKind === "amendment" ? "Aditivo" : "Contrato") + " " + detail.contract.number + "\nPlanilha de Quantidades e PreÃ§os";
      worksheet.getCell("Y3").value = detail.contract.number;
      worksheet.getCell("M7").value = detail.contract.supplierName || "";
      const withLabor = sourceItems.some((row: any) => Number(row.monthlyOperatorCents || 0) > 0);
      worksheet.getCell("F7").value = withLabor ? "" : "X";
      worksheet.getCell("F9").value = withLabor ? "X" : "";
      const excelDate = (value: string) => { const [y, m, d] = value.split("-").map(Number); return new Date(y, m - 1, d); };
      const moneyFmt = '#,##0.00;[Red]-#,##0.00;â€“';
      sourceItems.forEach((item: any, index: number) => {
        const r = 13 + index;
        const days = countContractBillableDays(item.startsAt, item.endsAt);
        const equipmentRate = Number(item.monthlyEquipmentCents || 0) / 100;
        const operatorRate = Number(item.monthlyOperatorCents || 0) / 100;
        const mobilization = Number(item.mobilizationCents || 0) / 100;
        const demobilization = Number(item.demobilizationCents || 0) / 100;
        const amendment = detail.contract.documentKind === "amendment";
        const equipmentSubtotal = Math.round(Number(item.monthlyEquipmentCents || 0) * days / 30) / 100;
        const operatorSubtotal = Math.round(Number(item.monthlyOperatorCents || 0) * days / 30) / 100;
        const itemSubtotal = equipmentSubtotal + operatorSubtotal + mobilization + demobilization;
        const set = (col: number, value: unknown, numFmt?: string) => { const cell = worksheet.getRow(r).getCell(col); cell.value = value as any; if (numFmt) cell.numFmt = numFmt; };
        set(1, index + 1);
        set(2, [item.plate, item.description, item.brand, item.model, item.manufactureYear].filter(Boolean).join(" - "));
        set(3, item.billingMode || "Mensal"); set(4, excelDate(item.startsAt)); set(5, excelDate(item.endsAt));
        set(6, mobilization ? 1 : 0, "#,##0.00"); set(7, mobilization, moneyFmt); set(8, { formula: "F" + r + "*G" + r, result: mobilization }, moneyFmt);
        set(9, demobilization ? 1 : 0, "#,##0.00"); set(10, demobilization, moneyFmt); set(11, { formula: "I" + r + "*J" + r, result: demobilization }, moneyFmt);
        set(12, { formula: "H" + r + "+K" + r, result: mobilization + demobilization }, moneyFmt);
        if (amendment) {
          set(18, days, "#,##0"); set(19, (equipmentRate + operatorRate) / 30, moneyFmt);
          set(20, { formula: "R" + r + "*S" + r, result: equipmentSubtotal + operatorSubtotal }, moneyFmt);
          set(21, { formula: "T" + r + "+L" + r, result: itemSubtotal }, moneyFmt);
        } else {
          set(13, days, "#,##0"); set(14, operatorRate ? operatorRate / 30 : null, moneyFmt); set(15, equipmentRate / 30, moneyFmt);
          set(16, { formula: "M" + r + "*O" + r, result: equipmentSubtotal }, moneyFmt);
          set(17, { formula: "P" + r + "+M" + r + "*N" + r + "+L" + r, result: itemSubtotal }, moneyFmt);
        }
        set(22, days, "#,##0"); set(23, (equipmentRate + operatorRate) / 30, moneyFmt);
        set(24, { formula: "L" + r, result: mobilization + demobilization }, moneyFmt);
        set(25, { formula: "V" + r + "*W" + r + "+X" + r, result: itemSubtotal }, moneyFmt);
        worksheet.getCell("D" + r).numFmt = "dd/mm/yyyy"; worksheet.getCell("E" + r).numFmt = "dd/mm/yyyy";
      });
      const lastData = Math.max(13, dataEnd);
      const mobTotal = sourceItems.reduce((sum: number, item: any) => sum + Number(item.mobilizationCents || 0), 0) / 100;
      const demobTotal = sourceItems.reduce((sum: number, item: any) => sum + Number(item.demobilizationCents || 0), 0) / 100;
      const annexTotal = sourceItems.reduce((sum: number, item: any) => sum + Math.round((Number(item.monthlyEquipmentCents || 0) + Number(item.monthlyOperatorCents || 0)) * countContractBillableDays(item.startsAt, item.endsAt) / 30) / 100 + Number(item.mobilizationCents || 0) / 100 + Number(item.demobilizationCents || 0) / 100, 0);
      const isAmendment = detail.contract.documentKind === "amendment";
      const contractGroupTotal = isAmendment ? 0 : annexTotal;
      const amendmentGroupTotal = isAmendment ? annexTotal : 0;
      const setTotal = (address: string, formula: string, result: number) => {
        const cell = worksheet.getCell(address);
        cell.value = { formula, result };
        cell.numFmt = moneyFmt;
      };
      setTotal("H" + totalRow, "SUM(H13:H" + lastData + ")", mobTotal);
      setTotal("K" + totalRow, "SUM(K13:K" + lastData + ")", demobTotal);
      setTotal("M" + totalRow, "SUM(Q13:Q" + lastData + ")", contractGroupTotal);
      setTotal("R" + totalRow, "SUM(U13:U" + lastData + ")", amendmentGroupTotal);
      setTotal("V" + totalRow, "SUM(Y13:Y" + lastData + ")", annexTotal);
      worksheet.getCell("V" + (totalRow + 2)).value = "VALOR TOTAL DO ANEXO :";
      worksheet.getCell("Y" + (totalRow + 2)).value = { formula: "V" + totalRow, result: annexTotal };
      worksheet.getCell("Y" + (totalRow + 2)).numFmt = moneyFmt;
      workbook.calcProperties.fullCalcOnLoad = true;
      const bytes = await workbook.xlsx.writeBuffer();
      const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "Anexo_I_" + String(detail.contract.number).replace(/[^A-Za-z0-9_-]/g, "_") + ".xlsx";
      link.click(); URL.revokeObjectURL(url);
      setMessage("Anexo I Excel gerado para conferÃªncia. A emissÃ£o nÃ£o altera o saldo oficial do contrato.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel gerar o Anexo I Excel.");
    } finally { setSaving(false); }
  }  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const list = data.companies || []; setCompanies(list); if (list[0]) { setCompanyId(list[0].id); load(list[0].id); } }); }, []);
  const filtered = rows.filter((row) => `${row.number} ${row.object} ${row.supplierName || ""}`.toLowerCase().includes(query.toLowerCase()));
  const money = (cents = 0) => (Number(cents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const today = new Date();
  const isoToday = today.toISOString().slice(0, 10);
  const in30Date = new Date(today); in30Date.setDate(in30Date.getDate() + 30);
  const in30 = in30Date.toISOString().slice(0, 10);
  const activeCount = rows.filter((row) => row.documentKind !== "amendment" && row.status !== "closed" && row.status !== "cancelled" && row.endsAt >= isoToday).length;
  const dueCount = rows.filter((row) => row.status !== "closed" && row.status !== "cancelled" && row.endsAt >= isoToday && row.endsAt <= in30).length;
  const overdueCount = rows.filter((row) => row.status !== "closed" && row.status !== "cancelled" && row.endsAt < isoToday).length;
  const totalContractCents = rows.reduce((sum, row) => sum + Number(row.totalCents || 0), 0);
  const totalMeasuredCents = rows.reduce((sum, row) => sum + Number(row.measuredCents || 0), 0);
  const totalBalanceCents = rows.reduce((sum, row) => sum + Number(row.balanceCents || 0), 0);
  const tabRows = filtered.filter((row) => activeTab === "Aditivos" ? row.documentKind === "amendment" : activeTab === "Contratos" ? row.documentKind !== "amendment" : true);
  if (detail) return <div className="space-y-4">
    <section className="panel space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="font-bold">Acompanhamento da formalizaÃ§Ã£o</h3><p className="text-sm text-slate-500">Acompanhe o envio ao JurÃ­dico e as pendÃªncias atÃ© a conclusÃ£o.</p></div><Badge tone={formalizationDraft.status === "completed" ? "green" : formalizationDraft.status === "pending_request" ? "Falta solicitar" : formalizationDraft.status === "pending_legal" || formalizationDraft.status === "pending_documents" || formalizationDraft.status === "pending_signature" ? "amber" : "blue"}>{formalizationDraft.status === "completed" ? "ConcluÃ­do" : formalizationDraft.status === "pending_legal" ? "Pendente no JurÃ­dico" : formalizationDraft.status === "pending_documents" ? "Aguardando documentos" : formalizationDraft.status === "pending_signature" ? "Aguardando assinatura" : formalizationDraft.status === "in_preparation" ? "Em preparaÃ§Ã£o" : "NÃ£o informado"}</Badge></div>
      <div className="grid gap-3 md:grid-cols-[1fr_2fr_auto]"><label className="text-sm font-semibold">SituaÃ§Ã£o<select className="input mt-1" value={formalizationDraft.status} onChange={(e) => setFormalizationDraft({ ...formalizationDraft, status: e.target.value })}><option value="not_informed">NÃ£o informado</option><option value="pending_request">Falta solicitar</option><option value="in_preparation">Em preparaÃ§Ã£o</option><option value="pending_legal">Pendente no JurÃ­dico</option><option value="pending_documents">Aguardando documentos</option><option value="pending_signature">Aguardando assinatura</option><option value="completed">ConcluÃ­do</option></select></label><label className="text-sm font-semibold">PendÃªncia / observaÃ§Ã£o<input className="input mt-1" value={formalizationDraft.note} onChange={(e) => setFormalizationDraft({ ...formalizationDraft, note: e.target.value })} placeholder="Ex.: falta documento ou assinatura" /></label><div className="flex items-end"><button disabled={saving} onClick={saveFormalizationStatus} className="btn-primary">{saving ? "Salvando..." : "Salvar andamento"}</button></div></div>
    </section>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black">Contrato {detail.contract.number}</h2><p className="text-sm text-slate-500">EdiÃ§Ã£o liberada a qualquer momento, com histÃ³rico de todas as movimentaÃ§Ãµes.</p></div><div className="flex flex-wrap gap-2"><button onClick={printContractAnnexModel} className="btn-secondary"><Printer size={17}/>Imprimir Anexo I</button><button onClick={exportAnexoExcel} disabled={saving} className="btn-secondary"><FileSpreadsheet size={17}/>Baixar Excel</button><button onClick={startContractEdit} className="btn-primary"><Pencil size={17}/>Editar contrato</button><button onClick={() => { setDetail(null); setMessage(""); }} className="btn-secondary"><ChevronLeft size={17}/>Voltar aos contratos</button></div></div>
    {message && <div className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-900">{message}</div>}
    {editingContract ? <form onSubmit={saveContract} className="panel p-5"><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5"><FuelField label="NÃºmero"><input required className="input mt-1" value={contractDraft.number} onChange={(e) => setContractDraft({ ...contractDraft, number: e.target.value })}/></FuelField><FuelField label="Locador"><input required className="input mt-1" value={contractDraft.supplierName} onChange={(e) => setContractDraft({ ...contractDraft, supplierName: e.target.value })}/></FuelField><FuelField label="Objeto"><input required className="input mt-1" value={contractDraft.object} onChange={(e) => setContractDraft({ ...contractDraft, object: e.target.value })}/></FuelField><FuelField label="Obra"><select required className="input mt-1" value={contractDraft.projectName} onChange={(e) => setContractDraft({ ...contractDraft, projectName: e.target.value })}><option value="">Selecione uma obra cadastrada</option>{projectOptions.map((row: any) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></FuelField><FuelField label="Status"><select className="input mt-1" value={contractDraft.status} onChange={(e) => setContractDraft({ ...contractDraft, status: e.target.value })}><option value="active">Ativo</option><option value="suspended">Suspenso</option><option value="closed">Encerrado</option></select></FuelField></div><div className="mt-4 flex justify-end gap-2"><button type="button" onClick={() => setEditingContract(false)} className="btn-secondary">Cancelar</button><button disabled={saving} className="btn-primary"><CheckCircle2 size={17}/>{saving ? "Salvando..." : "Salvar alteraÃ§Ãµes"}</button></div></form> : <section className="panel p-5"><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"><MaintenanceInfo label="Documento" value={detail.contract.documentKind === "amendment" ? `Aditivo ${detail.contract.amendmentNumber || ""}` : "Contrato inicial"}/><MaintenanceInfo label="Locador" value={detail.contract.supplierName || "â€”"}/><MaintenanceInfo label="Objeto" value={detail.contract.object}/><MaintenanceInfo label="Obra" value={detail.contract.projectName || "â€”"}/><MaintenanceInfo label="VigÃªncia geral" value={`${detail.contract.startsAt.split("-").reverse().join("/")} a ${detail.contract.endsAt.split("-").reverse().join("/")}`}/><MaintenanceInfo label="Valor total" value={money(detail.contract.totalCents)}/><MaintenanceInfo label="Valor mensal" value={money(detail.contract.monthlyAmountCents)}/><MaintenanceInfo label="Status" value={detail.contract.status === "active" ? "Ativo" : detail.contract.status === "suspended" ? "Suspenso" : "Encerrado"}/></div></section>}
    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Equipamentos do contrato</h3><p>{detail.items.length} equipamento(s) vinculado(s)</p></div><button onClick={() => setAdding(!adding)} className="btn-primary"><Plus size={17}/>{adding ? "Fechar inclusÃ£o" : "Adicionar equipamento"}</button></div>
      {adding && <form onSubmit={addEquipment} className="grid gap-3 border-b border-slate-200 bg-blue-50 p-4 md:grid-cols-2 xl:grid-cols-5"><FuelField label="Equipamento"><input required list="contract-yellow-equip-list" placeholder="Digite cÃ³digo, placa ou nome..." className="input mt-1 bg-white" value={(() => { const f = equipmentOptions.find((r: any) => r.id === item.equipmentId); return f ? `${f.fleetNumber} Â· ${f.plate || f.description} Â· ${f.description}` : (item.equipmentSearch ?? ""); })()} onChange={(e) => { const v = e.target.value; const s = [...equipmentOptions].sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true })); const m = s.find((r: any) => `${r.fleetNumber} Â· ${r.plate || r.description} Â· ${r.description}` === v || String(r.fleetNumber || "").toLowerCase() === v.trim().toLowerCase()); setItem({ ...item, equipmentSearch: v, equipmentId: m ? m.id : "" }); }} /><datalist id="contract-yellow-equip-list">{[...equipmentOptions].sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true })).map((r: any) => <option key={r.id} value={`${r.fleetNumber} Â· ${r.plate || r.description} Â· ${r.description}`} />)}</datalist></FuelField><FuelField label="Data de entrada"><input type="date" className="input mt-1 bg-white" value={item.startsAt} onChange={(e) => { const s = e.target.value; setItem({ ...item, startsAt: s, endsAt: s ? calcContractEndDate(s, item.quantity || 1) : "" }); }}/></FuelField><FuelField label="Data final"><input type="date" className="input mt-1 bg-white" value={item.endsAt} onChange={(e) => setItem({ ...item, endsAt: e.target.value })}/></FuelField><FuelField label="Valor equipamento"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={item.monthlyEquipment} onChange={(e) => setItem({ ...item, monthlyEquipment: Number(e.target.value) })}/></FuelField><FuelField label="Valor operador / mÃ£o de obra"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={item.monthlyOperator} onChange={(e) => setItem({ ...item, monthlyOperator: Number(e.target.value) })}/></FuelField><FuelField label="Quantidade (meses)"><input type="number" min="0.01" step="0.01" className="input mt-1 bg-white" value={item.quantity ?? 1} onChange={(e) => setItem({ ...item, quantity: Number(e.target.value) })} /></FuelField><FuelField label="Modalidade"><select className="input mt-1 bg-white" value={item.billingMode} onChange={(e) => setItem({ ...item, billingMode: e.target.value })}><option>Mensal</option><option>DiÃ¡ria</option><option>HorÃ­metro</option><option>QuilÃ´metro</option></select></FuelField><FuelField label="MobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={item.mobilization} onChange={(e) => setItem({ ...item, mobilization: Number(e.target.value) })}/></FuelField><FuelField label="DesmobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={item.demobilization} onChange={(e) => setItem({ ...item, demobilization: Number(e.target.value) })}/></FuelField><div className="flex items-end xl:col-span-2"><button disabled={saving} className="btn-primary w-full justify-center"><CheckCircle2 size={17}/>{saving ? "Salvando..." : "Confirmar inclusÃ£o"}</button></div></form>}
      {editingItemId && <form onSubmit={saveItem} className="grid gap-3 border-b border-slate-200 bg-amber-50 p-4 md:grid-cols-2 xl:grid-cols-5"><FuelField label="Data de entrada"><input type="date" className="input mt-1 bg-white" value={itemDraft.startsAt} onChange={(e) => { const s = e.target.value; setItemDraft({ ...itemDraft, startsAt: s, endsAt: s ? calcContractEndDate(s, itemDraft.quantity || 1) : "" }); }}/></FuelField><FuelField label="Data final"><input type="date" className="input mt-1 bg-white" value={itemDraft.endsAt} onChange={(e) => setItemDraft({ ...itemDraft, endsAt: e.target.value })}/></FuelField><FuelField label="Quantidade (meses)"><input type="number" min="0.01" step="0.01" className="input mt-1 bg-white" value={itemDraft.quantity ?? 1} onChange={(e) => { const q = Number(e.target.value); setItemDraft({ ...itemDraft, quantity: q, endsAt: itemDraft.startsAt ? calcContractEndDate(itemDraft.startsAt, q) : "" }); }} /></FuelField><FuelField label="Modalidade"><select className="input mt-1 bg-white" value={itemDraft.billingMode} onChange={(e) => setItemDraft({ ...itemDraft, billingMode: e.target.value })}><option>Mensal</option><option>DiÃ¡ria</option><option>HorÃ­metro</option><option>QuilÃ´metro</option></select></FuelField><FuelField label="Valor equipamento"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={itemDraft.monthlyEquipment} onChange={(e) => setItemDraft({ ...itemDraft, monthlyEquipment: Number(e.target.value) })}/></FuelField><FuelField label="Valor operador"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={itemDraft.monthlyOperator} onChange={(e) => setItemDraft({ ...itemDraft, monthlyOperator: Number(e.target.value) })}/></FuelField><FuelField label="MobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={itemDraft.mobilization} onChange={(e) => setItemDraft({ ...itemDraft, mobilization: Number(e.target.value) })}/></FuelField><FuelField label="DesmobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1 bg-white" value={itemDraft.demobilization} onChange={(e) => setItemDraft({ ...itemDraft, demobilization: Number(e.target.value) })}/></FuelField><FuelField label="SituaÃ§Ã£o"><select className="input mt-1 bg-white" value={itemDraft.status} onChange={(e) => setItemDraft({ ...itemDraft, status: e.target.value })}><option value="mobilized">Mobilizado</option><option value="demobilized">Desmobilizado</option></select></FuelField><div className="flex items-end gap-2 xl:col-span-2"><button type="button" onClick={() => setEditingItemId("")} className="btn-secondary flex-1 justify-center">Cancelar</button><button disabled={saving} className="btn-primary flex-1 justify-center"><CheckCircle2 size={17}/>{saving ? "Salvando..." : "Salvar item"}</button></div></form>}
      <div className="overflow-x-auto"><table className="min-w-[1200px]"><thead><tr><th>ID / placa</th><th>Equipamento</th><th>PerÃ­odo individual</th><th>Modalidade</th><th>Equipamento</th><th>Operador</th><th>MobilizaÃ§Ã£o</th><th>DesmobilizaÃ§Ã£o</th><th>SituaÃ§Ã£o</th><th>AÃ§Ãµes</th></tr></thead><tbody>{detail.items.map((row: any) => <tr key={row.id}><td className="font-bold">{row.fleetNumber} â€¢ {row.plate || "â€”"}</td><td>{row.description}<div className="text-xs text-slate-500">{[row.brand, row.model].filter(Boolean).join(" / ") || row.equipmentType || "â€”"}</div></td><td>{row.startsAt && row.endsAt ? `${row.startsAt.split("-").reverse().join("/")} a ${row.endsAt.split("-").reverse().join("/")}` : `Aguardando data (${Number(row.quantityMilli || 1000) / 1000}x)`}</td><td>{row.billingMode}</td><td>{money(row.monthlyEquipmentCents)}</td><td>{money(row.monthlyOperatorCents)}</td><td>{money(row.mobilizationCents)}</td><td>{money(row.demobilizationCents)}</td><td><Badge tone={row.status === "mobilized" ? "green" : "slate"}>{row.status === "pending_mobilization" || !row.startsAt ? "Aguardando mobilizaÃ§Ã£o" : row.status === "mobilized" ? "Mobilizado" : "Desmobilizado"}</Badge></td><td><button onClick={() => startItemEdit(row)} className="row-action"><Pencil size={15}/>Editar</button></td></tr>)}</tbody></table></div>
    </section>
    <section className="panel space-y-4 p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-bold">Documentos do contrato</h3><p className="text-sm text-slate-500">Anexe a proposta assinada e o Anexo I. Outros documentos fica opcional para anexos adicionais.</p></div><Badge tone="blue">{detail.documents?.length || 0} documento(s)</Badge></div><form onSubmit={uploadContractDocument} className="flex flex-wrap items-end gap-3"><label className="text-sm font-semibold">Tipo<select className="input mt-1" value={documentType} onChange={(e) => setDocumentType(e.target.value)}><option>Proposta assinada</option><option>Anexo I</option><option>Outros documentos</option></select></label><label className="text-sm font-semibold">Arquivo (.pdf, .xlsx, .docx, imagem)<input name="file" type="file" accept=".pdf,.xlsx,.docx,.jpg,.jpeg,.png" className="input mt-1" /></label><label className="text-sm font-semibold">Ou Link externo (Drive / SharePoint)<input name="externalUrl" type="url" placeholder="https://..." className="input mt-1" /></label><label className="text-sm font-semibold">Nome do link (opcional)<input name="linkName" type="text" placeholder="Ex: Contrato assinado PDF" className="input mt-1" /></label><button disabled={saving} className="btn-primary">{saving ? "Enviando..." : "Anexar documento"}</button></form><div className="overflow-x-auto"><table><thead><tr><th>Documento</th><th>Tipo</th><th>Enviado em</th><th>ResponsÃ¡vel</th><th></th></tr></thead><tbody>{(detail.documents || []).map((doc: any) => <tr key={doc.id}><td className="font-semibold">{doc.fileName}</td><td>{doc.documentType}</td><td>{new Date(doc.uploadedAt).toLocaleString("pt-BR")}</td><td>{doc.uploadedBy}</td><td><a className="row-action" target="_blank" rel="noopener noreferrer" href={"/api/contract-documents?companyId=" + encodeURIComponent(companyId) + "&fileId=" + encodeURIComponent(doc.id)}>{doc.contentType === "text/uri-list" ? "Abrir link" : "Baixar"}</a><button type="button" disabled={saving} onClick={() => deleteContractDocument(doc)} className="row-action text-red-600 hover:text-red-700 ml-2">Excluir</button></td></tr>)}{!detail.documents?.length && <tr><td colSpan={5} className="py-6 text-center text-slate-500">Nenhum documento anexado a este contrato.</td></tr>}</tbody></table></div></section>    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>HistÃ³rico de movimentaÃ§Ãµes</h3><p>AlteraÃ§Ãµes do contrato e dos equipamentos vinculados</p></div><Badge tone="blue">{detail.history?.length || 0} registro(s)</Badge></div><div className="overflow-x-auto"><table className="min-w-[820px]"><thead><tr><th>Data e hora</th><th>UsuÃ¡rio</th><th>MovimentaÃ§Ã£o</th></tr></thead><tbody>{(detail.history || []).map((entry: any) => <tr key={entry.id}><td>{new Date(entry.createdAt).toLocaleString("pt-BR")}</td><td className="font-semibold">{entry.userName || entry.userId?.replace(/^local:/, "UsuÃ¡rio ")}</td><td className="max-w-3xl break-words text-sm">{String(entry.action).split(" | antes=")[0]}</td></tr>)}{!detail.history?.length && <tr><td colSpan={3} className="py-8 text-center text-slate-500">Nenhuma alteraÃ§Ã£o registrada ainda.</td></tr>}</tbody></table></div></section>
  </div>;
  return <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
    <button onClick={() => setActiveTab("Contratos")} className="rounded-xl bg-[#0b3b70] p-4 text-left text-white shadow-sm"><span className="text-sm font-semibold">Contratos ativos</span><strong className="mt-2 block text-3xl">{activeCount}</strong><span className="text-xs text-blue-100">VigÃªncias atuais</span></button>
    <button onClick={() => setActiveTab("VigÃªncias")} className="rounded-xl bg-amber-100 p-4 text-left text-amber-950 shadow-sm"><span className="text-sm font-semibold">PrÃ³ximos do vencimento</span><strong className="mt-2 block text-3xl">{dueCount}</strong><span className="text-xs">AtÃ© 30 dias</span></button>
    <button onClick={() => setActiveTab("VigÃªncias")} className="rounded-xl bg-red-600 p-4 text-left text-white shadow-sm"><span className="text-sm font-semibold">Contratos vencidos</span><strong className="mt-2 block text-3xl">{overdueCount}</strong><span className="text-xs text-red-100">Revisar situaÃ§Ã£o</span></button>
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><span className="text-sm font-semibold text-slate-700">Valor contratado</span><strong className="mt-2 block text-xl">{money(totalContractCents)}</strong></div>
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><span className="text-sm font-semibold text-slate-700">Valor realizado</span><strong className="mt-2 block text-xl text-emerald-700">{money(totalMeasuredCents)}</strong></div>
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><span className="text-sm font-semibold text-slate-700">Saldo contratual</span><strong className="mt-2 block text-xl">{money(totalBalanceCents)}</strong></div>
  </div><div className="panel flex gap-2 overflow-x-auto p-2" role="tablist">{["Contratos", "Aditivos", "VigÃªncias", "Financeiro", "Documentos", "HistÃ³rico"].map((tab) => <button key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold ${activeTab === tab ? "bg-blue-900 text-white" : "text-slate-700 hover:bg-slate-100"}`}>{tab}</button>)}</div>{message &&  <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</div>}{showCreate && <form onSubmit={createContract} className="panel space-y-4 p-5"><div><h3 className="text-lg font-bold text-slate-900">{createDraft.documentKind === "amendment" ? "Novo aditivo" : "Novo contrato"}</h3><p className="text-sm text-slate-500">Use os cadastros existentes da empresa e da Frota. Outros equipamentos podem ser vinculados depois, com seus prÃ³prios perÃ­odos e valores.</p></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
  <label className="text-sm font-semibold">{createDraft.documentKind === "amendment" ? "NÂº do aditivo" : "NÂº do contrato"}<input required readOnly={createDraft.documentKind === "amendment"} className="input mt-1" value={createDraft.number} onChange={(e) => setCreateDraft({ ...createDraft, number: e.target.value })}/></label>
  <label className="text-sm font-semibold">{createDraft.documentKind === "amendment" ? "Contrato principal" : "Modalidade"}{createDraft.documentKind === "amendment" ? <select required className="input mt-1" value={createDraft.parentContractId} onChange={(e) => { const parent = rows.find((row: any) => row.id === e.target.value); const nextNo = rows.filter((row: any) => row.parentContractId === e.target.value).length + 1; setCreateDraft({ ...createDraft, parentContractId: e.target.value, amendmentNumber: nextNo, number: parent ? parent.number + "-A" + nextNo : "", contractType: parent?.contractType || createDraft.contractType }); }}><option value="">Selecione</option>{rows.filter((row: any) => row.documentKind !== "amendment").map((row: any) => <option key={row.id} value={row.id}>{row.number} Â· {row.supplierName} Â· {row.object}</option>)}</select> : <select required className="input mt-1" value={createDraft.contractType} onChange={(e) => setCreateDraft({ ...createDraft, contractType: e.target.value, monthlyOperator: "" })}><option>LocaÃ§Ã£o sem mÃ£o de obra</option><option>LocaÃ§Ã£o com mÃ£o de obra</option></select>}</label>
  {createDraft.documentKind !== "amendment" && <label className="text-sm font-semibold">Locadora / fornecedora<select required className="input mt-1" value={createDraft.supplierId} onChange={(e) => setCreateDraft({ ...createDraft, supplierId: e.target.value })}><option value="">Selecione</option>{supplierOptions.map((row: any) => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>}
  <label className="text-sm font-semibold">Obra / projeto<select required className="input mt-1" value={createDraft.projectName} onChange={(e) => setCreateDraft({ ...createDraft, projectName: e.target.value })}><option value="">Selecione uma obra cadastrada</option>{projectOptions.map((row: any) => <option key={row.id} value={row.name}>{row.code ? `${row.code} â€” ` : ""}{row.name}</option>)}</select></label>
  <label className="text-sm font-semibold sm:col-span-2">Objeto<input required className="input mt-1" value={createDraft.object} onChange={(e) => setCreateDraft({ ...createDraft, object: e.target.value })}/></label>
  <label className="text-sm font-semibold">InÃ­cio da vigÃªncia<input type="date" className="input mt-1" value={createDraft.startsAt} onChange={(e) => { const s = e.target.value; setCreateDraft({ ...createDraft, startsAt: s, endsAt: s ? calcContractEndDate(s, createDraft.quantity || 1) : "" }); }}/></label>
  <label className="text-sm font-semibold">Fim da vigÃªncia<input type="date" min={createDraft.startsAt || undefined} className="input mt-1" value={createDraft.endsAt} onChange={(e) => setCreateDraft({ ...createDraft, endsAt: e.target.value })}/></label>
  <label className="text-sm font-semibold">Equipamento cadastrado na Frota<input required list="contract-equipment-datalist" placeholder="Digite cÃ³digo, placa ou nome..." className="input mt-1" value={(() => { const found = equipmentOptions.find((row: any) => row.id === createDraft.equipmentId); return found ? `${found.fleetNumber} Â· ${found.plate || found.description} Â· ${found.description}` : (createDraft.equipmentSearch ?? ""); })()} onChange={(e) => { const val = e.target.value; const sorted = [...equipmentOptions].sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true })); const match = sorted.find((row: any) => `${row.fleetNumber} Â· ${row.plate || row.description} Â· ${row.description}` === val || String(row.fleetNumber || "").toLowerCase() === val.trim().toLowerCase()); setCreateDraft({ ...createDraft, equipmentSearch: val, equipmentId: match ? match.id : "" }); }} /><datalist id="contract-equipment-datalist">{[...equipmentOptions].sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true })).map((row: any) => <option key={row.id} value={`${row.fleetNumber} Â· ${row.plate || row.description} Â· ${row.description}`} />)}</datalist></label><label className="text-sm font-semibold">Quantidade<input type="number" min="0.01" step="0.01" className="input mt-1" value={createDraft.quantity ?? "1"} onChange={(e) => { const q = e.target.value; setCreateDraft({ ...createDraft, quantity: q, endsAt: createDraft.startsAt ? calcContractEndDate(createDraft.startsAt, q) : "" }); }} /></label>
  <label className="text-sm font-semibold">Valor mensal do equipamento<input required type="number" min="0" step="0.01" className="input mt-1" value={createDraft.monthlyEquipment} onChange={(e) => setCreateDraft({ ...createDraft, monthlyEquipment: e.target.value })}/></label>
  {createDraft.contractType === "LocaÃ§Ã£o com mÃ£o de obra" && <label className="text-sm font-semibold">Valor mensal do operador<input type="number" min="0" step="0.01" className="input mt-1" value={createDraft.monthlyOperator} onChange={(e) => setCreateDraft({ ...createDraft, monthlyOperator: e.target.value })}/></label>}
  <label className="text-sm font-semibold">MobilizaÃ§Ã£o (uma vez)<input type="number" min="0" step="0.01" className="input mt-1" value={createDraft.mobilization} onChange={(e) => setCreateDraft({ ...createDraft, mobilization: e.target.value })}/></label>
  <label className="text-sm font-semibold">DesmobilizaÃ§Ã£o (uma vez)<input type="number" min="0" step="0.01" className="input mt-1" value={createDraft.demobilization} onChange={(e) => setCreateDraft({ ...createDraft, demobilization: e.target.value })}/></label>
</div><div className="flex justify-end gap-2"><button type="button" onClick={() => setShowCreate(false)} className="btn-secondary">Cancelar</button><button disabled={saving} className="btn-primary"><Plus size={16}/>{saving ? "Salvando..." : createDraft.documentKind === "amendment" ? "Cadastrar aditivo" : "Cadastrar contrato"}</button></div></form>}<section className="panel overflow-hidden"><div className="flex flex-wrap gap-3 border-b border-slate-200 p-4"><div className="relative min-w-[240px] flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar nÃºmero, locador ou objeto..." className="input pl-10"/></div><select className="input w-auto" value={companyId} onChange={(e) => { setCompanyId(e.target.value); setDetail(null); load(e.target.value); }}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select><button onClick={() => { setCreateDraft({ ...createDraft, documentKind: "initial", parentContractId: "", amendmentNumber: 0, number: "" }); setShowCreate(!showCreate); }} className="btn-primary"><Plus size={16}/>Novo contrato</button><button onClick={() => { setCreateDraft({ ...createDraft, documentKind: "amendment", parentContractId: "", amendmentNumber: 0, number: "", supplierId: "" }); setActiveTab("Aditivos"); setShowCreate(true); }} className="btn-secondary"><Plus size={16}/>Novo aditivo</button><button onClick={() => load()} className="btn-secondary"><RefreshCw size={16}/>Atualizar</button></div><div className="overflow-x-auto"><table className="min-w-[1100px]"><thead><tr><th>Documento</th><th>Contrato / aditivo</th><th>Locador / objeto</th><th>Obra</th><th>Equipamentos</th><th>VigÃªncia geral</th><th>Saldo</th><th>Status</th><th>Acompanhamento</th><th>AÃ§Ãµes</th></tr></thead><tbody>{tabRows.map((row) => { const days = Math.ceil((new Date(`${row.endsAt}T12:00:00`).getTime() - today.getTime()) / 86400000); return <tr key={row.id}><td><Badge tone={row.documentKind === "amendment" ? "blue" : "green"}>{row.documentKind === "amendment" ? `Aditivo ${row.amendmentNumber || ""}` : "Contrato inicial"}</Badge></td><td className="font-bold text-blue-800">{row.number}</td><td><div className="font-semibold">{row.supplierName || "Locador nÃ£o informado"}</div><div className="text-xs text-slate-500">{row.object}</div></td><td>{row.projectName || "â€”"}</td><td>{row.equipmentCount || 0}</td><td>{row.startsAt?.split("-").reverse().join("/")} a {row.endsAt?.split("-").reverse().join("/")}<div className={`text-xs ${days <= 10 ? "font-bold text-red-700" : "text-slate-500"}`}>{days >= 0 ? `${days} dias restantes` : "Vencido"}</div></td><td className="font-semibold">{money(row.balanceCents)}</td><td><Badge tone={days < 0 ? "red" : days <= 10 ? "amber" : "green"}>{days < 0 ? "Vencido" : days <= 10 ? "A vencer" : "Ativo"}</Badge></td><td><Badge tone={row.formalizationStatus === "completed" ? "green" : row.formalizationStatus === "pending_request" ? "Falta solicitar" : row.formalizationStatus?.startsWith("pending_") ? "amber" : "blue"}>{row.formalizationStatus === "completed" ? "Conclu\u00eddo" : row.formalizationStatus === "pending_legal" ? "Pendente no Jur\u00eddico" : row.formalizationStatus === "pending_documents" ? "Aguardando documentos" : row.formalizationStatus === "pending_signature" ? "Aguardando assinatura" : row.formalizationStatus === "in_preparation" ? "Em prepara\u00e7\u00e3o" : "N\u00e3o informado"}</Badge></td><td><div className="flex flex-wrap gap-2"><button onClick={() => openContract(row.id)} className="row-action"><FileText size={15}/>Abrir / Detalhes</button><DeletionRequestButton companyId={companyId} module="contracts" entityType="contract" entityId={row.id} label={`Contrato ${row.number} â€¢ ${row.supplierName || row.object}`} snapshot={row} onSent={setMessage}/></div></td></tr>; })}{!tabRows.length && <tr><td colSpan={10} className="py-10 text-center text-slate-500">Nenhum contrato cadastrado nesta empresa.</td></tr>}</tbody></table></div></section></div>;
}

function ContractsOld({ query, setQuery, setModal }: { query: string; setQuery: (s: string) => void; contracts: any[]; setModal: (s: string) => void }) {
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [rows, setRows] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  async function load(id = companyId) { if (!id) return; const response = await fetch(`/api/contracts?companyId=${encodeURIComponent(id)}`), data = await response.json(); if (response.ok) setRows(data.contracts || []); else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os contratos."); }
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const list = data.companies || []; setCompanies(list); if (list[0]) { setCompanyId(list[0].id); load(list[0].id); } }); }, []);
  const filtered = rows.filter((row) => `${row.number} ${row.object} ${row.supplierName || ""}`.toLowerCase().includes(query.toLowerCase()));
  const today = new Date();
  return <div className="space-y-4">{message && <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</div>}<section className="panel overflow-hidden"><div className="flex flex-wrap gap-3 border-b border-slate-200 p-4"><div className="relative min-w-[240px] flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar nÃºmero, locador ou objeto..." className="input pl-10"/></div><select className="input w-auto" value={companyId} onChange={(e) => { setCompanyId(e.target.value); load(e.target.value); }}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select><button onClick={() => load()} className="btn-secondary"><RefreshCw size={16}/>Atualizar</button></div><div className="overflow-x-auto"><table className="min-w-[1000px]"><thead><tr><th>Documento</th><th>Contrato / aditivo</th><th>Locador / objeto</th><th>Obra</th><th>Equipamentos</th><th>VigÃªncia geral</th><th>Saldo</th><th>Status</th></tr></thead><tbody>{filtered.map((row) => { const days = Math.ceil((new Date(`${row.endsAt}T12:00:00`).getTime() - today.getTime()) / 86400000); return <tr key={row.id}><td><Badge tone={row.documentKind === "amendment" ? "blue" : "green"}>{row.documentKind === "amendment" ? `Aditivo ${row.amendmentNumber || ""}` : "Contrato inicial"}</Badge></td><td className="font-bold text-blue-800">{row.number}</td><td><div className="font-semibold">{row.supplierName || "Locador nÃ£o informado"}</div><div className="text-xs text-slate-500">{row.object}</div></td><td>{row.projectName || "â€”"}</td><td>{row.equipmentCount || 0}</td><td>{row.startsAt?.split("-").reverse().join("/")} a {row.endsAt?.split("-").reverse().join("/")}<div className={`text-xs ${days <= 10 ? "font-bold text-red-700" : "text-slate-500"}`}>{days >= 0 ? `${days} dias restantes` : "Vencido"}</div></td><td className="font-semibold">{((row.balanceCents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td><Badge tone={days < 0 ? "red" : days <= 10 ? "amber" : "green"}>{days < 0 ? "Vencido" : days <= 10 ? "A vencer" : "Ativo"}</Badge></td></tr>; })}{!filtered.length && <tr><td colSpan={9} className="py-10 text-center text-slate-500">Nenhum contrato cadastrado nesta empresa.</td></tr>}</tbody></table></div></section><div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">O botÃ£o <strong>Novo contrato</strong> permite escolher entre primeiro contrato ou aditivo e incluir vÃ¡rios equipamentos com datas e valores individuais.</div></div>;
}

function ContractsLegacy({
  query,
  setQuery,
  contracts,
  setModal,
}: {
  query: string;
  setQuery: (s: string) => void;
  contracts: any[];
  setModal: (s: string) => void;
}) {
  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-wrap gap-3 border-b border-slate-200 p-4">
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar nÃºmero, fornecedor ou objeto..."
            className="input pl-10"
          />
        </div>
        <select className="input w-auto">
          <option>Todos os status</option>
          <option>Ativo</option>
          <option>A vencer</option>
        </select>
        <button className="btn-secondary">
          <FileSpreadsheet size={17} />
          Exportar
        </button>
      </div>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>NÃºmero</th>
              <th>Objeto / fornecedor</th>
              <th>VigÃªncia</th>
              <th>Saldo disponÃ­vel</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c) => (
              <tr key={c.number}>
                <td className="font-semibold text-blue-700">{c.number}</td>
                <td>
                  <div className="font-medium">{c.object}</div>
                  <div className="text-xs text-slate-400">{c.supplier}</div>
                </td>
                <td>
                  {c.end}
                  <div className="text-xs text-slate-400">
                    {c.days} dias restantes
                  </div>
                </td>
                <td className="font-semibold">{c.balance}</td>
                <td>
                  <Badge tone={c.status === "A vencer" ? "red" : "green"}>
                    {c.status}
                  </Badge>
                </td>
                <td>
                  <button
                    className="row-action"
                    onClick={() => setModal("contrato")}
                  >
                    Detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
function GenericModule({
  screen,
  icon: Icon,
  setModal,
}: {
  screen: Screen;
  icon: any;
  setModal: (s: string) => void;
}) {
  const rows: Record<string, string[][]> = {
    Equipamentos: [
      ["408", "MIC-7J49", "Carreta graneleira", "Trabalhando"],
      ["208", "PDS-4E66", "CaminhÃ£o cabine dupla", "ManutenÃ§Ã£o"],
      ["300", "RGM-2J25", "Caminhonete 4x4", "Trabalhando"],
      ["244", "SOU-0648", "CaminhÃ£o Munck", "DisponÃ­vel"],
    ],
    ManutenÃ§Ã£o: [
      ["OS-25997", "Frota 408", "Borracharia", "Em aprovaÃ§Ã£o"],
      ["OS-25998", "Frota 208", "Corretiva", "Em andamento"],
      ["OS-25999", "Frota 300", "Preventiva", "Programada"],
      ["OS-26000", "Frota 244", "Lava-jato", "ConcluÃ­da"],
    ],
    "Partes diÃ¡rias": [
      ["23/09/2026", "96 registros", "92 conferidos", "4 pendentes"],
      ["22/09/2026", "101 registros", "101 conferidos", "ConcluÃ­do"],
      ["21/09/2026", "88 registros", "88 conferidos", "ConcluÃ­do"],
    ],
    Abastecimento: [
      ["23/09/2026", "Frota 408", "178,4 L", "R$ 1.047,21"],
      ["23/09/2026", "PDS-4E66", "62,8 L", "R$ 368,64"],
      ["22/09/2026", "Frota 300", "54,2 L", "R$ 318,15"],
    ],
    "Obras e serviÃ§os": [
      ["OBR-014", "PI â€¢ Canto do Buriti", "3 frentes", "Ativa"],
      ["OBR-019", "MA â€¢ Balsas", "2 frentes", "Ativa"],
      ["OBR-023", "PI â€¢ Ribeiro GonÃ§alves", "1 frente", "MobilizaÃ§Ã£o"],
    ],
    Empresas: [
      ["SEPCO1", "SEPCO1 ConstruÃ§Ãµes do Brasil Ltda.", "4 canteiros", "Base definitiva"],
    ],
    Cadastros: [
      ["Fornecedores", "126 registros", "Atualizado hoje", "Abrir"],
      ["Profissionais", "284 registros", "Atualizado ontem", "Abrir"],
      ["Produtos e serviÃ§os", "1.248 registros", "23 set 2026", "Abrir"],
      ["Centros de custos", "18 registros", "20 set 2026", "Abrir"],
    ],
  };
  const data = rows[screen] || [];
  return (
    <div className={mode === "list" && !selected ? "grid gap-6 xl:grid-cols-[1fr_320px]" : "space-y-5"}>
      <section className="panel overflow-hidden">
        <div className="flex gap-3 border-b border-slate-200 p-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={18}
            />
            <input
              className="input pl-10"
              placeholder={`Buscar em ${screen.toLowerCase()}...`}
            />
          </div>
          <button className="btn-secondary">Filtros</button>
        </div>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>IdentificaÃ§Ã£o</th>
                <th>ReferÃªncia</th>
                <th>InformaÃ§Ã£o</th>
                <th>SituaÃ§Ã£o</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) => (
                    <td key={j} className={j === 0 ? "font-semibold" : ""}>
                      {v}
                    </td>
                  ))}
                  <td>
                    <button
                      className="row-action"
                      onClick={() => setModal(`${screen} â€¢ detalhes`)}
                    >
                      Abrir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <aside className="space-y-4">
        <div className="panel p-5">
          <div className="iconbox blue">
            <Icon size={22} />
          </div>
          <h3 className="mt-4 font-bold">Resumo do mÃ³dulo</h3>
          <div className="mt-4 space-y-3">
            <Stat
              label="Registros ativos"
              value={screen === "Equipamentos" ? "403" : "128"}
            />
            <Stat label="PendÃªncias" value="6" />
            <Stat label="Atualizados hoje" value="24" />
          </div>
        </div>
        <div className="rounded-2xl bg-[#0b1930] p-5 text-white">
          <h3 className="font-bold">
            {screen === "Empresas" ? "SeparaÃ§Ã£o garantida" : "IntegraÃ§Ã£o ativa"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {screen === "Empresas"
              ? "Cada empresa possui usuÃ¡rios, contratos, mediÃ§Ãµes, equipamentos e documentos prÃ³prios. Somente o administrador geral pode alternar entre empresas."
              : "As informaÃ§Ãµes deste mÃ³dulo alimentam automaticamente a apropriaÃ§Ã£o e os relatÃ³rios gerenciais."}
          </p>
        </div>
      </aside>
    </div>
  );
}
const emptyEquipmentForm = () => ({ id: "", fleetNumber: "", plate: "", description: "", equipmentType: "", brand: "", model: "", manufactureYear: "", chassis: "", renavam: "", color: "", fuelType: "", serialNumber: "", ownerName: "", ownerTaxId: "", lessorId: "", lessorName: "", lessorTaxId: "", ownershipType: "leased", isCommodatum: "no", commodatumName: "", commodatumTaxId: "", status: "registering", monthlyRent: "", arrivalDate: "", departureDate: "", registrationDate: "", crlvExpiryDate: "", tachographNumber: "", tachographCalibrationDate: "", tachographExpiryDate: "", insuranceProvider: "", insurancePolicyNumber: "", insuranceStartDate: "", insuranceExpiryDate: "", projectName: "", frontName: "", costCenter: "", operatorName: "", measurementType: "kilometer", currentKilometer: "", currentHourmeter: "", observation: "" });
// Mantido apenas para compatibilidade com versÃµes antigas do componente mÃ³vel,
// que nÃ£o Ã© mais exibido nem aceita gravaÃ§Ãµes no sistema.
const newEntryChecklist = () => [] as Array<{ label: string; result: string; observation: string; photoName?: string }>;

function DeletionRequestButton({ companyId, module, entityType, entityId, label, snapshot, onSent }: { companyId: string; module: string; entityType: string; entityId: string; label: string; snapshot?: unknown; onSent?: (message: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [canDirectDelete, setCanDirectDelete] = useState(false);
  useEffect(() => {
    let active = true;
    if (!companyId) return;
    fetch(`/api/deletion-requests?companyId=${encodeURIComponent(companyId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => { if (active && data) setCanDirectDelete(Boolean(data.canApprove)); })
      .catch(() => {});
    return () => { active = false; };
  }, [companyId]);
  async function requestDeletion() {
    const promptText = canDirectDelete
      ? `Informe o motivo para excluir "${label}".\n\nA justificativa Ã© obrigatÃ³ria e ficarÃ¡ no histÃ³rico de auditoria.`
      : `Informe o motivo para solicitar a exclusÃ£o de "${label}".\n\nA justificativa Ã© obrigatÃ³ria e ficarÃ¡ no histÃ³rico de auditoria.`;
    const reason = window.prompt(promptText);
    if (reason === null) return;
    if (Math.min(reason.trim().length, 10) !== 10) return onSent?.("Informe uma justificativa com pelo menos 10 caracteres."); setBusy(true); const response = await fetch("/api/deletion-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, module, entityType, entityId, entityLabel: label, reason, snapshot }) }); const data = await response.json(); setBusy(false); onSent?.(response.ok ? data.message : data.error || "Nao foi possivel processar a exclusao."); if (response.ok && data.status === "approved") { setTimeout(() => window.location.reload(), 600);
    }
  }
  const idleLabel = canDirectDelete ? "Excluir" : "Solicitar exclusÃ£o";
  const busyLabel = canDirectDelete ? "Excluindo..." : "Enviando...";
  return <button type="button" disabled={busy} onClick={requestDeletion} className="row-action text-red-700 disabled:opacity-50"><Trash2 size={14}/>{busy ? busyLabel : idleLabel}</button>;
}

function ReopenRequestButton({ companyId, module, entityType, entityId, label, snapshot, onSent }: { companyId: string; module: string; entityType: "maintenance_order" | "fuel_entry" | "quick_service"; entityId: string; label: string; snapshot?: unknown; onSent?: (message: string) => void }) {
  const [busy, setBusy] = useState(false);
  async function requestReopening() {
    const reason = window.prompt(`Informe por que â€œ${label}â€ precisa ser reaberto.\n\nA justificativa Ã© obrigatÃ³ria e ficarÃ¡ no histÃ³rico de auditoria.`);
    if (reason === null) return;
    if (reason.trim().length < 10) return onSent?.("Informe uma justificativa com pelo menos 10 caracteres.");
    setBusy(true);
    const response = await fetch("/api/deletion-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, module, entityType: `reopen_${entityType}`, entityId, entityLabel: `Reabertura â€¢ ${label}`, reason, snapshot }) });
    const data = await response.json(); setBusy(false);
    onSent?.(response.ok ? data.message : data.error || "NÃ£o foi possÃ­vel solicitar a reabertura.");
  }
  return <button type="button" disabled={busy} onClick={requestReopening} className="row-action text-blue-700 disabled:opacity-50"><RefreshCw size={14}/>{busy ? "Enviando..." : "Solicitar reabertura"}</button>;
}

function DeletionApprovalPanel({ companyId }: { companyId: string }) {
  const [rows, setRows] = useState<any[]>([]), [canApprove, setCanApprove] = useState(false), [message, setMessage] = useState("");
  async function load() { if (!companyId) return; const response = await fetch(`/api/deletion-requests?companyId=${encodeURIComponent(companyId)}`), data = await response.json(); if (response.ok) { setRows(data.requests || []); setCanApprove(Boolean(data.canApprove)); } else setMessage(data.error || "NÃ£o foi possÃ­vel carregar as solicitaÃ§Ãµes."); }
  useEffect(() => { load(); }, [companyId]);
  async function decide(id: string, decision: "approved" | "rejected") {
    const note = decision === "approved" ? "" : window.prompt("Informe o motivo da rejeiÃ§Ã£o:") ?? "";
    if (decision === "rejected" && note.trim().length < 5) return setMessage("Informe o motivo da rejeiÃ§Ã£o.");
    const response = await fetch("/api/deletion-requests", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, id, decision, note }) }), data = await response.json();
    setMessage(response.ok ? (decision === "approved" ? "SolicitaÃ§Ã£o aprovada e registrada na auditoria." : "SolicitaÃ§Ã£o rejeitada e mantida no histÃ³rico.") : data.error || "NÃ£o foi possÃ­vel concluir a anÃ¡lise.");
    await load();
  }
  const statusLabel: Record<string,string> = { pending: "Pendente", approved: "Aprovada", rejected: "Rejeitada", failed: "Bloqueada por vÃ­nculo" };
  const moduleLabel: Record<string,string> = { contracts: "Contratos", maintenance: "ManutenÃ§Ã£o", equipment: "Equipamentos", invoices: "Notas fiscais", daily_parts: "Partes diÃ¡rias", measurements: "MediÃ§Ãµes", suppliers: "Fornecedores", master_data: "Cadastros gerais", fuel: "Abastecimento", quick_services: "ServiÃ§os rÃ¡pidos" };
  return <section className="panel overflow-hidden"><div className="panel-head"><div><h3>AprovaÃ§Ã£o de exclusÃµes</h3><p>HistÃ³rico permanente de solicitaÃ§Ãµes, motivos e decisÃµes do Administrador Master.</p></div><button onClick={load} className="btn-secondary"><RefreshCw size={16}/>Atualizar</button></div>{message && <div className="border-b border-blue-200 bg-blue-50 p-3 text-sm font-semibold text-blue-900">{message}</div>}<div className="overflow-x-auto"><table className="min-w-[1100px]"><thead><tr><th>Data</th><th>MÃ³dulo</th><th>Registro</th><th>Solicitante</th><th>Motivo</th><th>Status</th><th>DecisÃ£o</th><th>AÃ§Ãµes</th></tr></thead><tbody>{(Array.isArray(rows) ? rows : []).map((row) => <tr key={row.id}><td>{row.requestedAt ? new Date(row.requestedAt).toLocaleString("pt-BR") : "-"}</td><td>{moduleLabel[row.module] || row.module}</td><td className="font-semibold">{row.entityLabel}</td><td>{row.requestedByName || row.requestedBy}</td><td className="max-w-xs whitespace-normal">{row.reason}</td><td><Badge tone={row.status === "approved" ? "green" : row.status === "rejected" || row.status === "failed" ? "red" : "amber"}>{statusLabel[row.status] || row.status}</Badge></td><td className="text-xs">{row.reviewedByName ? <>{row.reviewedByName}<br/>{row.reviewedAt ? new Date(row.reviewedAt).toLocaleString("pt-BR") : ""}<br/>{row.reviewNote || ""}</> : "â€”"}</td><td>{row.status === "pending" && canApprove ? <div className="flex gap-2"><button onClick={() => decide(row.id, "approved")} className="row-action text-emerald-700"><CheckCircle2 size={14}/>Aprovar</button><button onClick={() => decide(row.id, "rejected")} className="row-action text-red-700"><X size={14}/>Rejeitar</button></div> : row.status === "pending" ? "Aguardando Master" : "ConcluÃ­da"}</td></tr>)}{!rows.length && <tr><td colSpan={8} className="py-8 text-center text-slate-500">Nenhuma solicitaÃ§Ã£o de exclusÃ£o registrada.</td></tr>}</tbody></table></div></section>;
}


function downloadCsvTemplate(filename: string, content: string) {
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function parseCsvRows(text: string): string[][] {
  const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  const sep = lines[0].includes(";") ? ";" : lines[0].includes("\t") ? "\t" : ",";
  return lines.map((line) => line.split(sep).map((cell) => cell.replace(/^"|"$/g, "").trim()));
}

function EquipmentPage() {
  const [openEqImport, setOpenEqImport] = useState(false);
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [records, setRecords] = useState<any[]>([]);
  const [form, setForm] = useState(emptyEquipmentForm);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [equipmentSortBy, setEquipmentSortBy] = useState("fleetNumber");
  const [equipmentSortDirection, setEquipmentSortDirection] = useState<"asc" | "desc">("asc");
  const [equipmentStatusFilter, setEquipmentStatusFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [documents, setDocuments] = useState<any[]>([]);
  const [uploadingDocument, setUploadingDocument] = useState("");
  const [equipmentTab, setEquipmentTab] = useState<"data" | "maintenance">("data");
  const [maintenanceHistory, setMaintenanceHistory] = useState<any[]>([]);
  const [equipmentTypes, setEquipmentTypes] = useState<any[]>([]);
  const [equipmentBrands, setEquipmentBrands] = useState<any[]>([]);
  const [equipmentModels, setEquipmentModels] = useState<any[]>([]);
  const [lessors, setLessors] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]), [fronts, setFronts] = useState<any[]>([]), [costCenters, setCostCenters] = useState<any[]>([]), [professionals, setProfessionals] = useState<any[]>([]);
  function change(key: string, value: string) { setForm((current) => ({ ...current, [key]: value })); }
  async function load(id = companyId) {
    if (!id) return;
    const [response, typeResponse, brandResponse, modelResponse, supplierResponse, projectResponse, frontResponse, costResponse, professionalResponse] = await Promise.all([
      fetch(`/api/equipment?companyId=${encodeURIComponent(id)}`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=tipo_equipamento`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=marca_equipamento`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=modelo_equipamento`),
      fetch(`/api/suppliers?companyId=${encodeURIComponent(id)}`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=obra`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=frente`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=centro_custo`),
      fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=profissional`),
    ]);
    const data = await response.json();
    if (response.ok) setRecords(data.equipment || []); else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os equipamentos.");
    const [typeData, brandData, modelData, supplierData, projectData, frontData, costData, professionalData] = await Promise.all([typeResponse.json(), brandResponse.json(), modelResponse.json(), supplierResponse.json(), projectResponse.json(), frontResponse.json(), costResponse.json(), professionalResponse.json()]);
    if (typeResponse.ok) setEquipmentTypes((typeData.records || []).filter((row: any) => row.active));
    if (brandResponse.ok) setEquipmentBrands((brandData.records || []).filter((row: any) => row.active));
    if (modelResponse.ok) setEquipmentModels((modelData.records || []).filter((row: any) => row.active));
    if (supplierResponse.ok) setLessors((supplierData.suppliers || []).filter((row: any) => row.active !== false));
    if (projectResponse.ok) setProjects((projectData.records || []).filter((row: any) => row.active));
    if (frontResponse.ok) setFronts((frontData.records || []).filter((row: any) => row.active));
    if (costResponse.ok) setCostCenters((costData.records || []).filter((row: any) => row.active));
    if (professionalResponse.ok) setProfessionals(professionalData.records || []);
  }
  useEffect(() => {
    fetch("/api/companies").then((r) => r.json()).then((data) => {
      const rows = data.companies || []; setCompanies(rows);
      if (rows[0]) { setCompanyId(rows[0].id); load(rows[0].id); }
    }).catch(() => setMessage("NÃ£o foi possÃ­vel carregar as empresas."));
  }, []);
  function edit(record: any) {
    const matchedLessor = lessors.find((row) => row.id === record.lessorId || (record.lessorTaxId && row.taxId === record.lessorTaxId) || (!record.lessorId && row.name === record.lessorName));
    setForm({ ...emptyEquipmentForm(), ...record, lessorId: record.lessorId || matchedLessor?.id || "", lessorName: record.lessorName || matchedLessor?.name || "", lessorTaxId: record.lessorTaxId || matchedLessor?.taxId || "", isCommodatum: record.isCommodatum ? "yes" : "no", manufactureYear: record.manufactureYear?.toString() || "", monthlyRent: ((record.monthlyRentCents || 0) / 100).toFixed(2).replace(".", ","), currentKilometer: record.currentKilometer?.toString() || "", currentHourmeter: record.currentHourmeter?.toString() || "" });
    setEquipmentTab("data"); setOpen(true); loadDocuments(record.id); loadMaintenanceHistory(record.id); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function loadMaintenanceHistory(equipmentId: string) {
    const response = await fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`), data = await response.json();
    if (!response.ok) return setMaintenanceHistory([]);
    const equipmentOrders = (data.orders || []).filter((row: any) => row.equipmentId === equipmentId);
    const enriched = await Promise.all(equipmentOrders.map(async (order: any) => { if (order.orderKind !== "purchase_service") return { ...order, items: [], totalCents: 0 }; const itemResponse = await fetch(`/api/maintenance/items?companyId=${encodeURIComponent(companyId)}&orderId=${encodeURIComponent(order.id)}`), itemData = await itemResponse.json(); const orderItems = itemResponse.ok ? itemData.items || [] : []; return { ...order, items: orderItems, totalCents: orderItems.reduce((sum: number, item: any) => sum + Number(item.totalCents || 0), 0) }; }));
    setMaintenanceHistory(enriched);
  }
  async function loadDocuments(equipmentId: string) {
    if (!companyId || !equipmentId) return setDocuments([]);
    const response = await fetch(`/api/equipment/documents?companyId=${encodeURIComponent(companyId)}&equipmentId=${encodeURIComponent(equipmentId)}`);
    const data = await response.json(); if (response.ok) setDocuments(data.documents || []);
  }
  function valueAfterLabel(text: string, labels: string[], pattern = "[^\\n]{2,80}") {
    for (const label of labels) {
      const match = text.match(new RegExp(`(?:${label})\\s*[:\\-]?\\s*(${pattern})`, "i"));
      if (match?.[1]) return match[1].trim().replace(/\s{2,}.*/, "");
    }
    return "";
  }
  function documentFields(text: string, documentType: string) {
    const clean = text.replace(/\r/g, "").replace(/[ \t]+/g, " ");
    const dateToIso = (value: string) => { const match = value.match(/(\d{2})[\/.\-](\d{2})[\/.\-](\d{4})/); return match ? `${match[3]}-${match[2]}-${match[1]}` : ""; };
    if (documentType === "crlv") {
      const plate = (clean.match(/\b[A-Z]{3}[0-9][A-Z0-9][0-9]{2}\b/i)?.[0] || "").toUpperCase();
      const renavam = valueAfterLabel(clean, ["RENAVAM"], "[0-9.\\- ]{9,16}").replace(/\D/g, "");
      const chassis = valueAfterLabel(clean, ["CHASSI"], "[A-Z0-9]{11,20}").replace(/[^A-Z0-9]/gi, "").toUpperCase();
      const ownerName = valueAfterLabel(clean, ["NOME(?: DO PROPRIETÃRIO)?", "PROPRIETÃRIO", "PROPRIETARIO"]);
      const ownerTaxId = valueAfterLabel(clean, ["CPF\\s*[/\\-]?\\s*CNPJ", "CPF", "CNPJ"], "[0-9.\\/\\-]{11,18}");
      const model = valueAfterLabel(clean, ["MARCA\\s*[/\\-]?\\s*MODELO", "MARCA/MODELO", "MODELO"]);
      const year = valueAfterLabel(clean, ["ANO FABRICAÃ‡ÃƒO", "ANO FABRICACAO", "ANO FAB\\.?"], "(?:19|20)\\d{2}");
      const color = valueAfterLabel(clean, ["COR PREDOMINANTE", "COR"], "[A-ZÃÃ‰ÃÃ“ÃšÃƒÃ•Ã‡ ]{3,30}");
      const fuelType = valueAfterLabel(clean, ["COMBUSTÃVEL", "COMBUSTIVEL"], "[A-ZÃÃ‰ÃÃ“ÃšÃƒÃ•Ã‡0-9 /-]{3,30}");
      return { plate, renavam, chassis, ownerName, ownerTaxId, model, manufactureYear: year, color, fuelType, ownershipType: ownerName ? "owned" : undefined };
    }
    if (documentType === "tachograph") {
      const dates = [...clean.matchAll(/\d{2}[\/.\-]\d{2}[\/.\-]\d{4}/g)].map((match) => dateToIso(match[0]));
      return { tachographNumber: valueAfterLabel(clean, ["NÃšMERO", "NUMERO", "NÂº"], "[A-Z0-9.\\/-]{3,30}"), tachographCalibrationDate: dates[0] || "", tachographExpiryDate: dates[1] || "" };
    }
    const dates = [...clean.matchAll(/\d{2}[\/.\-]\d{2}[\/.\-]\d{4}/g)].map((match) => dateToIso(match[0]));
    return { insuranceProvider: valueAfterLabel(clean, ["SEGURADORA", "SEGURADO"]), insurancePolicyNumber: valueAfterLabel(clean, ["APÃ“LICE", "APOLICE"], "[A-Z0-9.\\/-]{3,40}"), insuranceStartDate: dates[0] || "", insuranceExpiryDate: dates[1] || "" };
  }
  async function readDocument(file: File, documentType: string) {
    let text = "";
    if (file.type === "application/pdf") {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
      for (let pageNumber = 1; pageNumber <= Math.min(pdf.numPages, 3); pageNumber += 1) {
        const page = await pdf.getPage(pageNumber); const content = await page.getTextContent();
        text += `${content.items.map((item: any) => item.str || "").join(" ")}\n`;
      }
    } else {
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker("por");
      const result = await worker.recognize(file); text = result.data.text || ""; await worker.terminate();
    }
    if (!text.trim()) throw new Error("O documento nÃ£o possui texto legÃ­vel. Envie uma foto nÃ­tida ou um PDF pesquisÃ¡vel.");
    const values = documentFields(text, documentType); const found = Object.entries(values).filter(([, value]) => Boolean(value));
    if (!found.length) throw new Error("O arquivo foi lido, mas os campos nÃ£o foram identificados. Confira a qualidade e o tipo do documento.");
    setForm((current) => ({ ...current, ...Object.fromEntries(found) }));
    return found.length;
  }
  async function uploadDocument(documentType: string, file?: File) {
    if (!file) return;
    setUploadingDocument(documentType); setMessage("");
    let equipmentId = form.id;
    if (!equipmentId) {
      if (!navigator.onLine) { setUploadingDocument(""); return setMessage("Conecte-se Ã  internet para salvar o equipamento e enviar o documento."); }
      if (!form.fleetNumber.trim() || !form.description.trim()) { setUploadingDocument(""); return setMessage("Informe o NÂº da frota/ID e o Equipamento antes de anexar o documento."); }
      const createResponse = await fetch("/api/equipment", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(equipmentPayload()) });
      const createData = await createResponse.json();
      if (!createResponse.ok || !createData.equipment?.id) { setUploadingDocument(""); return setMessage(createData.error || "NÃ£o foi possÃ­vel salvar o equipamento para liberar o anexo."); }
      equipmentId = createData.equipment.id;
      setForm((current) => ({ ...current, id: equipmentId }));
      setMessage("Equipamento salvo como Em cadastramento. Enviando documento...");
      await load();
    }
    const payload = new FormData(); payload.append("companyId", companyId); payload.append("equipmentId", equipmentId); payload.append("documentType", documentType); payload.append("file", file);
    const response = await fetch("/api/equipment/documents", { method: "POST", body: payload });
    const data = await response.json(); setUploadingDocument("");
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel enviar o documento.");
    setMessage("Documento anexado. Lendo os dados para preencher o cadastro..."); await loadDocuments(equipmentId);
    try {
      const total = await readDocument(file, documentType);
      setMessage(`Documento anexado e lido. ${total} campo(s) preenchido(s) automaticamente; confira antes de salvar.`);
    } catch (error) {
      setMessage(`Documento anexado, mas a leitura automÃ¡tica nÃ£o foi concluÃ­da: ${error instanceof Error ? error.message : "erro de leitura"}`);
    }
  }
  async function save(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const response = await offlineRequest("/api/equipment", { method: form.id ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(equipmentPayload()) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar o equipamento.");
    setMessage(data.queued ? data.message : form.id ? "Equipamento atualizado." : "Equipamento cadastrado. Agora vocÃª pode anexar os documentos.");
    if (!data.queued && !form.id && data.equipment?.id) setForm((current) => ({ ...current, id: data.equipment.id }));
    if (!data.queued) await load();
  }
  function equipmentPayload() {
    const monthlyRentCents = Math.round((Number(form.monthlyRent.replace(/\./g, "").replace(",", ".")) || 0) * 100);
    return { ...form, companyId, status: form.status || "registering", isCommodatum: form.isCommodatum === "yes", monthlyRentCents, manufactureYear: form.manufactureYear ? Number(form.manufactureYear) : null, currentKilometer: form.currentKilometer === "" ? null : Number(form.currentKilometer), currentHourmeter: form.currentHourmeter === "" ? null : Number(form.currentHourmeter) };
  }
  const normalizeEquipmentSearch = (value: unknown) => String(value || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR")
    .replace(/[^a-z0-9]+/g, " ").trim();
  const searchTerms = normalizeEquipmentSearch(search).split(" ").filter(Boolean);
  const isEquipmentStatusMatch = (status: string) => {
    if (equipmentStatusFilter === "all") return true;
    if (equipmentStatusFilter === "active") return ["active", "available", "mobilized"].includes(status); if (equipmentStatusFilter === "waiting_mobilization") return status === "waiting_mobilization";
    if (equipmentStatusFilter === "maintenance") return status === "maintenance";
    if (equipmentStatusFilter === "demobilized") return status === "demobilized";
    return status === equipmentStatusFilter;
  };
  const filtered = records.filter((record) => {
    const searchable = normalizeEquipmentSearch([
      record.fleetNumber, record.plate, record.description, record.equipmentType,
      record.brand, record.model, record.lessorName, record.ownerName,
      record.projectName, record.costCenter, record.operatorName,
    ].filter(Boolean).join(" "));
    return searchTerms.every((term) => searchable.includes(term));
  }).filter((record) => isEquipmentStatusMatch(record.status)).sort((a, b) => {
    const result = String(a[equipmentSortBy] || "").localeCompare(String(b[equipmentSortBy] || ""), "pt-BR", { numeric: true, sensitivity: "base" });
    return equipmentSortDirection === "asc" ? result : -result;
  });
  return <div className="space-y-5">
      <section className="panel p-5"><div className="flex flex-wrap items-end justify-between gap-3"><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); load(e.target.value); }}>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select></label><div className="flex flex-wrap items-center gap-2"><button type="button" onClick={() => downloadCsvTemplate("modelo-equipamentos.csv", "Frota;Placa;Tipo;Marca;Modelo;Descricao;Proprietario;Obra;Centro_Custo\n169;TVC2E71;GUINDASTE;LIEBHERR;LTM 1100;GUINDASTE RODOVIARIO 100T;FROTA MANU;OBRA ALMEIDA;OPERACIONAL")} className="btn-secondary">Baixar modelo CSV</button><button type="button" onClick={() => setOpenEqImport(true)} className="btn-secondary"><FileSpreadsheet size={16}/> Atualizar Frota por Planilha</button><SpreadsheetImportModal open={openEqImport} onClose={() => setOpenEqImport(false)} title="Atualizar Frota por Planilha" subtitle="A planilha representa a SITUAÃ‡ÃƒO ATUAL da frota. Equipamentos existentes sÃ£o atualizados pelo ID; novos sÃ£o cadastrados. Nunca duplica por mudanÃ§a de canteiro, frente, motorista ou status." confirmLabel="ATUALIZAR FROTA" fields={[{key:"item",label:"ITEM",aliases:["itens","item"]},{key:"costCenter",label:"CANTEIRO / CENTRO DE CUSTO",aliases:["local","canteiro","centro de custo"]},{key:"plate",label:"PLACA",aliases:["placa"]},{key:"fleetNumber",label:"ID",aliases:["id"],required:true},{key:"equipmentType",label:"TIPO DE EQUIPAMENTO",aliases:["tipo equipamento","tipo"]},{key:"brandModel",label:"MARCA / MODELO",aliases:["marca/modelo","marca"]},{key:"operatorName",label:"MOTORISTA / OPERADOR",aliases:["motorista","operador"]},{key:"lessorName",label:"LOCADOR / FORNECEDOR",aliases:["locador","proprietario"]},{key:"monthlyRent",label:"VLR. LOCAÃ‡ÃƒO",aliases:["vlr. locacao","locacao"]},{key:"contractNumber",label:"NÂº CONTRATO",aliases:["contrato"]}]} onDownloadTemplate={() => downloadCsvTemplate("modelo-frota-oficial.csv", "ITENS;LOCAL;PLACA;ID;TIPO EQUIPAMENTO;MARCA/MODELO;ANO;STATUS EQUIPAMENTO;TIPO FROTA;MOTORISTA/OPERADOR;LOCADOR;DATA CHEGADA;VLR. LOCACAO;NÂº CONTRATO\n1;PONTE ALTA - TO;RSF-7A49;038;CAMINHONETE 4X4;TOYOTA HILUX;2023;ATIVO;LOCADA;JOAO SILVA;LOCADORA LTDA;2026-01-10;6500,00;CT-001")} analyzeFile={async (file: File) => { const XLSX = await import("xlsx"); const wb = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true }); const norm = (v: any) => String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(); let sn = wb.SheetNames[0], mx: any[][] = []; for (const name of wb.SheetNames) { const rows = XLSX.utils.sheet_to_json<any[]>(wb.Sheets[name], { header: 1, defval: "", raw: true }); if (rows.some((r) => r.filter((c) => /\b(ITENS|ITEM|LOCAL|CANTEIRO|PLACA|ID|FROTA|TIPO|MARCA|MODELO|MOTORISTA|OPERADOR|LOCADOR|CONTRATO)\b/.test(norm(c))).length >= 3)) { sn = name; mx = rows; break; } } if (!mx.length) mx = XLSX.utils.sheet_to_json<any[]>(wb.Sheets[sn], { header: 1, defval: "", raw: true }); let hIdx = mx.findIndex((r) => r.filter((c) => /\b(ITENS|ITEM|LOCAL|CANTEIRO|PLACA|ID|FROTA|TIPO|MARCA|MODELO|MOTORISTA|OPERADOR|LOCADOR|CONTRATO)\b/.test(norm(c))).length >= 3); if (hIdx < 0) hIdx = 0; const hd = mx[hIdx].map((v) => String(v || "").trim()); const hNorm = hd.map(norm); const col = (r: any[], ks: string[]) => { const i = hNorm.findIndex((h) => ks.some((k) => h.includes(k))); return i < 0 ? "" : r[i]; }; const toDt = (v: any) => !v ? "" : typeof v === "number" && v > 20000 ? new Date(Math.round((v - 25569) * 86400 * 1000)).toISOString().slice(0, 10) : v instanceof Date ? v.toISOString().slice(0, 10) : /^\d{2}\/\d{2}\/\d{4}/.test(String(v).trim()) ? String(v).trim().slice(0, 10).split("/").reverse().join("-") : /^\d{4}-\d{2}-\d{2}/.test(String(v).trim()) ? String(v).trim().slice(0, 10) : ""; const toMoney = (v: any) => typeof v === "number" ? Math.round(v * 100) : Math.round((Number(String(v || "").replace(/[^0-9,.-]/g, "").replace(/\./g, "").replace(",", ".")) || 0) * 100); const seen = new Set<string>(); const items = mx.slice(hIdx + 1).map((r, idx) => { const rawPl = String(col(r, ["PLACA"]) || "").trim().toUpperCase(), plate = rawPl.length <= 10 && !/PONTE|CANTEIRO|OBRA|SEDE|\s{2,}/i.test(rawPl) ? rawPl : "", idIdx = hNorm.findIndex((h) => h === "ID" || h.startsWith("ID ") || h === "FROTA"), idVal = idIdx >= 0 ? String(r[idIdx] || "").trim() : "", eqType = String(col(r, ["TIPO EQUIPAMENTO", "TIPO"]) || "").trim(), brandModel = String(col(r, ["MARCA/MODELO", "MARCA"]) || "").trim(), local = String(col(r, ["LOCAL", "CANTEIRO", "CENTRO DE CUSTO"]) || "").trim(), stRaw = norm(col(r, ["STATUS EQUIPAMENTO", "STATUS"])), dtDesmob = toDt(col(r, ["DT. DESMOB", "DESMOBILIZACAO", "DATA FINAL"])), isDemob = /DESMOB|INATIVO|ENCERRAD/.test(stRaw) || Boolean(dtDesmob), status = isDemob ? "demobilized" : /MANUT/.test(stRaw) ? "maintenance" : /AGUARD/.test(stRaw) ? "waiting_mobilization" : "active", frotaTipo = norm(col(r, ["TIPO FROTA"])), lessor = String(col(r, ["LOCADOR", "PROPRIETARIO"]) || "").trim(), ownershipType = /PROPRI/.test(frotaTipo) ? "owned" : (lessor || /LOCAD|TERCEIR/.test(frotaTipo)) ? "leased" : "owned", operatorName = String(col(r, ["MOTORISTA", "OPERADOR"]) || "").trim(), contractNumber = String(col(r, ["CONTRATO"]) || "").trim(), monthlyRentCents = toMoney(col(r, ["VLR. LOCACAO", "LOCACAO"])); const key = (idVal || plate).toUpperCase(); const isDup = Boolean(key && seen.has(key)); if (key) seen.add(key); const existing = records.find((rec: any) => (idVal && String(rec.fleetNumber || "").trim().toUpperCase() === idVal.toUpperCase()) || (plate && String(rec.plate || "").trim().toUpperCase() === plate)); const changes: { field: string; before: string; after: string }[] = []; if (existing) { if (local && local !== (existing.costCenter || existing.projectName || "")) changes.push({ field: "CANTEIRO", before: existing.costCenter || existing.projectName || "â€”", after: local }); if (plate && plate !== (existing.plate || "")) changes.push({ field: "PLACA", before: existing.plate || "â€”", after: plate }); if (eqType && eqType !== (existing.equipmentType || "")) changes.push({ field: "TIPO", before: existing.equipmentType || "â€”", after: eqType }); if (operatorName && operatorName !== (existing.operatorName || "")) changes.push({ field: "MOTORISTA/OPERADOR", before: existing.operatorName || "â€”", after: operatorName }); if (lessor && lessor !== (existing.lessorName || existing.ownerName || "")) changes.push({ field: "LOCADOR/FORNECEDOR", before: existing.lessorName || existing.ownerName || "â€”", after: lessor }); } else if (key) { if (local) changes.push({ field: "CANTEIRO", before: "", after: local }); if (eqType) changes.push({ field: "TIPO", before: "", after: eqType }); if (operatorName) changes.push({ field: "MOTORISTA", before: "", after: operatorName }); } const extras = [["Item", col(r, ["ITENS", "ITEM"])], ["FunÃ§Ã£o", col(r, ["FUNCAO"])], ["MatrÃ­cula", col(r, ["MATRICULA"])], ["Encarregado", col(r, ["ENCARREGADO"])], ["Supervisor", col(r, ["SUPERVISOR"])], ["Disciplina", col(r, ["DISCIPLINA"])], ["Data InÃ­cio", toDt(col(r, ["DATA INICIO"]))], ["Data Final", toDt(col(r, ["DATA FINAL"]))], ["MÃªs InÃ­cio", col(r, ["MES INICIO"])], ["Vlr. Mob/Desmob.", col(r, ["VLR. MOB", "MOB/DESMOB"])], ["Limite Hora MÃªs", col(r, ["LIMITE HORA"])], ["Dt. Prev. Desmob.", toDt(col(r, ["DT. PREV. DESMOB"]))], ["Reg. CNH", col(r, ["REG CNH"])], ["Val. CNH", toDt(col(r, ["VAL. CNH"]))], ["Tipo Faturamento", col(r, ["TIPO FATURAM"])], ["Obs.", col(r, ["OBSERVACAO"])]].filter(([, val]) => String(val || "").trim() !== "").map(([k, val]) => `${k}: ${String(val).trim()}`).join(" | "); const action = !key ? "error" as const : isDup ? "duplicate" as const : !existing ? "new" as const : changes.length > 0 ? "update" as const : "unchanged" as const; return { rowNumber: hIdx + idx + 2, code: idVal || plate || `L${hIdx + idx + 2}`, title: plate || eqType || "Equipamento", action, reason: !key ? "Sem ID e sem Placa" : isDup ? "ID/Placa repetido na planilha" : undefined, changes, summaryCols: { ID: idVal || "â€”", Placa: plate || "â€”", Tipo: eqType || "â€”", "Motorista/Operador": operatorName || "â€”", "Locador/Fornecedor": lessor || "â€”" }, payload: { rowNumber: hIdx + idx + 2, fleetNumber: idVal || plate, plate, equipmentType: eqType, brand: brandModel.split("/")[0]?.trim() || "", model: brandModel.split("/").slice(1).join("/").trim() || brandModel, description: [eqType, brandModel].filter(Boolean).join(" â€¢ ") || idVal || plate, manufactureYear: Number(col(r, ["ANO"])) || null, status, ownershipType, operatorName, supervisorName: [col(r, ["ENCARREGADO"]), col(r, ["SUPERVISOR"])].filter(Boolean).join(" / "), workFront: [col(r, ["FRENTE DE SERVICO"]), col(r, ["DISCIPLINA"])].filter(Boolean).join(" - "), lessorName: lessor, ownerName: ownershipType === "owned" ? (lessor || "PrÃ³prio") : "", arrivalDate: toDt(col(r, ["DATA CHEGADA", "DATA INICIO"])), departureDate: dtDesmob, monthlyRentCents, costCenter: local, projectName: local, contractNumber, observation: extras } }; }).filter((x) => (x.payload.fleetNumber || x.payload.plate) && !/TOTAL|RESUMO|SUBTOTAL/i.test(x.payload.fleetNumber)); return { sheetName: sn, headerRow: hIdx + 1, mappedColumns: hd.filter(Boolean).map((h) => ({ source: h, target: h.toUpperCase() })), items }; }} onConfirmImport={async (validItems: any[]) => { const res = await fetch("/api/equipment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ companyId, entries: validItems.map((v) => v.payload) }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error || "Falha ao atualizar frota."); await load(companyId); return { total: validItems.length, inserted: Number(data.imported || 0), updated: Number(data.updated || 0), unchanged: 0, duplicates: 0, conflicts: 0, errors: Number(data.rejected || 0), details: validItems.map((v) => ({ code: v.code, title: v.title, info: v.changes.map((c: any) => `${c.field}: ${c.before ? c.before + " â†’ " : ""}${c.after}`).join(" | ") || "Novo cadastro" })) }; }} /><button onClick={() => { setForm(emptyEquipmentForm()); setDocuments([]); setOpen(!open); }} className="btn-primary"><Plus size={17} />{open ? "Fechar cadastro" : "Cadastrar equipamento"}</button></div></div></section>
    <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900"><strong>Regra multiempresa:</strong> as funcionalidades sÃ£o iguais para todas as empresas administradas. Os equipamentos e demais dados permanecem separados pela empresa selecionada.</div>
    {open && <section className="panel overflow-hidden"><div className="panel-head"><div><h3>{form.id ? "Editar equipamento" : "Novo equipamento"}</h3><p>Dados cadastrais e histÃ³rico completo da manutenÃ§Ã£o</p></div><div className="flex gap-2"><button type="button" onClick={() => setEquipmentTab("data")} className={equipmentTab === "data" ? "btn-primary" : "btn-secondary"}>Dados do equipamento</button><button type="button" disabled={!form.id} onClick={() => setEquipmentTab("maintenance")} className={equipmentTab === "maintenance" ? "btn-primary" : "btn-secondary"}>ManutenÃ§Ã£o preventiva e corretiva</button></div></div>{selectedType === "efetivo" ? (
            <EfetivoDirectPanel companyId={companyId} onSaved={() => { void load(); }} />
          ) : (
          <form onSubmit={save} className={`${equipmentTab === "data" ? "space-y-5 p-5" : "hidden"}`}>
      <div><h4 className="font-bold text-blue-900">IdentificaÃ§Ã£o</h4><div className="mt-3 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
        <label className="text-sm font-semibold">NÂº da frota / ID<input required className="input mt-1" value={form.fleetNumber} onChange={(e) => change("fleetNumber", e.target.value)} /></label>
        <label className="text-sm font-semibold">Placa<input className="input mt-1 uppercase" value={form.plate} onChange={(e) => change("plate", e.target.value.toUpperCase())} /></label>
        <label className="text-sm font-semibold">Tipo de equipamento<select className="input mt-1" value={form.equipmentType} onChange={(e) => change("equipmentType", e.target.value)}><option value="">Selecione</option>{equipmentTypes.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Equipamento<input required list="equipment-description-options" className="input mt-1" value={form.description} onChange={(e) => change("description", e.target.value)} placeholder="Selecione ou informe"/><datalist id="equipment-description-options">{[...new Set([...equipmentModels.map((row) => row.name), ...records.map((row) => row.description)])].filter(Boolean).map((value) => <option key={value} value={value}/>)}</datalist></label>
        <label className="text-sm font-semibold">Marca<select className="input mt-1" value={form.brand} onChange={(e) => change("brand", e.target.value)}><option value="">Selecione</option>{equipmentBrands.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Modelo<select className="input mt-1" value={form.model} onChange={(e) => change("model", e.target.value)}><option value="">Selecione</option>{equipmentModels.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Ano de fabricaÃ§Ã£o<input type="number" className="input mt-1" value={form.manufactureYear} onChange={(e) => change("manufactureYear", e.target.value)} /></label>
        <label className="text-sm font-semibold">Cor<input className="input mt-1" value={form.color} onChange={(e) => change("color", e.target.value)} /></label>
        <label className="text-sm font-semibold">CombustÃ­vel<select className="input mt-1" value={form.fuelType} onChange={(e) => change("fuelType", e.target.value)}><option value="">Selecione</option><option>Diesel S10</option><option>Diesel S500</option><option>Gasolina</option><option>Etanol</option><option>Flex</option><option>ElÃ©trico</option><option>HÃ­brido</option><option>GNV</option><option>NÃ£o se aplica</option></select></label>
        <label className="text-sm font-semibold">Chassi<input className="input mt-1 uppercase" value={form.chassis} onChange={(e) => change("chassis", e.target.value.toUpperCase())} /></label>
        <label className="text-sm font-semibold">Renavam<input className="input mt-1" value={form.renavam} onChange={(e) => change("renavam", e.target.value)} /></label>
        <label className="text-sm font-semibold">NÃºmero de sÃ©rie<input className="input mt-1" value={form.serialNumber} onChange={(e) => change("serialNumber", e.target.value)} /></label>
      </div></div>
      <div><h4 className="font-bold text-blue-900">Propriedade e contrato</h4><div className="mt-3 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
        <label className="text-sm font-semibold">PrÃ³prio?<select className="input mt-1" value={form.ownershipType} onChange={(e) => change("ownershipType", e.target.value)}><option value="owned">Sim</option><option value="leased">NÃ£o</option></select></label>
        {form.ownershipType === "owned" ? <>
          <label className="text-sm font-semibold">ProprietÃ¡rio<input required className="input mt-1" value={form.ownerName} onChange={(e) => change("ownerName", e.target.value)} /></label>
          <label className="text-sm font-semibold">CPF/CNPJ do proprietÃ¡rio<input required className="input mt-1" value={form.ownerTaxId} onChange={(e) => change("ownerTaxId", e.target.value)} /></label>
        </> : <>
          <label className="text-sm font-semibold">Locador/fornecedor<select required className="input mt-1" value={form.lessorId} onChange={(e) => { const supplier = lessors.find((row) => row.id === e.target.value); setForm((current) => ({ ...current, lessorId: e.target.value, lessorName: supplier?.name || "", lessorTaxId: supplier?.taxId || "" })); }}><option value="">Selecione um fornecedor cadastrado</option>{lessors.map((row) => <option key={row.id} value={row.id}>{row.name}{row.tradeName ? ` â€¢ ${row.tradeName}` : ""}{row.taxId ? ` â€¢ ${row.taxId}` : ""}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">Lista da empresa selecionada â€¢ {lessors.length} fornecedor(es)</span></label>
          <label className="text-sm font-semibold">CPF/CNPJ do locador<input readOnly className="input mt-1 bg-slate-50" value={form.lessorTaxId} /></label>
        </>}
        <label className="text-sm font-semibold">Comodato?<select className="input mt-1" value={form.isCommodatum} onChange={(e) => change("isCommodatum", e.target.value)}><option value="no">NÃ£o</option><option value="yes">Sim</option></select></label>
        {form.isCommodatum === "yes" && <><label className="text-sm font-semibold">Empresa locadora (comodato)<input required className="input mt-1" value={form.commodatumName} onChange={(e) => change("commodatumName", e.target.value)} /></label><label className="text-sm font-semibold">CNPJ da empresa locadora<input required className="input mt-1" value={form.commodatumTaxId} onChange={(e) => change("commodatumTaxId", e.target.value)} /></label></>}
        <label className="text-sm font-semibold">Status<select className="input mt-1" value={form.status} onChange={(e) => change("status", e.target.value)}><option value="registering">Em cadastramento</option><option value="waiting_mobilization">Aguardando mobilizaÃ§Ã£o</option><option value="available">DisponÃ­vel</option><option value="active">Ativo</option><option value="maintenance">ManutenÃ§Ã£o</option><option value="demobilized">Desmobilizado</option></select></label>
        <label className="text-sm font-semibold">Data de chegada<input type="date" className="input mt-1" value={form.arrivalDate} onChange={(e) => change("arrivalDate", e.target.value)} /></label>
        <label className="text-sm font-semibold">Data de saÃ­da<input type="date" className="input mt-1" value={form.departureDate} onChange={(e) => change("departureDate", e.target.value)} /></label>
      </div></div>
      <div><h4 className="font-bold text-blue-900">DocumentaÃ§Ã£o e guia do tacÃ³grafo</h4><div className="mt-3 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
        <label className="text-sm font-semibold">Data do cadastro<input type="date" className="input mt-1" value={form.registrationDate} onChange={(e) => change("registrationDate", e.target.value)} /></label>
        <label className="text-sm font-semibold">Vencimento CRLV<input type="date" className="input mt-1" value={form.crlvExpiryDate} onChange={(e) => change("crlvExpiryDate", e.target.value)} /></label>
        <label className="text-sm font-semibold">NÃºmero do tacÃ³grafo<input className="input mt-1" value={form.tachographNumber} onChange={(e) => change("tachographNumber", e.target.value)} /></label>
        <label className="text-sm font-semibold">EmissÃ£o/aferiÃ§Ã£o do tacÃ³grafo<input type="date" className="input mt-1" value={form.tachographCalibrationDate} onChange={(e) => change("tachographCalibrationDate", e.target.value)} /></label>
        <label className="text-sm font-semibold">Vencimento do tacÃ³grafo<input type="date" className="input mt-1" value={form.tachographExpiryDate} onChange={(e) => change("tachographExpiryDate", e.target.value)} /></label>
      </div></div>
      <div><h4 className="font-bold text-blue-900">ApÃ³lice de seguro</h4><div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm font-semibold">Seguradora/segurado<input className="input mt-1" value={form.insuranceProvider} onChange={(e) => change("insuranceProvider", e.target.value)} /></label>
        <label className="text-sm font-semibold">NÃºmero da apÃ³lice<input className="input mt-1" value={form.insurancePolicyNumber} onChange={(e) => change("insurancePolicyNumber", e.target.value)} /></label>
        <label className="text-sm font-semibold">InÃ­cio do seguro<input type="date" className="input mt-1" value={form.insuranceStartDate} onChange={(e) => change("insuranceStartDate", e.target.value)} /></label>
        <label className="text-sm font-semibold">Vencimento do seguro<input type="date" className="input mt-1" value={form.insuranceExpiryDate} onChange={(e) => change("insuranceExpiryDate", e.target.value)} /></label>
      </div></div>
      <div><h4 className="font-bold text-blue-900">Anexar e consultar documentos</h4><p className="mt-1 text-sm text-slate-500">Formatos aceitos: PDF, JPG ou PNG, atÃ© 10 MB.</p>
        {!form.id && <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm font-semibold text-blue-900">Os anexos estÃ£o liberados. Ao escolher o primeiro arquivo, o sistema salvarÃ¡ automaticamente o equipamento como <strong>Em cadastramento</strong>. Informe antes o NÂº da frota/ID e o Equipamento.</div>}
        <div className="mt-3 grid gap-3 md:grid-cols-3">{[["crlv", "CRLV"], ["tachograph", "Guia do tacÃ³grafo"], ["insurance", "ApÃ³lice de seguro"]].map(([type, label]) => {
          const current = documents.find((document) => document.documentType === type);
          return <div key={type} className="rounded-xl border border-slate-200 p-4"><div className="font-bold">{label}</div><div className="mt-1 min-h-8 truncate text-xs text-slate-500">{current?.fileName || "Nenhum arquivo anexado"}</div><div className="mt-3 flex flex-wrap gap-2"><label className={`btn-secondary ${uploadingDocument ? "pointer-events-none opacity-60" : ""}`}><Upload size={16} />{uploadingDocument === type ? "Enviando..." : current ? "Substituir" : "Anexar"}<input disabled={Boolean(uploadingDocument)} type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" onChange={(e) => uploadDocument(type, e.target.files?.[0])} /></label>{current && <a className="btn-secondary" target="_blank" rel="noreferrer" href={`/api/equipment/documents?companyId=${encodeURIComponent(companyId)}&id=${encodeURIComponent(current.id)}`}><FileText size={16} />Abrir</a>}</div></div>;
        })}</div>
        <div className="mt-3 rounded-xl bg-blue-50 p-3 text-sm text-blue-900"><strong>Leitura automÃ¡tica:</strong> apÃ³s anexar, o sistema lÃª PDFs pesquisÃ¡veis e imagens, preenche os campos identificados e mantÃ©m o arquivo disponÃ­vel para consulta. Confira os dados antes de salvar.</div>
      </div>
      <div><h4 className="font-bold text-blue-900">AlocaÃ§Ã£o atual</h4><div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm font-semibold">Obra<select className="input mt-1" value={form.projectName} onChange={(e) => change("projectName", e.target.value)}><option value="">Selecione uma obra cadastrada</option>{projects.map((row) => <option key={row.id} value={row.name}>{row.code ? `${row.code} â€¢ ` : ""}{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Frente de serviÃ§o<select className="input mt-1" value={form.frontName} onChange={(e) => change("frontName", e.target.value)}><option value="">Selecione uma frente cadastrada</option>{fronts.map((row) => <option key={row.id} value={row.name}>{row.code ? `${row.code} â€¢ ` : ""}{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Centro de custo<select className="input mt-1" value={form.costCenter} onChange={(e) => change("costCenter", e.target.value)}><option value="">Selecione um centro de custo</option>{costCenters.map((row) => <option key={row.id} value={row.name}>{row.code ? `${row.code} â€¢ ` : ""}{row.name}</option>)}</select></label>
        <label className="text-sm font-semibold">Condutor/operador<input list="equipment-professionals-options" className="input mt-1" placeholder="Digite ou selecione o condutor/operador" value={form.operatorName} onChange={(e) => change("operatorName", e.target.value)} /><datalist id="equipment-professionals-options">{professionals.map((row) => <option key={row.id} value={row.name}>{row.code ? `${row.code} ? ${row.name}` : row.name}</option>)}</datalist></label>
        <label className="text-sm font-semibold">Encarregado<input list="equipment-professionals-options" className="input mt-1" placeholder="Digite ou selecione o encarregado" value={String(form.observation || "").split("|").map((s: string) => s.trim()).find((s: string) => /^Encarregado:/i.test(s))?.replace(/^Encarregado:\s*/i, "") || ""} onChange={(e) => { const raw = e.target.value; const val = raw.trim(); let obs = String(form.observation || "").split("|").map((s: string) => s.trim()).filter((s: string) => s && !/^Encarregado:/i.test(s)).join(" | ").trim(); if (val) obs = obs ? obs + " | Encarregado: " + raw : "Encarregado: " + raw; change("observation", obs); }} /></label>
        <label className="text-sm font-semibold">Supervisor<input list="equipment-professionals-options" className="input mt-1" placeholder="Digite ou selecione o supervisor" value={String(form.observation || "").split("|").map((s: string) => s.trim()).find((s: string) => /^Supervisor:/i.test(s))?.replace(/^Supervisor:\s*/i, "") || ""} onChange={(e) => { const raw = e.target.value; const val = raw.trim(); let obs = String(form.observation || "").split("|").map((s: string) => s.trim()).filter((s: string) => s && !/^Supervisor:/i.test(s)).join(" | ").trim(); if (val) obs = obs ? obs + " | Supervisor: " + raw : "Supervisor: " + raw; change("observation", obs); }} /></label>
      </div></div>
      <div><h4 className="font-bold text-blue-900">MediÃ§Ã£o e perÃ­odo</h4><div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm font-semibold">Tipo de mediÃ§Ã£o<select className="input mt-1" value={form.measurementType} onChange={(e) => change("measurementType", e.target.value)}><option value="kilometer">QuilÃ´metro</option><option value="hourmeter">HorÃ­metro</option><option value="daily">DiÃ¡ria</option><option value="monthly">Mensal</option></select></label>
        <label className="text-sm font-semibold">KM atual<input type="number" className="input mt-1" value={form.currentKilometer} onChange={(e) => change("currentKilometer", e.target.value)} /></label>
        <label className="text-sm font-semibold">HorÃ­metro atual<input type="number" className="input mt-1" value={form.currentHourmeter} onChange={(e) => change("currentHourmeter", e.target.value)} /></label>
      </div></div>
      <label className="block text-sm font-semibold">ObservaÃ§Ãµes<textarea className="input mt-1 min-h-20" value={form.observation} onChange={(e) => change("observation", e.target.value)} /></label>
      {message && <div className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}
      <div className="flex justify-end gap-2"><button type="button" onClick={() => { setOpen(false); setForm(emptyEquipmentForm()); }} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">â† Voltar</button><button type="button" onClick={() => { setOpen(false); setForm(emptyEquipmentForm()); }} className="btn-secondary">Cancelar</button><button disabled={busy || !companyId} className="btn-primary"><CheckCircle2 size={17} />{busy ? "Salvando..." : "Salvar equipamento"}</button></div>
    </form>)}{equipmentTab === "maintenance" && <div className="p-5"><div className="mb-4 grid gap-3 sm:grid-cols-3"><Mini value={String(maintenanceHistory.length)} label="Ordens de serviÃ§o"/><Mini value={String(maintenanceHistory.filter((row: any) => row.maintenanceType?.toLowerCase().includes("prevent")).length)} label="Preventivas"/><Mini value={String(maintenanceHistory.filter((row: any) => row.maintenanceType?.toLowerCase().includes("corret")).length)} label="Corretivas"/></div><div className="overflow-x-auto rounded-xl border border-slate-200"><table className="min-w-[1050px]"><thead><tr><th>O.S.</th><th>Abertura</th><th>Encerramento</th><th>Tipo</th><th>Natureza</th><th>DescriÃ§Ã£o</th><th>KM/HorÃ­metro</th><th>PeÃ§as e serviÃ§os</th><th>Total</th><th>Status</th></tr></thead><tbody>{maintenanceHistory.length ? maintenanceHistory.map((row: any) => <tr key={row.id}><td className="font-bold text-blue-800">{row.orderNumber}</td><td>{row.startedAt?.split("-").reverse().join("/")}</td><td>{row.closedAt ? String(row.closedAt).slice(0,10).split("-").reverse().join("/") : "â€”"}</td><td>{row.maintenanceType}</td><td>{row.orderKind === "daily_maintenance" ? "Operacional" : "Compras/serviÃ§os"}</td><td>{row.description}</td><td>{row.kilometer != null ? `${row.kilometer} km` : row.hourmeter != null ? `${row.hourmeter} h` : "â€”"}</td><td>{row.items.length ? row.items.map((item: any) => item.productService).join(", ") : "â€”"}</td><td className="font-semibold">{(Number(row.totalCents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td><Badge tone={row.status === "closed" ? "green" : "amber"}>{row.status === "closed" ? "ConcluÃ­da" : "Aberta"}</Badge></td></tr>) : <tr><td colSpan={10} className="py-10 text-center text-slate-500">Nenhuma manutenÃ§Ã£o registrada para este equipamento.</td></tr>}</tbody></table></div></div>}</section>}
    {!open && message && <div className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}
    <section className="panel overflow-hidden"><div className="panel-head flex-wrap"><div><h3>Equipamentos cadastrados</h3><p>{records.length} registro(s) nesta empresa â€¢ {filtered.length} exibido(s)</p></div><div className="flex flex-wrap gap-2"><label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2"><Search size={16} /><input className="w-48 bg-transparent text-sm outline-none" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ID, placa, equipamento, marca, modelo, locador, obra ou operador" /></label><select className="input w-auto" value={equipmentStatusFilter} onChange={(e) => setEquipmentStatusFilter(e.target.value)}><option value="all">Todos os status</option><option value="active">Ativos</option><option value="waiting_mobilization">Aguardando mobilizaÃ§Ã£o</option><option value="maintenance">Em manutenÃ§Ã£o</option><option value="demobilized">Desmobilizados</option></select><select className="input w-auto" value={equipmentSortBy} onChange={(e) => setEquipmentSortBy(e.target.value)}><option value="fleetNumber">Ordenar: ID</option><option value="plate">Ordenar: Placa</option><option value="description">Ordenar: Equipamento</option><option value="brand">Ordenar: Marca</option><option value="status">Ordenar: Status</option></select><button className="btn-secondary" onClick={() => setEquipmentSortDirection((value) => value === "asc" ? "desc" : "asc")}>{equipmentSortDirection === "asc" ? "â†‘ Crescente" : "â†“ Decrescente"}</button></div></div><div className="overflow-x-auto"><table><thead><tr><th>ID</th><th>Placa</th><th>Equipamento</th><th>Marca/Modelo</th><th>ProprietÃ¡rio/Locador</th><th>Status</th><th>AÃ§Ãµes</th></tr></thead><tbody>{filtered.map((record) => <tr key={record.id}><td className="font-bold">{record.fleetNumber}</td><td>{record.plate || "â€”"}</td><td><div className="font-semibold">{record.description}</div><div className="text-xs text-slate-500">{record.equipmentType || "Tipo nÃ£o informado"}</div></td><td>{[record.brand, record.model].filter(Boolean).join(" / ") || "â€”"}</td><td>{record.lessorName || record.ownerName || "â€”"}</td><td><Badge tone={record.status === "maintenance" ? "amber" : record.status === "demobilized" ? "slate" : "green"}>{record.status === "maintenance" ? "ManutenÃ§Ã£o" : record.status === "demobilized" ? "Desmobilizado" : record.status === "mobilized" ? "Mobilizado" : record.status === "waiting_mobilization" ? "Aguardando mobilizaÃ§Ã£o" : record.status === "registering" ? "Em cadastramento" : record.status === "active" ? "Ativo" : "DisponÃ­vel"}</Badge></td><td><div className="flex flex-wrap gap-2"><button onClick={() => edit(record)} className="row-action"><Pencil size={14} /> Editar</button><DeletionRequestButton companyId={companyId} module="equipment" entityType="equipment" entityId={record.id} label={`Equipamento ${record.fleetNumber} â€¢ ${record.plate || record.description}`} snapshot={record} onSent={setMessage}/></div></td></tr>)}{!filtered.length && <tr><td colSpan={7} className="py-10 text-center text-slate-500">{records.length ? "Nenhum equipamento encontrado com os filtros informados." : "Nenhum equipamento cadastrado nesta empresa."}</td></tr>}</tbody></table></div></section>
  </div>;
}

function PartDailyPage({ setModal, setScreen }: { setModal: (s: string) => void; setScreen?: (s: Screen) => void }) {
  const [openDailyModal, setOpenDailyModal] = useState(false);
  type DailyImportField = "date" | "fleet" | "plate" | "type" | "status" | "order" | "hs" | "he" | "ks" | "ke" | "obs";
  const dailyImportFields: { key: DailyImportField; label: string }[] = [
    { key: "date", label: "Data" }, { key: "fleet", label: "ID / Frota" }, { key: "plate", label: "Placa" }, { key: "type", label: "Tipo de equipamento (conferÃªncia)" },
    { key: "status", label: "SituaÃ§Ã£o" }, { key: "order", label: "NÂº da O.S." }, { key: "hs", label: "HorÃ­metro inicial" },
    { key: "he", label: "HorÃ­metro final" }, { key: "ks", label: "KM inicial" }, { key: "ke", label: "KM final" }, { key: "obs", label: "ObservaÃ§Ã£o" },
  ];
  const companiesCacheKey = "frota-offline-companies";
  const selectedCompanyCacheKey = "frota-offline-selected-company";
  const equipmentCacheKey = (id: string) => `frota-offline-equipment-${id}`;
  const maintenanceCacheKey = (id: string) => `frota-offline-maintenance-${id}`;
  const today = new Date().toISOString().slice(0, 10);
  const [mode, setMode] = useState<"manual" | "history" | "import">("history");
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [historyFrom, setHistoryFrom] = useState(today.slice(0, 8) + "01");
  const [historyTo, setHistoryTo] = useState(today);
  const [historyDetailDate, setHistoryDetailDate] = useState("");
  const [historyEquipmentFilter, setHistoryEquipmentFilter] = useState("");
  const [fromAppropriation, setFromAppropriation] = useState(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("frota_daily_jump");
      if (!raw) {
        if (sessionStorage.getItem("frota_came_from_appropriation") === "1") setFromAppropriation(true);
        return;
      }
      sessionStorage.removeItem("frota_daily_jump");
      sessionStorage.setItem("frota_came_from_appropriation", "1");
      setFromAppropriation(true);
      setMode("history");
      if (jump.date) {
        setHistoryFrom(jump.date);
        setHistoryTo(jump.date);
        setHistoryDetailDate(jump.date);
      }
      if (jump.equipmentId) {
        setHistoryEquipmentFilter(String(jump.equipmentId));
        setTimeout(() => {
          setMode("history");
          if (jump.date) {
            setHistoryFrom(jump.date);
            setHistoryTo(jump.date);
            setHistoryDetailDate(jump.date);
          }
          setHistoryEquipmentFilter(String(jump.equipmentId));
        }, 250);
      }
    } catch {}
  }, []);
  const [historyWorksiteFilter, setHistoryWorksiteFilter] = useState("");
  const [equipmentOptions, setEquipmentOptions] = useState<{ id: string; fleetNumber: string; plate: string | null; description: string; equipmentType?: string | null; currentKilometer?: number | null; currentHourmeter?: number | null }[]>([]);
  const [operationalOrders, setOperationalOrders] = useState<any[]>([]);
  const [editingDailyId, setEditingDailyId] = useState("");
  const [form, setForm] = useState({ entryDate: today, fleetNumber: "", plate: "", status: "T", maintenanceOrderNumber: "", hourmeterStart: "", hourmeterEnd: "", kilometerStart: "", kilometerEnd: "", observation: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [importErrors, setImportErrors] = useState<{ row: number; error: string }[]>([]);
  const [importResults, setImportResults] = useState<{ row: number; outcome: "imported" | "queued" | "rejected"; entryDate: string; fleetNumber: string; plate: string; status: string; errorType: string; detail: string }[]>([]);
  const [dailyImportDraft, setDailyImportDraft] = useState<{ fileName: string; sheetName: string; headerRow: number; headers: string[]; rows: { rowNumber: number; cells: any[] }[] } | null>(null);
  const [dailyImportMapping, setDailyImportMapping] = useState<Record<DailyImportField, number>>({ date: -1, fleet: -1, plate: -1, type: -1, status: -1, order: -1, hs: -1, he: -1, ks: -1, ke: -1, obs: -1 });
  const day31 = form.entryDate.endsWith("-31");
  const roundReading = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
  const readingTotal = (start: number | string | null | undefined, end: number | string | null | undefined) => start == null || end == null || start === "" || end === "" ? null : roundReading(Number(end) - Number(start));
  const formatReading = (value: number | null) => value == null ? "-" : value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const totalHourmeter = readingTotal(form.hourmeterStart, form.hourmeterEnd) ?? 0;
  const totalKilometer = readingTotal(form.kilometerStart, form.kilometerEnd) ?? 0;
  const historyFiltered = history.filter((row) =>
    (!historyEquipmentFilter || row.equipmentId === historyEquipmentFilter) &&
    (!historyWorksiteFilter || (row.projectName || "") === historyWorksiteFilter)
  );
  const historyFilteredDays = Object.entries(historyFiltered.reduce((groups: Record<string, any[]>, row) => { (groups[row.entryDate] ||= []).push(row); return groups; }, {})).sort(([a], [b]) => b.localeCompare(a)) as [string, any[]][];
  const historyWorksites = [...new Set(history.map((row) => String(row.projectName || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const dailyImportPreview = useMemo(() => {
    if (!dailyImportDraft) return [] as any[];
    const normalize = (value: unknown) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
    const cell = (row: any[], field: DailyImportField) => dailyImportMapping[field] >= 0 ? row[dailyImportMapping[field]] ?? "" : "";
    const dateValue = (raw: any) => {
      if (raw instanceof Date) return raw.toISOString().slice(0, 10);
      if (typeof raw === "number") { const date = new Date(Math.round((raw - 25569) * 86400000)); return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10); }
      const text = String(raw ?? "").trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
      const parts = text.split(/[\/.-]/);
      return parts.length === 3 ? `${parts[2].padStart(4, "20")}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}` : "";
    };
    const statusValue = (raw: any) => {
      const text = normalize(raw);
      if (text === "T" || text.includes("TRABALHANDO")) return "T";
      if (text === "D" || text.includes("DISPOSICAO")) return "D";
      if (text === "M" || text.includes("MANUTENCAO")) return "M";
      if (text === "AB" || text.includes("ABONO")) return "AB";
      return "";
    };
    const seen = new Set<string>();
    return dailyImportDraft.rows.map(({ rowNumber, cells }) => {
      const entryDate = dateValue(cell(cells, "date"));
      const fleetNumber = String(cell(cells, "fleet") ?? "").trim().replace(/^[.\s-]+$/, "");
      const plate = String(cell(cells, "plate") ?? "").trim().replace(/^[.\s-]+$/, "");
      const status = statusValue(cell(cells, "status"));
      const sheetEquipmentType = String(cell(cells, "type") ?? "").trim();
      const fleetMatch = fleetNumber ? equipmentOptions.find((asset) => normalize(asset.fleetNumber) === normalize(fleetNumber)) : undefined;
      const plateMatch = plate ? equipmentOptions.find((asset) => normalize(asset.plate) === normalize(plate)) : undefined;
      const asset = fleetMatch || plateMatch;
      const readings = (field: DailyImportField) => {
        const raw = cell(cells, field);
        if (raw === "" || raw == null) return null;
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : Number.NaN;
      };
      const hourmeterStart = readings("hs"), hourmeterEnd = readings("he"), kilometerStart = readings("ks"), kilometerEnd = readings("ke");
      let errorType = "", detail = "Pronto para importar.";
      const validDate = /^\d{4}-\d{2}-\d{2}$/.test(entryDate) && !Number.isNaN(new Date(`${entryDate}T00:00:00Z`).getTime()) && new Date(`${entryDate}T00:00:00Z`).toISOString().slice(0, 10) === entryDate;
      if (!validDate) { errorType = "Data invÃ¡lida"; detail = "Confira a data desta linha."; }
      else if (!fleetNumber && !plate) { errorType = "IdentificaÃ§Ã£o ausente"; detail = "Informe o ID/Frota ou a placa."; }
      
      
      else if (!asset) { errorType = "Equipamento nÃ£o encontrado"; detail = `NÃ£o encontrei ID/Frota ${fleetNumber || "-"} nem placa ${plate || "-"} nesta empresa.`; }
      
      else if ([hourmeterStart, hourmeterEnd, kilometerStart, kilometerEnd].some((value) => value != null && (!Number.isFinite(value) || value < 0))) { errorType = "Leitura invÃ¡lida"; detail = "HorÃ­metro e KM devem ser nÃºmeros iguais ou maiores que zero."; }
      else if (hourmeterStart != null && hourmeterEnd != null && hourmeterEnd < hourmeterStart) { errorType = "HorÃ­metro invÃ¡lido"; detail = "O valor final estÃ¡ abaixo do inicial."; }
      else if (kilometerStart != null && kilometerEnd != null && kilometerEnd < kilometerStart) { errorType = "KM invÃ¡lido"; detail = "O valor final estÃ¡ abaixo do inicial."; }
      else if (asset) {
        const key = `${asset.id}|${entryDate}`;
        if (seen.has(key)) { errorType = "Duplicidade na planilha"; detail = "Outro registro do arquivo jÃ¡ usa este equipamento e data."; }
        else seen.add(key);
      }
      return { rowNumber, entryDate, fleetNumber, plate, sheetEquipmentType, registeredEquipmentType: asset?.equipmentType || "", status: status || (/^(F|FOLGA|FERIADO)/.test(String(cell(cells, "status") || "").toUpperCase()) ? "AB" : /^(P|C|PARADO|CHUVA)/.test(String(cell(cells, "status") || "").toUpperCase()) ? "D" : "T"), maintenanceOrderNumber: String(cell(cells, "order") ?? "").trim(), hourmeterStart, hourmeterEnd, kilometerStart, kilometerEnd, observation: String(cell(cells, "obs") ?? "").trim(), equipmentId: asset?.id || "", matchedEquipment: asset ? `${asset.fleetNumber} â€¢ ${asset.description}` : "", errorType, detail, ready: !errorType };
    });
  }, [dailyImportDraft, dailyImportMapping, equipmentOptions]);

  async function identifyEquipment(field: "fleetNumber" | "plate") {
    const value = form[field].trim();
    if (!value || !companyId || !navigator.onLine) return;
    const normalized = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const localMatch = equipmentOptions.find((item) => item.fleetNumber.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === normalized || (item.plate || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === normalized);
    if (localMatch) return applyLastReading(localMatch);
    for (const lookupField of [field, field === "fleetNumber" ? "plate" : "fleetNumber"] as const) {
      const response = await fetch(`/api/equipment?companyId=${encodeURIComponent(companyId)}&${lookupField}=${encodeURIComponent(value)}`);
      const data = await response.json();
      if (response.ok && data.equipment) return applyLastReading(data.equipment);
    }
    setMessage("Equipamento nÃ£o encontrado. Informe o ID ou a placa cadastrada.");
  }
  async function applyLastReading(asset: any) {
    let last: any = null;
    const selectedDate = new Date(`${form.entryDate}T12:00:00Z`);
    selectedDate.setUTCDate(selectedDate.getUTCDate() - 1);
    const previousDate = selectedDate.toISOString().slice(0, 10);
    try { const response=await fetch(`/api/daily-parts?companyId=${encodeURIComponent(companyId)}&equipmentId=${encodeURIComponent(asset.id)}&to=${encodeURIComponent(previousDate)}`), data=await response.json(); if(response.ok) last=(data.entries||[])[0]||null; } catch {}
    const lastHourmeter = last?.hourmeterEnd ?? last?.hourmeterStart ?? asset.currentHourmeter ?? "";
    const lastKilometer = last?.kilometerEnd ?? last?.kilometerStart ?? asset.currentKilometer ?? "";
    setForm((current) => {
      const normalize = (value: string) => value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
      const entered = [current.fleetNumber, current.plate].map(normalize).filter(Boolean);
      const registered = [asset.fleetNumber, asset.plate || ""].map(normalize).filter(Boolean);
      if (!entered.some((value) => registered.includes(value))) return current;
      return { ...current, fleetNumber: asset.fleetNumber, plate: asset.plate || "", hourmeterStart: current.hourmeterStart === "" && lastHourmeter !== null ? String(lastHourmeter) : current.hourmeterStart, kilometerStart: current.kilometerStart === "" && lastKilometer !== null ? String(lastKilometer) : current.kilometerStart };
    });
    await loadOperationalOrders(asset, form.entryDate);
    setMessage(`${asset.fleetNumber} â€¢ ${asset.description} selecionado. Ãšltima leitura carregada automaticamente.`);
  }
  async function loadOperationalOrders(asset: any, date: string) {
    let rows: any[] = [];
    try {
      const cached = JSON.parse(localStorage.getItem(maintenanceCacheKey(companyId)) || "[]");
      if (Array.isArray(cached)) rows = cached;
    } catch {}
    if (navigator.onLine) {
      try {
        const response = await fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`);
        const data = await response.json();
        if (response.ok) {
          rows = data.orders || [];
          localStorage.setItem(maintenanceCacheKey(companyId), JSON.stringify(rows));
        }
      } catch {}
    }
    setOperationalOrders(rows.filter((order) =>
      order.equipmentId === asset.id &&
      order.orderKind === "daily_maintenance" &&
      order.startedAt <= date &&
      (!order.closedAt || order.closedAt >= date)
    ));
  }
  async function loadEquipmentOptions(id = companyId) {
    if (!id) return;
    try {
      const cached = JSON.parse(localStorage.getItem(equipmentCacheKey(id)) || "[]");
      if (Array.isArray(cached) && cached.length) setEquipmentOptions(cached);
    } catch {}
    if (!navigator.onLine) return;
    const response = await fetch(`/api/equipment?companyId=${encodeURIComponent(id)}&dailyList=1`);
    const data = await response.json();
    if (response.ok) {
      const sorted = [...(data.equipment || [])].sort((a, b) =>
        String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true, sensitivity: "base" })
      );
      setEquipmentOptions(sorted);
      localStorage.setItem(equipmentCacheKey(id), JSON.stringify(sorted));
    }
    else { setEquipmentOptions([]); setMessage(data.error || "NÃ£o foi possÃ­vel carregar os equipamentos cadastrados."); }
  }
  function selectRegisteredEquipment(field: "fleetNumber" | "plate", value: string) {
    const normalized = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const found = equipmentOptions.find((item) => item.fleetNumber.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === normalized || (item.plate || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase() === normalized);
    setForm((current) => ({ ...current, [field]: field === "plate" ? value.toUpperCase() : value, ...(found ? { fleetNumber: found.fleetNumber, plate: found.plate || "", hourmeterStart: "", hourmeterEnd: "", kilometerStart: "", kilometerEnd: "" } : field === "plate" ? { fleetNumber: "" } : { plate: "" }) }));
    if (found) applyLastReading(found);
    else setOperationalOrders([]);
  }

  async function loadHistory(id = companyId, date = form.entryDate) {
    if (!id || !navigator.onLine) return;
    const response = await fetch(`/api/daily-parts?companyId=${encodeURIComponent(id)}&date=${encodeURIComponent(date)}`);
    const data = await response.json();
    if (response.ok) setHistory(data.entries || []);
  }
  async function loadHistoryRange(id = companyId, from = historyFrom, to = historyTo) {
    if (!id || !navigator.onLine) return;
    const response = await fetch(`/api/daily-parts?companyId=${encodeURIComponent(id)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
    const data = await response.json();
    if (response.ok) setHistory(data.entries || []);
  }
  useEffect(() => {
    const savedCompanyId = localStorage.getItem(selectedCompanyCacheKey) || "";
    try {
      const cachedCompanies = JSON.parse(localStorage.getItem(companiesCacheKey) || "[]");
      if (Array.isArray(cachedCompanies) && cachedCompanies.length) {
        const preferred = cachedCompanies.find((row: any) => row.id === savedCompanyId) || cachedCompanies[0];
        setCompanies(cachedCompanies);
        setCompanyId(preferred.id);
        loadEquipmentOptions(preferred.id);
        if (!navigator.onLine) setMessage(`Modo offline: empresa ${preferred.tradeName} e equipamentos carregados deste computador.`);
      }
    } catch {}
    fetch("/api/companies").then((r) => r.json()).then((data) => {
      const rows = data.companies || []; setCompanies(rows);
      if (rows.length) localStorage.setItem(companiesCacheKey, JSON.stringify(rows));
      const preferred = rows.find((row: any) => row.id === savedCompanyId) || rows[0];
      if (preferred) { setCompanyId(preferred.id); localStorage.setItem(selectedCompanyCacheKey, preferred.id); loadHistoryRange(preferred.id, historyFrom, historyTo); loadEquipmentOptions(preferred.id); }
    }).catch(() => {
      if (!localStorage.getItem(companiesCacheKey)) setMessage("Conecte-se uma vez para preparar as empresas e equipamentos para uso offline.");
    });
  }, []);
  async function save(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const payload = {
      ...form, companyId, source: "manual",
      hourmeterStart: form.hourmeterStart === "" ? null : roundReading(Number(form.hourmeterStart)),
      hourmeterEnd: form.hourmeterEnd === "" ? null : roundReading(Number(form.hourmeterEnd)),
      kilometerStart: form.kilometerStart === "" ? null : roundReading(Number(form.kilometerStart)),
      kilometerEnd: form.kilometerEnd === "" ? null : roundReading(Number(form.kilometerEnd)),
    };
    const response = await offlineRequest("/api/daily-parts", { method: editingDailyId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...payload, id: editingDailyId || undefined }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar a parte diÃ¡ria.");
    setMessage(data.queued ? data.message : data.updated ? "Parte diÃ¡ria atualizada com sucesso para este equipamento e dia." : "Parte diÃ¡ria registrada com sucesso.");
    if (!data.queued) await loadHistory();
    setEditingDailyId("");
    setForm((current) => ({ ...current, fleetNumber: "", plate: "", maintenanceOrderNumber: "", hourmeterStart: "", hourmeterEnd: "", kilometerStart: "", kilometerEnd: "", observation: "" }));
    setOperationalOrders([]);
  }

  function editDaily(row: any) {
    setEditingDailyId(row.id);
    setForm({
      entryDate: row.entryDate,
      fleetNumber: row.fleetNumber || "",
      plate: row.plate || "",
      status: row.status || "T",
      maintenanceOrderNumber: row.maintenanceOrderNumber || "",
      hourmeterStart: row.hourmeterStart == null ? "" : String(row.hourmeterStart),
      hourmeterEnd: row.hourmeterEnd == null ? "" : String(row.hourmeterEnd),
      kilometerStart: row.kilometerStart == null ? "" : String(row.kilometerStart),
      kilometerEnd: row.kilometerEnd == null ? "" : String(row.kilometerEnd),
      observation: row.observation || "",
    });
    const asset = equipmentOptions.find((item) => item.id === row.equipmentId);
    if (asset) loadOperationalOrders(asset, row.entryDate);
    setMode("manual");
    setMessage(`Editando a parte diÃ¡ria de ${row.fleetNumber} em ${row.entryDate.split("-").reverse().join("/")}.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelDailyEdit() {
    setEditingDailyId("");
    setOperationalOrders([]);
    setForm((current) => ({ ...current, fleetNumber: "", plate: "", maintenanceOrderNumber: "", hourmeterStart: "", hourmeterEnd: "", kilometerStart: "", kilometerEnd: "", observation: "" }));
    setMessage("EdiÃ§Ã£o cancelada.");
  }

  async function downloadDailyTemplate() {
    downloadStandardTemplate("/templates/modelo-parte-diaria.xlsx", "2.LANÃ‡AMENTO DE PARTE DIARIA.xlsx");
  }

  async function prepareDailyImport(file?: File) {
    if (!file || !companyId) return;
    setBusy(true); setMessage(""); setImportErrors([]); setImportResults([]); setDailyImportDraft(null);
    try {
      const XLSX = await import("xlsx");
      const book = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
      const sheetName = book.SheetNames.find((name) => /PARTE|DIARIA/i.test(name)) || book.SheetNames[0];
      const matrix = XLSX.utils.sheet_to_json<any[]>(book.Sheets[sheetName], { header: 1, defval: "", raw: true });
      const normalize = (value: any) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
      const aliases: Record<DailyImportField, string[]> = {
        date: ["DATA", "DATAPARTE", "DATADOLANCAMENTO"], fleet: ["ID", "FROTA", "NUMEROFROTA", "NID"], plate: ["PLACA", "PLACASERIE", "SERIE"], type: ["TIPO", "TIPOEQUIPAMENTO", "EQUIPAMENTOTIPO", "TIPOATIVO"],
        status: ["SITUACAO", "STATUS", "CONDICAO"], order: ["OS", "NUMEROOS", "ORDEMSERVICO", "NUMERODAOS", "CODIGOOS"],
        hs: ["HORIMETROINICIAL", "HORIMINIC", "HORIMINICIAL", "HOINICIAL"], he: ["HORIMETROFINAL", "HORIMFIM", "HORIMFINAL", "HOFINAL"],
        ks: ["KMINICIAL", "KMINICIAL2", "KMINIC"], ke: ["KMFINAL", "KMFINAL2", "KMFIM"], obs: ["OBSERVACAO", "OBS", "DESCRICAO"],
      };
      const headerIndex = matrix.findIndex((row) => { const cells = row.map(normalize); return aliases.date.some((key) => cells.includes(key)) && (aliases.fleet.some((key) => cells.includes(key)) || aliases.plate.some((key) => cells.includes(key))); });
      if (headerIndex < 0) throw new Error("NÃ£o localizei o cabeÃ§alho. A planilha precisa ter DATA e ID/FROTA ou PLACA.");
      const headers = matrix[headerIndex].map((value: any, index: number) => String(value ?? "").trim() || `Coluna ${index + 1}`);
      const normalizedHeaders = headers.map(normalize);
      const mapping = Object.fromEntries(dailyImportFields.map(({ key }) => [key, normalizedHeaders.findIndex((header) => aliases[key].includes(header))])) as Record<DailyImportField, number>;
      if (mapping.plate < 0 && mapping.fleet >= 0) {
        const candidate = mapping.fleet + 1;
        const samples = matrix.slice(headerIndex + 1, headerIndex + 31).map((row) => String(row[candidate] ?? "").trim()).filter((value) => /^[A-Z]{3}[- ]?\d[A-Z0-9]\d{2}$/i.test(value));
        if (samples.length >= 3) mapping.plate = candidate;
      }
      const rows = matrix.slice(headerIndex + 1).map((cells, index) => ({ rowNumber: headerIndex + index + 2, cells })).filter(({ cells }) => cells.some((value) => String(value ?? "").trim() !== ""));
      if (!rows.length) throw new Error("A planilha nÃ£o possui linhas para conferir.");
      setDailyImportMapping(mapping);
      setDailyImportDraft({ fileName: file.name, sheetName, headerRow: headerIndex + 1, headers, rows });
      setMessage(`Planilha ${file.name} lida. Confira o mapeamento e a prÃ©via antes de importar.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel ler a planilha."); }
    setBusy(false);
  }

  async function importPreparedDailyRows() {
    if (!dailyImportDraft || !dailyImportPreview.length || !companyId) return;
    setBusy(true); setMessage("Importando linhas vÃ¡lidas...");
    const results: typeof importResults = dailyImportPreview.filter((item) => !item.ready).map((item) => ({ row: item.rowNumber, outcome: "rejected" as const, entryDate: item.entryDate, fleetNumber: item.fleetNumber, plate: item.plate, status: item.status || "-", errorType: item.errorType, detail: item.detail }));
    const importedDates: string[] = [];
    for (const item of dailyImportPreview.filter((row) => row.ready)) {
      const payload = { companyId, equipmentId: item.equipmentId, fleetNumber: item.fleetNumber, plate: item.plate, entryDate: item.entryDate, status: item.status, maintenanceOrderNumber: item.maintenanceOrderNumber, hourmeterStart: item.hourmeterStart, hourmeterEnd: item.hourmeterEnd, kilometerStart: item.kilometerStart, kilometerEnd: item.kilometerEnd, observation: item.observation, source: "spreadsheet" };
      try {
        const response = await offlineRequest("/api/daily-parts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
        const data = await response.json();
        if (response.ok) {
          const queued = Boolean(data.queued);
          results.push({ row: item.rowNumber, outcome: queued ? "queued" : "imported", entryDate: item.entryDate, fleetNumber: item.fleetNumber, plate: item.plate, status: item.status, errorType: queued ? "Aguardando sincronizaÃ§Ã£o" : "-", detail: queued ? "Adicionado Ã  fila deste computador." : "Importado com sucesso." });
          if (!queued) importedDates.push(item.entryDate);
        } else {
          const detail = data.error || "LanÃ§amento rejeitado.";
          const errorType = /duplicad/i.test(detail) ? "Duplicidade" : /equipamento|nÃ£o encontrado/i.test(detail) ? "Equipamento nÃ£o encontrado" : "Falha ao importar";
          results.push({ row: item.rowNumber, outcome: "rejected", entryDate: item.entryDate, fleetNumber: item.fleetNumber, plate: item.plate, status: item.status, errorType, detail });
        }
      } catch (error) {
        results.push({ row: item.rowNumber, outcome: "rejected", entryDate: item.entryDate, fleetNumber: item.fleetNumber, plate: item.plate, status: item.status, errorType: "Falha de conexÃ£o", detail: error instanceof Error ? error.message : "NÃ£o foi possÃ­vel enviar esta linha." });
      }
    }
    results.sort((a, b) => a.row - b.row);
    setImportResults(results);
    const imported = results.filter((item) => item.outcome === "imported").length;
    const queued = results.filter((item) => item.outcome === "queued").length;
    const rejected = results.filter((item) => item.outcome === "rejected").length;
    setMessage(`${imported} importada(s), ${queued} aguardando sincronizaÃ§Ã£o e ${rejected} nÃ£o importada(s). Consulte o resultado por linha abaixo.`);
    if (importedDates.length) {
      const sorted = importedDates.sort();
      await loadHistoryRange(companyId, sorted[0], sorted[sorted.length - 1]);
    }
    setBusy(false);
  }
  async function exportDailyImportReport() {
    if (!importResults.length) return;
    const XLSX = await import("xlsx");
    const rows = importResults.map((item) => ({ Linha: item.row, Resultado: item.outcome === "imported" ? "Importado" : item.outcome === "queued" ? "Aguardando sincronizaÃ§Ã£o" : "NÃ£o importado", Data: item.entryDate, "ID/Frota": item.fleetNumber, Placa: item.plate, SituaÃ§Ã£o: item.status, "Tipo de erro": item.errorType, Detalhe: item.detail }));
    const sheet = XLSX.utils.json_to_sheet(rows);
    sheet["!cols"] = [{ wch: 9 }, { wch: 16 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 12 }, { wch: 30 }, { wch: 80 }];
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Scanner da Importacao");
    XLSX.writeFile(book, "scanner_importacao_parte_diaria.xlsx");
  }
  async function exportDailyReport() {
    try {
      setMessage("");
      const sourceRows = historyDetailDate ? historyFiltered.filter((row) => row.entryDate === historyDetailDate) : historyFiltered;
      if (!sourceRows.length) {
        setMessage("Nenhum lanÃ§amento encontrado no perÃ­odo selecionado para exportar.");
        return;
      }
      const XLSX = await import("xlsx");
      const rows = sourceRows
        .slice()
        .sort((a, b) => String(a.entryDate || "").localeCompare(String(b.entryDate || "")) || String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true }))
        .map((row) => ({
          Data: String(row.entryDate || "").split("-").reverse().join("/"),
          "NÂº Frota / ID": row.fleetNumber || "",
          Placa: row.plate || "",
          Equipamento: row.description || "",
          Canteiro: row.projectName || "",
          "Frente de serviÃ§o": row.frontName || "",
          "Centro de custo": row.costCenter || "",
          SituaÃ§Ã£o: row.status || "",
          "NÂº da O.S.": row.maintenanceOrderNumber || "",
          "HorÃ­metro inicial": row.hourmeterStart ?? "",
          "HorÃ­metro final": row.hourmeterEnd ?? "",
          "Total horÃ­metro": readingTotal(row.hourmeterStart, row.hourmeterEnd) ?? "",
          "KM inicial": row.kilometerStart ?? "",
          "KM final": row.kilometerEnd ?? "",
          "Total KM": readingTotal(row.kilometerStart, row.kilometerEnd) ?? "",
          ObservaÃ§Ã£o: row.observation || "",
        }));
      const sheet = XLSX.utils.json_to_sheet(rows);
      sheet["!cols"] = [{ wch: 13 }, { wch: 16 }, { wch: 12 }, { wch: 38 }, { wch: 28 }, { wch: 24 }, { wch: 20 }, { wch: 12 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 42 }];
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Partes DiÃ¡rias");
      const suffix = historyDetailDate || `${historyFrom}_${historyTo}`;
      const wbout = XLSX.write(book, { bookType: "xlsx", type: "array" });
      const blob = new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `relatorio_parte_diaria_${suffix}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel exportar o Excel da Parte DiÃ¡ria.");
    }
  }
  async function importFrotaManuFile(file?: File) {
    if (!file || !companyId) return;
    if (!navigator.onLine) { setMessage("A importaÃ§Ã£o do FrotaManu.com precisa de conexÃ£o com a internet."); return; }
    setBusy(true); setMessage(""); setImportErrors([]); setImportResults([]);
    try {
      const XLSX = await import("xlsx");
      const workbook = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
      const normalize = (value: any) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
      let matrix: any[][] = [];
      let headerIndex = -1;
      for (const sheetName of workbook.SheetNames) {
        const candidate = XLSX.utils.sheet_to_json<any[]>(workbook.Sheets[sheetName], { header: 1, defval: "", raw: true });
        const found = candidate.findIndex((row) => {
          const cells = row.map(normalize);
          return cells.includes("CANTEIRO") && cells.some((cell) => cell.includes("IDPLACA")) && cells.includes("ENTRADA") && cells.some((cell) => cell.includes("DESCRICAODAMANUTENCAO"));
        });
        if (found >= 0) { matrix = candidate; headerIndex = found; break; }
      }
      if (headerIndex < 0) throw new Error("NÃ£o encontrei a tabela do relatÃ³rio de manutenÃ§Ã£o operacional do FrotaManu.com.");
      const headers = matrix[headerIndex].map(normalize);
      const col = (...names: string[]) => headers.findIndex((header) => names.some((name) => header === name || header.includes(name)));
      const columns = {
        orderNumber: headers.findIndex((h) => h.includes("ORDEM") && h.includes("SERVICO")), item: col("ITEM"), worksite: col("CANTEIRO"), identity: col("IDPLACA", "IDENTIFICACAO"), type: col("TIPODEMANUTENCAO"),
        entry: col("ENTRADA"), actualExit: [col("PREVSAIDAATUAL"), col("DATADESAIDA", "SAIDAREAL")].filter((index) => index >= 0), totalHours: col("TOTALHORAS"), cause: col("CAUSADAMANUTENCAO"),
        description: col("DESCRICAODAMANUTENCAO"), status: col("STATUSANDAMENTO", "STATUS"),
      };
      const cell = (row: any[], index: number) => index >= 0 ? row[index] : "";
      const parseDate = (raw: any) => {
        if (raw instanceof Date && !Number.isNaN(raw.valueOf())) return raw.toISOString().slice(0, 10);
        if (typeof raw === "number") { const parsed = XLSX.SSF.parse_date_code(raw); return parsed ? new Date(Date.UTC(parsed.y, parsed.m - 1, parsed.d)).toISOString().slice(0, 10) : ""; }
        const value = String(raw ?? "").trim();
        if (!value || /^[-â€”â€“]+$/.test(value)) return "";
        if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
        const match = value.match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})/);
        return match ? `${match[3]}-${match[2].padStart(2, "0")}-${match[1].padStart(2, "0")}` : "";
      };
      const parseNumber = (raw: any) => { if (typeof raw === "number") return raw; const value = String(raw ?? "").trim().replace(/\./g, "").replace(",", "."); const result = Number(value); return value && Number.isFinite(result) ? result : null; };
      const rows = matrix.slice(headerIndex + 1).map((row, index) => {
        const identity = String(cell(row, columns.identity) ?? "").trim();
        const pieces = identity.split(/[\/|]/).map((value) => value.trim()).filter(Boolean);
        const state = String(cell(row, columns.status) ?? "").trim();
        const actualExitDate = columns.actualExit.map((column) => parseDate(cell(row, column))).find(Boolean) || "";
        return {
          orderNumber: (() => { const byCol = columns.orderNumber >= 0 ? String(cell(row, columns.orderNumber) || "").trim() : ""; if (byCol) return byCol; const vals = Array.isArray(row) ? row : Object.values(row || {}); const hit = vals.map((v) => String(v || "").trim()).find((v) => /^\d{4}-\d{3,6}$/.test(v)); return hit || ""; })(), itemNumber: String(cell(row, columns.item) || index + 1),
          fleetNumber: pieces[0] || "",
          plate: pieces[1] || (pieces.length === 1 && /^[A-Z]{3}[- ]?\d[A-Z0-9]\d{2}$/i.test(pieces[0]) ? pieces[0] : ""),
          worksite: String(cell(row, columns.worksite) || "").trim(),
          maintenanceType: String(cell(row, columns.type) || "ManutenÃ§Ã£o operacional").trim(),
          entryDate: parseDate(cell(row, columns.entry)), actualExitDate,
          isClosed: /ENCERR|CONCLUID|FINALIZ|FECHAD/i.test(state), maintenanceStatus: state,
          cause: String(cell(row, columns.cause) || "").trim(), description: String(cell(row, columns.description) || "").trim(),
          totalHours: parseNumber(cell(row, columns.totalHours)),
        };
      }).filter((row) => row.entryDate || row.fleetNumber || row.plate);
      if (!rows.length) throw new Error("A planilha nÃ£o tem linhas de manutenÃ§Ã£o para importar.");
      if (!window.confirm(`Importar ${rows.length} registro(s) de manutenÃ§Ã£o operacional? A importaÃ§Ã£o criarÃ¡ as O.S. operacionais; a Parte DiÃ¡ria consultarÃ¡ essas O.S. ao lanÃ§ar o equipamento e a data.`)) return;
      const response = await fetch("/api/maintenance/import-frotamanu", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, rows }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "NÃ£o foi possÃ­vel importar as manutenÃ§Ãµes.");
      const result = data.result || {};
      const errors = (result.rejected || []).map((item: any) => ({ row: item.row, error: item.reason }));
      setImportErrors(errors);
      const resumoFrotaManu = `FrotaManu: ${result.created || 0} O.S. nova(s) aberta(s), ${result.updated || 0} O.S. alterada(s)/encerrada(s), ${result.duplicates || 0} jÃ¡ atualizada(s) e ${errors.length} rejeitada(s).`; setMessage(resumoFrotaManu); window.alert(resumoFrotaManu);
      await loadEquipmentOptions(companyId);
      await loadHistoryRange(companyId);
    } catch (error) { setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel ler o relatÃ³rio do FrotaManu.com."); }
    finally { setBusy(false); }
  }
  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <button onClick={() => setMode("manual")} className={`panel flex items-center gap-4 p-5 text-left ${mode === "manual" ? "border-blue-400 ring-2 ring-blue-100" : "hover:border-blue-300"}`}><div className="iconbox blue"><Plus size={21} /></div><div><div className="font-bold">LanÃ§amento manual</div><div className="text-sm text-slate-500">Cadastrar uma parte diÃ¡ria sem planilha</div></div><ChevronRight className="ml-auto" /></button>
        <button onClick={() => { setMode("import"); setMessage(""); setImportErrors([]); setImportResults([]); setDailyImportDraft(null); }} className={`panel flex items-center gap-4 p-5 text-left ${mode === "import" ? "border-emerald-400 ring-2 ring-emerald-100" : "hover:border-blue-300"}`}><div className="iconbox green"><Upload size={21} /></div><div><div className="font-bold">Importar planilha</div><div className="text-sm text-slate-500">Enviar vÃ¡rios equipamentos de uma vez</div></div><ChevronRight className="ml-auto" /></button>
        <label className={`panel flex cursor-pointer items-center gap-4 p-5 text-left hover:border-amber-300 ${busy ? "pointer-events-none opacity-60" : ""}`}><div className="iconbox amber"><Wrench size={21} /></div><div><div className="font-bold">Importar O.S. operacional</div><div className="text-sm text-slate-500">Cria os cÃ³digos da O.S. para vincular por equipamento e data</div></div><Upload className="ml-auto" size={18}/><input disabled={busy} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => importFrotaManuFile(e.target.files?.[0])}/></label>
        <button onClick={() => { setMode("history"); setHistoryDetailDate(""); loadHistoryRange(); }} className={`panel flex items-center gap-4 p-5 text-left ${mode === "history" ? "border-red-400 ring-2 ring-red-100" : "hover:border-red-300"}`}><div className="iconbox red"><FileText size={21} /></div><div><div className="font-bold">Total por dia</div><div className="text-sm text-slate-500">Quantidade de partes diÃ¡rias lanÃ§adas</div></div><ChevronRight className="ml-auto" /></button>
      </div>
      {mode === "import" && <section className="panel p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-bold">ImportaÃ§Ã£o de Parte DiÃ¡ria</h3><p className="mt-1 text-sm text-slate-500">Aceita XLSX, XLS ou CSV. Localiza o equipamento pelo ID/Frota ou pela placa.</p></div><button type="button" onClick={downloadDailyTemplate} className="btn-secondary"><Download size={17}/>Baixar modelo padrÃ£o</button></div><label className="mt-4 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center hover:border-blue-400"><Upload className="text-blue-700"/><span className="mt-2 font-semibold">Selecionar a planilha preenchida</span><span className="text-xs text-slate-500">Colunas reconhecidas: Data, ID/Frota, Placa, SituaÃ§Ã£o, O.S., horÃ­metro e KM</span><input disabled={busy} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => { void prepareDailyImport(e.target.files?.[0]); e.target.value = ""; }}/></label><div className="mt-3 flex justify-end"><label className={`btn-secondary cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}><Upload size={17}/>Importar manutenÃ§Ã£o operacional do FrotaManu.com<input disabled={busy} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => importFrotaManuFile(e.target.files?.[0])}/></label></div>{message && <div className="mt-4 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}{importErrors.slice(0, 20).map((item) => <div key={`${item.row}-${item.error}`} className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">Linha {item.row}: {item.error}</div>)}{dailyImportDraft && <div className="mt-4 overflow-hidden rounded-xl border border-slate-200"><div className="border-b border-slate-200 bg-slate-50 p-4"><h4 className="font-bold">Mapeamento da planilha</h4><p className="mt-1 text-sm text-slate-600">Aba: {dailyImportDraft.sheetName} Â· CabeÃ§alho: linha {dailyImportDraft.headerRow} Â· Arquivo: {dailyImportDraft.fileName}. Confira a associaÃ§Ã£o entre as colunas e os campos.</p></div><div className="divide-y divide-slate-200 px-4">{dailyImportFields.map((field) => <div key={field.key} className="grid gap-2 py-2 sm:grid-cols-2 sm:items-center"><div className="text-sm font-medium">{dailyImportMapping[field.key] >= 0 ? dailyImportDraft.headers[dailyImportMapping[field.key]] : "Coluna nÃ£o selecionada"}<span className="mx-2 text-blue-700">â†’</span>{field.label}</div><select className="input" value={dailyImportMapping[field.key]} onChange={(e) => setDailyImportMapping((current) => ({ ...current, [field.key]: Number(e.target.value) }))}><option value={-1}>NÃ£o mapear</option>{dailyImportDraft.headers.map((header, index) => <option key={`${index}-${header}`} value={index}>{header}</option>)}</select></div>)}</div><div className="border-y border-blue-100 bg-blue-50 p-4"><h4 className="font-bold text-blue-950">PrÃ©via e validaÃ§Ã£o automÃ¡tica</h4><p className="mt-1 text-sm text-blue-800">O sistema compara ID/Frota e placa com os equipamentos cadastrados e identifica duplicidades, situaÃ§Ãµes e leituras invÃ¡lidas.</p><div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-5"><div className="rounded-lg bg-white p-3 text-sm font-bold">Total analisado: {dailyImportPreview.length}</div><div className="rounded-lg bg-white p-3 text-sm font-bold text-emerald-800">Prontos: {dailyImportPreview.filter((row) => row.ready).length}</div><div className="rounded-lg bg-white p-3 text-sm font-bold text-red-800">Erros / conflitos: {dailyImportPreview.filter((row) => !row.ready).length}</div><div className="rounded-lg bg-white p-3 text-sm font-bold text-amber-800">ID/placa nÃ£o encontrados: {dailyImportPreview.filter((row) => row.errorType === "Equipamento nÃ£o encontrado").length}</div><div className="rounded-lg bg-white p-3 text-sm font-bold text-amber-800">Tipos nÃ£o reconhecidos: {dailyImportPreview.filter((row) => row.errorType.includes("Tipo")).length}</div></div><div className="mt-3 max-h-80 overflow-auto rounded-lg border border-slate-200 bg-white"><table className="min-w-[900px]"><thead><tr><th>Linha</th><th>Data</th><th>ID/Frota</th><th>Placa</th><th>SituaÃ§Ã£o</th><th>ValidaÃ§Ã£o pelo cadastro</th><th>Resultado / erro</th></tr></thead><tbody>{dailyImportPreview.map((row) => <tr key={row.rowNumber}><td>{row.rowNumber}</td><td>{row.entryDate || "-"}</td><td>{row.fleetNumber || "-"}</td><td>{row.plate || "-"}</td><td>{row.status || "NÃ£o reconhecida"}</td><td>{row.matchedEquipment || "NÃ£o localizado"}<div className="text-xs text-slate-500">Tipo: {row.sheetEquipmentType || "-"} â†’ {row.registeredEquipmentType || "-"}</div></td><td className={row.ready ? "font-semibold text-emerald-700" : "font-semibold text-red-700"}>{row.ready ? "Pronto para importar" : `${row.errorType}: ${row.detail}`}</td></tr>)}</tbody></table></div><div className="mt-3 flex flex-wrap items-center justify-between gap-3"><span className="text-sm text-slate-700">Linhas com erro ficam fora da importaÃ§Ã£o; vocÃª poderÃ¡ corrigir o mapeamento antes de confirmar.</span><button type="button" disabled={busy || !dailyImportPreview.some((row) => row.ready)} className="btn-primary disabled:opacity-50" onClick={() => void importPreparedDailyRows()}><CheckCircle2 size={16}/>Importar {dailyImportPreview.filter((row) => row.ready).length} linha(s) vÃ¡lida(s)</button></div></div></div>}{importResults.length > 0 && <div className="mt-4 overflow-hidden rounded-xl border border-slate-200"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 p-4"><div><h4 className="font-bold">Scanner da importaÃ§Ã£o</h4><p className="text-sm text-slate-600">ConferÃªncia linha por linha do que entrou e do que precisa de correÃ§Ã£o.</p></div><button type="button" className="btn-secondary" onClick={exportDailyImportReport}><Download size={16}/>Baixar relatÃ³rio de conferÃªncia</button></div><div className="grid gap-2 border-b border-slate-200 p-3 sm:grid-cols-2 xl:grid-cols-4"><div className="rounded-lg bg-emerald-50 p-3 text-sm font-bold text-emerald-800">{importResults.filter((item) => item.outcome === "imported").length} importada(s)</div><div className="rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">{importResults.filter((item) => item.outcome === "queued").length} aguardando sincronizaÃ§Ã£o</div><div className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-800">{importResults.filter((item) => item.outcome === "rejected").length} nÃ£o importada(s)</div><div className="rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">{importResults.filter((item) => item.errorType === "Equipamento nÃ£o encontrado" || item.errorType === "Tipo/situaÃ§Ã£o nÃ£o reconhecido").length} sem equipamento ou tipo reconhecido</div></div><div className="max-h-[28rem] overflow-auto"><table className="min-w-[1050px]"><thead><tr><th>Linha</th><th>Resultado</th><th>Data</th><th>ID/Frota</th><th>Placa</th><th>SituaÃ§Ã£o</th><th>Tipo de erro</th><th>Detalhe</th></tr></thead><tbody>{importResults.map((item) => <tr key={`${item.row}-${item.outcome}`}><td>{item.row}</td><td><span className={`font-bold ${item.outcome === "imported" ? "text-emerald-700" : item.outcome === "queued" ? "text-amber-700" : "text-red-700"}`}>{item.outcome === "imported" ? "Importado" : item.outcome === "queued" ? "Na fila" : "NÃ£o importado"}</span></td><td>{item.entryDate || "-"}</td><td>{item.fleetNumber || "-"}</td><td>{item.plate || "-"}</td><td>{item.status || "-"}</td><td>{item.errorType}</td><td className="whitespace-normal">{item.detail}</td></tr>)}</tbody></table></div></div>}<div className="mt-4 flex justify-end"><button type="button" className="btn-secondary" onClick={() => setMode("manual")}>Voltar ao lanÃ§amento manual</button></div></section>}
      {mode !== "import" && <section className="panel overflow-hidden">
        <div className="panel-head"><div><h3>{editingDailyId ? "Editar parte diÃ¡ria" : "Novo lanÃ§amento manual"}</h3><p>{editingDailyId ? "Corrija os dados do lanÃ§amento existente" : "Localize o equipamento pelo nÃºmero da frota ou pela placa"}</p></div><button onClick={() => { setMode("history"); loadHistory(); }} className="btn-secondary"><FileText size={17} />Ver lanÃ§amentos do dia</button></div>
        <form onSubmit={save} className="space-y-5 p-5">
          <div className="grid gap-4 md:grid-cols-3">
            <label className="text-sm font-semibold">Empresa<select required className="input mt-1" value={companyId} onChange={(e) => { setCompanyId(e.target.value); localStorage.setItem(selectedCompanyCacheKey, e.target.value); loadHistory(e.target.value); loadEquipmentOptions(e.target.value); }}>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">A empresa selecionada fica disponÃ­vel neste computador mesmo sem internet.</span></label>
            <label className="text-sm font-semibold">Data<input type="date" className="input mt-1" value={form.entryDate} onChange={(e) => { const date = e.target.value; setForm({ ...form, entryDate: date }); loadHistory(companyId, date); const asset = equipmentOptions.find((item) => item.fleetNumber === form.fleetNumber || (item.plate && item.plate === form.plate)); if (asset) loadOperationalOrders(asset, date); }} /></label>
            <label className="text-sm font-semibold">SituaÃ§Ã£o<select className="input mt-1" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="T">T â€¢ Trabalhando</option><option value="D">D â€¢ Ã€ disposiÃ§Ã£o</option><option value="M">M â€¢ ManutenÃ§Ã£o</option><option value="AB">AB â€¢ Abono</option></select></label>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="text-sm font-semibold">NÂº da frota / ID<input list="daily-fleet-options" className="input mt-1" value={form.fleetNumber} onChange={(e) => selectRegisteredEquipment("fleetNumber", e.target.value)} placeholder="Digite o ID ou a placa" /><datalist id="daily-fleet-options">{equipmentOptions.map((item) => <option key={item.id} value={item.fleetNumber}>{item.plate || "Sem placa"} â€¢ {item.description}</option>)}</datalist><span className="mt-1 block text-xs font-normal text-slate-500">{equipmentOptions.length} equipamento(s) disponÃ­vel(is)</span></label>
            <label className="text-sm font-semibold">Placa<input list="daily-plate-options" className="input mt-1 uppercase" value={form.plate} onChange={(e) => selectRegisteredEquipment("plate", e.target.value)} placeholder="Digite o ID ou a placa" /><datalist id="daily-plate-options">{equipmentOptions.filter((item) => item.plate).map((item) => <option key={item.id} value={item.plate || ""}>{item.fleetNumber} â€¢ {item.description}</option>)}</datalist><span className="mt-1 block text-xs font-normal text-slate-500">Informe o ID ou a placa; o outro campo serÃ¡ preenchido automaticamente.</span></label>
            <label className="text-sm font-semibold">NÃºmero da O.S. {form.status === "M" && <span className="text-red-600">*</span>}<input required={form.status === "M"} disabled={form.status !== "M"} className="input mt-1 disabled:bg-slate-100" value={form.maintenanceOrderNumber} onChange={(e) => setForm({ ...form, maintenanceOrderNumber: e.target.value })} placeholder={form.status === "M" ? "Digite a O.S. cadastrada ou avulsa" : "Somente para manutenÃ§Ã£o"} />{form.status === "M" && <span className="mt-1 block text-xs font-normal text-slate-500">Se ainda nÃ£o existir, serÃ¡ criada como referÃªncia operacional para posterior ficha de aprovaÃ§Ã£o.</span>}</label>
          </div>
          {operationalOrders.length > 0 && <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4"><div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 shrink-0 text-amber-700"/><div><h4 className="font-black text-amber-950">Existe O.S. operacional neste perÃ­odo</h4><p className="text-sm text-amber-800">Confira os dados e confirme se esta Parte DiÃ¡ria deve ser lanÃ§ada como M â€” ManutenÃ§Ã£o.</p></div></div><div className="mt-4 grid gap-3">{operationalOrders.map((order) => <div key={order.id} className="rounded-xl border border-amber-200 bg-white p-4"><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5"><MaintenanceInfo label="NÃºmero da O.S." value={order.orderNumber}/><MaintenanceInfo label="Abertura" value={order.startedAt}/><MaintenanceInfo label="Defeito / descriÃ§Ã£o" value={order.description || "â€”"}/><MaintenanceInfo label="Tipo" value={order.maintenanceType || "â€”"}/><MaintenanceInfo label="SituaÃ§Ã£o" value={order.maintenanceStatus || (order.status === "closed" ? "ConcluÃ­da" : "Em aberto")}/></div><div className="mt-3 flex justify-end"><button type="button" className="btn-primary" onClick={() => { setForm((current) => ({ ...current, status: "M", maintenanceOrderNumber: order.orderNumber })); setMessage(`O.S. ${order.orderNumber} confirmada. SituaÃ§Ã£o alterada para M â€” ManutenÃ§Ã£o.`); }}>Confirmar M e vincular O.S. {order.orderNumber}</button></div></div>)}</div></div>}
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            <label className="text-sm font-semibold">HorÃ­metro inicial<input type="number" step="0.01" className="input mt-1" value={form.hourmeterStart} onChange={(e) => setForm({ ...form, hourmeterStart: e.target.value })} /></label>
            <label className="text-sm font-semibold">HorÃ­metro final<input type="number" step="0.01" className="input mt-1" value={form.hourmeterEnd} onChange={(e) => setForm({ ...form, hourmeterEnd: e.target.value })} /></label>
            <label className="text-sm font-semibold text-blue-800">Total horÃ­metro<input readOnly className="input mt-1 bg-blue-50 font-bold text-blue-900" value={totalHourmeter} /></label>
            <label className="text-sm font-semibold">KM inicial<input type="number" step="0.01" className="input mt-1" value={form.kilometerStart} onChange={(e) => setForm({ ...form, kilometerStart: e.target.value })} /></label>
            <label className="text-sm font-semibold">KM final<input type="number" step="0.01" className="input mt-1" value={form.kilometerEnd} onChange={(e) => setForm({ ...form, kilometerEnd: e.target.value })} /></label>
            <label className="text-sm font-semibold text-blue-800">Total KM<input readOnly className="input mt-1 bg-blue-50 font-bold text-blue-900" value={totalKilometer} /></label>
          </div>
          <label className="block text-sm font-semibold">ObservaÃ§Ã£o<textarea className="input mt-1 min-h-20" value={form.observation} onChange={(e) => setForm({ ...form, observation: e.target.value })} /></label>
          {day31 && <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">Dia 31 â€” serÃ¡ mantido no histÃ³rico, mas nÃ£o serÃ¡ contabilizado financeiramente.</div>}
          {message && <div className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}
          <div className="flex justify-end gap-2">{editingDailyId && <button type="button" onClick={cancelDailyEdit} className="btn-secondary">Cancelar ediÃ§Ã£o</button>}<button disabled={busy || !companyId || (!form.fleetNumber && !form.plate)} className="btn-primary disabled:opacity-50"><CheckCircle2 size={17} />{busy ? "Salvando..." : editingDailyId ? "Salvar alteraÃ§Ãµes" : "Salvar parte diÃ¡ria"}</button></div>
        </form>
      </section>}
      {mode === "history" && <section className="panel overflow-hidden"><div className="mb-4 grid gap-3 p-4 md:grid-cols-2"><label className="text-sm font-semibold">Equipamento<select className="input mt-1" value={historyEquipmentFilter} onChange={(e) => setHistoryEquipmentFilter(e.target.value)}><option value="">Todos os equipamentos</option>{(equipmentOptions.length > 0 ? equipmentOptions.map((eq: any) => <option key={eq.id} value={eq.id}>{eq.fleetNumber} / {eq.plate || "sem placa"} - {eq.description}</option>) : Array.from(new Map(history.map((row) => [row.equipmentId, row])).values()).map((row) => <option key={row.equipmentId} value={row.equipmentId}>{row.fleetNumber} / {row.plate || "sem placa"} - {row.description}</option>))}</select></label><label className="text-sm font-semibold">Canteiro<select className="input mt-1" value={historyWorksiteFilter} onChange={(e) => setHistoryWorksiteFilter(e.target.value)}><option value="">Todos os centros de custo</option>{historyWorksites.map((site) => <option key={site} value={site}>{site}</option>)}</select></label></div><div className="panel-head flex-wrap"><div><div className="flex flex-wrap items-center gap-2">{fromAppropriation && <button type="button" className="btn-secondary" onClick={() => { sessionStorage.removeItem("frota_came_from_appropriation"); setFromAppropriation(false); setScreen?.("ApropriaÃ§Ã£o"); }}>â† Voltar para ApropriaÃ§Ã£o</button>}<h3>{historyDetailDate ? `Detalhes de ${historyDetailDate.split("-").reverse().join("/")}` : "LanÃ§amento de Partes DiÃ¡rias"}</h3></div><p>{historyDetailDate ? `${historyFiltered.filter((row) => row.entryDate === historyDetailDate).length} lanÃ§amento(s) no dia` : `${historyFilteredDays.length} dia(s) â€¢ ${historyFiltered.length} lanÃ§amento(s) no perÃ­odo`}</p></div><div className="flex flex-wrap items-end gap-2">{!historyDetailDate && <><label className="text-xs font-semibold">De<input type="date" className="input mt-1" value={historyFrom} onChange={(e) => setHistoryFrom(e.target.value)}/></label><label className="text-xs font-semibold">AtÃ©<input type="date" className="input mt-1" value={historyTo} onChange={(e) => setHistoryTo(e.target.value)}/></label><button onClick={() => { setHistoryDetailDate(""); loadHistoryRange(); }} className="btn-secondary"><Search size={17}/>Consultar</button></>}<button onClick={exportDailyReport} className="btn-secondary"><Download size={17}/>Exportar Excel</button>{historyDetailDate && <button onClick={() => setHistoryDetailDate("")} className="btn-secondary"><ChevronLeft size={17}/>Voltar aos dias</button>}<button onClick={() => { setEditingDailyId(""); setMode("manual"); }} className="btn-primary"><Plus size={17}/>Novo lanÃ§amento</button></div></div>{!historyDetailDate ? <div className="overflow-x-auto"><table><thead><tr><th>Data</th><th>Total diÃ¡rio</th><th>Detalhes</th></tr></thead><tbody>{historyFilteredDays.map(([date, rows]) => <tr key={date}><td className="whitespace-nowrap text-lg font-semibold">{date.split("-").reverse().join("/")}</td><td className="text-lg font-bold">{rows.length}</td><td><button className="row-action" onClick={() => setHistoryDetailDate(date)}>Detalhes <ChevronRight size={15}/></button></td></tr>)}{!historyFilteredDays.length && <tr><td colSpan={3} className="py-8 text-center text-slate-500">Nenhum lanÃ§amento neste perÃ­odo.</td></tr>}</tbody></table></div> : <div className="overflow-x-auto"><table><thead><tr><th>Frota</th><th>Placa</th><th>Equipamento</th><th>Status</th><th>HorÃ­metro</th><th>KM</th><th>Total horÃ­metro</th><th>Total KM</th><th>AÃ§Ãµes</th></tr></thead><tbody>{historyFiltered.filter((row) => row.entryDate === historyDetailDate).map((row) => <tr key={row.id}><td className="font-semibold">{row.fleetNumber}</td><td>{row.plate || "â€”"}</td><td>{row.description}</td><td><Badge tone={row.status === "M" ? "amber" : row.status === "AB" ? "blue" : "green"}>{row.status}</Badge></td><td>{row.hourmeterStart ?? "â€”"} â†’ {row.hourmeterEnd ?? "â€”"}</td><td>{row.kilometerStart ?? "â€”"} â†’ {row.kilometerEnd ?? "â€”"}</td><td className="font-semibold">{formatReading(readingTotal(row.hourmeterStart, row.hourmeterEnd))}</td><td className="font-semibold">{formatReading(readingTotal(row.kilometerStart, row.kilometerEnd))}</td><td><div className="flex flex-wrap gap-2"><button type="button" onClick={() => editDaily(row)} className="row-action"><Pencil size={14}/> Editar</button><DeletionRequestButton companyId={companyId} module="daily_parts" entityType="daily_part" entityId={row.id} label={`Parte diÃ¡ria ${row.fleetNumber} â€¢ ${row.entryDate}`} snapshot={row} onSent={setMessage}/></div></td></tr>)}</tbody></table></div>}</section>}
      {mode === "history" && historyDetailDate && <div className="flex justify-end"><button onClick={() => { setForm((current) => ({ ...current, entryDate: historyDetailDate, fleetNumber: "", plate: "", maintenanceOrderNumber: "", hourmeterStart: "", hourmeterEnd: "", kilometerStart: "", kilometerEnd: "", observation: "" })); setMode("manual"); setMessage(`Novo veÃ­culo para ${historyDetailDate.split("-").reverse().join("/")}.`); }} className="btn-primary"><Plus size={17}/>Adicionar veÃ­culo neste dia</button></div>}
      <div className="grid gap-3 panel p-4 md:grid-cols-4">
        <Mini value="T" label="Trabalhando â€¢ pago" />
        <Mini value="D" label="Ã€ disposiÃ§Ã£o â€¢ pago" />
        <Mini value="M" label="ManutenÃ§Ã£o â€¢ regra por O.S." />
        <Mini value="AB" label="Abono â€¢ pago sem penalizaÃ§Ã£o" />
      </div>
    </div>
  );
}

function MobileChecklistPage() {
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState("");
  const [equipmentRows, setEquipmentRows] = useState<any[]>([]), [equipmentId, setEquipmentId] = useState("");
  const [items, setItems] = useState<any[]>(newEntryChecklist()), [status, setStatus] = useState("draft");
  const [checklistType, setChecklistType] = useState("entry"), [observation, setObservation] = useState("");
  const [history, setHistory] = useState<any[]>([]), [message, setMessage] = useState(""), [saving, setSaving] = useState(false);
  const asset = equipmentRows.find((row) => row.id === equipmentId);
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); if (rows[0]) selectCompany(rows[0].id); }); }, []);
  async function selectCompany(id: string) { setCompanyId(id); const response = await fetch(`/api/equipment?companyId=${encodeURIComponent(id)}`), data = await response.json(); setEquipmentRows(data.equipment || []); setEquipmentId(""); setHistory([]); }
  async function selectEquipment(id: string) {
    setEquipmentId(id); setMessage(""); const selected = equipmentRows.find((row) => row.id === id); if (!selected) return;
    const [modelResponse, historyResponse] = await Promise.all([fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=checklist_item`), fetch(`/api/equipment/checklists?companyId=${encodeURIComponent(companyId)}&equipmentId=${encodeURIComponent(id)}`)]);
    const modelData = await modelResponse.json(), historyData = await historyResponse.json();
    const matches = (modelData.records || []).filter((row: any) => !row.code || row.code.toLowerCase() === String(selected.equipmentType || "").toLowerCase());
    setItems((matches.length ? matches.map((row: any) => ({ label: row.name, result: "ok", observation: "", photoName: "" })) : newEntryChecklist())); setHistory(historyData.checklists || []);
  }
  function update(index: number, key: string, value: string) { setItems((rows) => rows.map((row, current) => current === index ? { ...row, [key]: value } : row)); }
  async function save() { if (!equipmentId) return setMessage("Selecione o equipamento."); setSaving(true); setMessage(""); const response = await offlineRequest("/api/equipment/checklists", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, equipmentId, checklistType, status, items, observation }) }); const data = await response.json(); setSaving(false); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar o checklist."); setMessage("Checklist salvo e vinculado ao histÃ³rico do equipamento."); await selectEquipment(equipmentId); }
  return <div className="mx-auto max-w-3xl space-y-4">
    <section className="panel p-4 sm:p-5"><div className="mb-4 flex items-center gap-3"><div className="iconbox blue"><ClipboardCheck size={21}/></div><div><h3 className="font-black">Checklist mÃ³vel</h3><p className="text-sm text-slate-500">Preenchimento rÃ¡pido pelo celular.</p></div></div>
      <div className="grid gap-3 sm:grid-cols-2"><FuelField label="Empresa"><select className="input mt-1" value={companyId} onChange={(e) => selectCompany(e.target.value)}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>
<FuelField label="Equipamento â€¢ ID/frota ou placa"><select className="input mt-1" value={equipmentId} onChange={(e) => selectEquipment(e.target.value)}><option value="">Selecione</option>{equipmentRows.map((row) => <option key={row.id} value={row.id}>{row.fleetNumber} â€¢ {row.plate || "Sem placa"} â€¢ {row.description}</option>)}</select></FuelField>
</div>
      {asset && <div className="mt-3 grid gap-2 rounded-xl bg-blue-50 p-3 text-sm sm:grid-cols-3"><span>Tipo: <strong>{asset.equipmentType || "â€”"}</strong></span><span>Motorista: <strong>{asset.operatorName || "â€”"}</strong></span><span>Obra: <strong>{asset.projectName || "â€”"}</strong></span></div>}
      <div className="mt-3 grid gap-3 sm:grid-cols-2"><FuelField label="Tipo do checklist"><select className="input mt-1" value={checklistType} onChange={(e) => setChecklistType(e.target.value)}><option value="entry">Entrada</option><option value="periodic">InspeÃ§Ã£o periÃ³dica</option><option value="incident">IncidÃªncia em uso</option><option value="exit">SaÃ­da/desmobilizaÃ§Ã£o</option></select></FuelField>
<FuelField label="Resultado final"><select className="input mt-1" value={status} onChange={(e) => setStatus(e.target.value)}><option value="draft">Rascunho</option><option value="approved">Aprovado</option><option value="approved_with_notes">Aprovado com ressalva</option><option value="rejected">Reprovado</option></select></FuelField>
</div>
    </section>
    {equipmentId && <section className="space-y-3">{items.map((item, index) => <div key={`${item.label}-${index}`} className={`panel p-4 ${item.result === "nonconforming" ? "border-red-300" : ""}`}><div className="font-bold">{index + 1}. {item.label}</div><div className="mt-3 grid gap-3 sm:grid-cols-2"><select className="input" value={item.result} onChange={(e) => update(index, "result", e.target.value)}><option value="ok">Conforme</option><option value="nonconforming">NÃ£o conforme</option><option value="na">NÃ£o se aplica</option></select><input className="input" value={item.observation} onChange={(e) => update(index, "observation", e.target.value)} placeholder={item.result === "nonconforming" ? "Descreva a irregularidade" : "ObservaÃ§Ã£o opcional"}/></div><label className="btn-secondary mt-3 w-full justify-center"><Upload size={16}/>{item.photoName || "Adicionar foto"}<input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => update(index, "photoName", e.target.files?.[0]?.name || "")}/></label></div>)}</section>}
    {equipmentId && <section className="panel p-4"><FuelField label="ObservaÃ§Ã£o geral"><textarea className="input mt-1 min-h-24" value={observation} onChange={(e) => setObservation(e.target.value)}/></FuelField>
{message && <div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}<button disabled={saving} onClick={save} className="btn-primary mt-4 w-full justify-center"><CheckCircle2 size={17}/>{saving ? "Salvando..." : "Salvar checklist"}</button>{history.length > 0 && <div className="mt-4 text-xs text-slate-500">HistÃ³rico: {history.length} checklist(s). Ãšltimo em {new Date(history[0].performedAt).toLocaleString("pt-BR")}.</div>}</section>}
  </div>;
}

function QuickServicesPage() {
  const empty = { entryDate: new Date().toISOString().slice(0,10), equipmentId: "", fleetNumber: "", plate: "", category: "Borracharia", serviceDescription: "", supplierName: "", driverName: "", quantity: 1, unitPrice: 0, kilometer: "", hourmeter: "", costCenter: "", requisitionNumber: "", paymentResponsibility: "company", invoiceNumber: "", observation: "" };
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState(""); const [equipmentRows, setEquipmentRows] = useState<any[]>([]), [entries, setEntries] = useState<any[]>([]);
  const [serviceSuppliers, setServiceSuppliers] = useState<any[]>([]), [serviceProducts, setServiceProducts] = useState<any[]>([]), [serviceProfessionals, setServiceProfessionals] = useState<any[]>([]), [serviceCosts, setServiceCosts] = useState<any[]>([]);
  const [form, setForm] = useState<any>(empty), [mode, setMode] = useState<"list"|"manual"|"import">("list"), [message, setMessage] = useState(""), [busy, setBusy] = useState(false), [editingQuickId, setEditingQuickId] = useState("");
  const [equipmentLookup, setEquipmentLookup] = useState("");
  const todayForClosing = new Date().toISOString().slice(0, 10);
  const [closingFrom, setClosingFrom] = useState(`${todayForClosing.slice(0, 8)}01`);
  const [closingTo, setClosingTo] = useState(todayForClosing);
  const [closingSupplier, setClosingSupplier] = useState("");
  const money = (cents = 0) => (Number(cents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const closingSuppliers = Array.from(new Set(entries.map((row) => String(row.supplierName || "").trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"));
  const closingRows = entries.filter((row) => row.status === "confirmed" && row.entryDate >= closingFrom && row.entryDate <= closingTo && (!closingSupplier || row.supplierName === closingSupplier));
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); if (rows[0]) selectCompany(rows[0].id); }); }, []);
  async function selectCompany(id: string) { setCompanyId(id); setClosingSupplier(""); const [assets, services, suppliersResponse, productsResponse, professionalsResponse, costsResponse] = await Promise.all([fetch(`/api/equipment?companyId=${encodeURIComponent(id)}`), fetch(`/api/quick-services?companyId=${encodeURIComponent(id)}`), fetch(`/api/suppliers?companyId=${encodeURIComponent(id)}`), fetch(`/api/products?companyId=${encodeURIComponent(id)}`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=profissional`), fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=centro_custo`)]); const a = await assets.json(), s = await services.json(), suppliersData = await suppliersResponse.json(), productsData = await productsResponse.json(), professionalsData = await professionalsResponse.json(), costsData = await costsResponse.json(); setEquipmentRows(a.equipment || []); setEntries(s.entries || []); setServiceSuppliers(suppliersData.suppliers || []); setServiceProducts(productsData.products || []); setServiceProfessionals((professionalsData.records || []).filter((r: any) => ["profissional", "motorista", "condutor", "funcionario", "funcion?rio", "operador", "colaborador"].includes(String(r.type || "").toLowerCase().trim()))); setServiceCosts(costsData.records || []); }
  function selectAsset(id: string, lookup = "") { const asset = equipmentRows.find((row) => row.id === id); setEquipmentLookup(lookup || (asset ? `${asset.fleetNumber}${asset.plate ? ` / ${asset.plate}` : ""}` : "")); setForm({ ...form, equipmentId: id, fleetNumber: asset?.fleetNumber || "", plate: asset?.plate || "", driverName: asset?.operatorName || "", costCenter: asset?.costCenter || asset?.projectName || "", kilometer: asset?.currentKilometer ?? "", hourmeter: asset?.currentHourmeter ?? "" }); }
  function lookupAsset(value: string) { setEquipmentLookup(value); const normalized = value.trim().toLocaleUpperCase("pt-BR"); const compact = normalized.replace(/[^A-Z0-9]/g, ""); const found = equipmentRows.find((row) => String(row.fleetNumber || "").trim().toLocaleUpperCase("pt-BR") === normalized || String(row.plate || "").trim().toLocaleUpperCase("pt-BR") === normalized || String(row.plate || "").replace(/[^A-Z0-9]/gi, "").toLocaleUpperCase("pt-BR") === compact); if (found) return selectAsset(found.id, value); setForm({ ...form, equipmentId: "", fleetNumber: "", plate: "", driverName: "", costCenter: "", kilometer: "", hourmeter: "" }); }
    async function save(event: React.FormEvent) { event.preventDefault(); if (!form.equipmentId) return setMessage("Digite e selecione um ID/frota ou uma placa cadastrada para o equipamento."); setBusy(true); const response = await offlineRequest("/api/quick-services", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: editingQuickId || undefined, source: "manual", ...form, companyId }) }); const data = await response.json(); setBusy(false); if (!response.ok) return setMessage(data.error || (Array.isArray(data.errors) && data.errors[0]?.error) || "NÃ£o foi possÃ­vel salvar."); const generated = data.entries?.[0]?.systemNumber; setMessage(editingQuickId ? "ServiÃ§o corrigido e concluÃ­do novamente." : `O.S. ${String(generated || 0).padStart(6, "0")} criada e enviada para a apropriaÃ§Ã£o.`); setForm(empty); setEquipmentLookup(""); setEditingQuickId(""); setMode("list"); await selectCompany(companyId); }
  function editQuick(row: any) { setEditingQuickId(row.id); setEquipmentLookup(`${row.fleetNumber}${row.plate ? ` / ${row.plate}` : ""}`); setForm({ entryDate: row.entryDate, equipmentId: row.equipmentId, fleetNumber: row.fleetNumber, plate: row.plate || "", category: row.category, serviceDescription: row.serviceDescription, supplierName: row.supplierName || "", driverName: row.driverName || "", quantity: row.quantityMilli / 1000, unitPrice: row.unitPriceCents / 100, kilometer: row.kilometer ?? "", hourmeter: row.hourmeter ?? "", costCenter: row.costCenter || "", requisitionNumber: row.requisitionNumber || "", paymentResponsibility: row.paymentResponsibility, invoiceNumber: row.invoiceNumber || "", observation: row.observation || "" }); setMode("manual"); }
    async function importFile(file?: File) { if (!file) return; setBusy(true); const XLSX = await import("xlsx"), book = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true }); const norm = (v: unknown) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, "").trim().toLowerCase(); const headerTokens = new Set(["id","frota","placa","equipamento","prefixo","idplaca","veiculo","data","servico","descricao","fornecedor","posto","valor","valorunitario","custototalr"]); let chosenSheet = book.Sheets[book.SheetNames[0]]; let chosenRange = 0; let foundHeaders: string[] = []; for (const sName of book.SheetNames) { const ws = book.Sheets[sName]; if (!ws) continue; const matrix = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1, defval: "" }); for (let r = 0; r < Math.min(20, matrix.length); r++) { const rowCells = Array.isArray(matrix[r]) ? matrix[r].map(norm) : []; const hits = rowCells.filter((c) => headerTokens.has(c)).length; if (hits >= 2) { chosenSheet = ws; chosenRange = r; break; } } if (chosenRange > 0 || chosenSheet === ws) { if (!foundHeaders.length && matrix[chosenRange]) foundHeaders = (matrix[chosenRange] as unknown[]).map((x) => String(x ?? "").trim()).filter(Boolean); if (chosenRange > 0) break; } }








const safeStr = (v: any) => (v === null || v === undefined ? '' : String(v));
const parseNum = (v: unknown) => typeof v === "number" ? v : Number(String(v ?? "0").replace(/[R$\s.]/g, "").replace(",", "."));
const parseIsoDate = (v: unknown) => {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10);
  const s = String(v ?? "").trim();
  const br = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : "";
};
let minD = "", maxD = "";
      const rows = XLSX.utils.sheet_to_json<any>(chosenSheet, { range: chosenRange, defval: "" }).map((row: any) => {
  const getVal = (...keys: string[]) => {
    for (const k of keys) for (const rk of Object.keys(row)) if (norm(rk) === norm(k) && String(row[rk] ?? "").trim() !== "") return row[rk];
    return "";
  };
  const entryDate = parseIsoDate(getVal("DATA", "Data"));
  const fleetNumber = String(getVal("ID", "Id", "FROTA", "Frota", "EQUIPAMENTO", "Equipamento", "PREFIXO", "Prefixo", "ID/PLACA", "ID / Placa", "VEICULO", "VeÃ­culo") || "").trim();
  const plate = String(getVal("PLACA", "Placa", "PLACA VEICULO", "Placa VeÃ­culo") || "").trim();
  const totalVal = parseNum(getVal("Custo total R$", "Custo total", "TOTAL", "Valor"));
  const qtyVal = typeof getVal === "function" ? (Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1)) : 1; const unitVal = typeof getVal === "function" ? parseNum(getVal("VALOR_UNITARIO", "Valor UnitÃ¡rio", "Valor Unitario", "VALOR", "Valor", "PreÃ§o por litro")) : 0;
  const code = String(getVal("CÃ³digo", "Codigo") || "").trim();
  const rawDesc = String(getVal("SERVICO", "DESCRICAO", "Produto") || "").trim();
  const rawCat = String(getVal("CATEGORIA", "Categoria") || "").trim();
  if (entryDate) { if (!minD || entryDate < minD) minD = entryDate; if (!maxD || entryDate > maxD) maxD = entryDate; }
  return {
    entryDate, fleetNumber, plate,
    category: rawCat || (code || getVal("Posto") ? "Lava-jato" : "Borracharia"),
    serviceDescription: rawDesc || (code ? `LAVAGEM (CÃ“D. ${code})` : "SERVIÃ‡O RÃPIDO"),
    supplierName: String(getVal("FORNECEDOR", "Posto") || "").trim(),
    driverName: String(getVal("MOTORISTA", "Motorista/Operador") || "").trim(),
    quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1),
    unitPrice: unitVal > 0 ? unitVal : (totalVal > 0 ? totalVal / qtyVal : 0),
    kilometer: String(getVal("KM", "Km Atual") || ""),
    hourmeter: String(getVal("HORIMETRO", "Horimetro Atual2") || ""),
    costCenter: String(getVal("CENTRO_CUSTO", "Centro de Custo") || ""),
    requisitionNumber: String(getVal("REQUISICAO") || ""),
    paymentResponsibility: String(getVal("PAGAMENTO") || "").toLowerCase().includes("locador") ? "lessor" : "company",
    invoiceNumber: String(getVal("NF") || ""),
    observation: String(getVal("OBSERVACAO") || (code ? `CÃ³digo: ${code}` : ""))
  };
}).filter((e: any) => (e.fleetNumber || e.plate));
if (minD) setClosingFrom(minD);
      if (!rows.length) { setBusy(false); setMessage(`Nenhuma linha com ID, Frota ou Placa encontrada. Abas lidas: ${book.SheetNames.join(", ")}. Colunas detectadas: ${foundHeaders.slice(0, 8).join(", ") || "nenhuma"}.`); return; } if (minD) setClosingFrom(minD); if (maxD) setClosingTo(maxD); const response = await offlineRequest("/api/quick-services", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, source: "spreadsheet", fileName: file.name, entries: rows }) }); const data = await response.json(); setBusy(false); if (!response.ok) { setMessage(data.error || "NÃ£o foi possÃ­vel importar a planilha."); return; } const firstErr = Array.isArray(data.errors) && data.errors.length > 0 ? " Motivo: " + data.errors[0].error : ""; setMessage(`${data.inserted || 0} registro(s) importado(s). ${data.errors?.length || 0} divergÃªncia(s).${firstErr}`); await selectCompany(companyId); setMode("list"); }
  function downloadModel() { const headers = [["DATA","ID","PLACA","CATEGORIA","SERVICO","FORNECEDOR","MOTORISTA","QUANTIDADE","VALOR_UNITARIO","KM","HORIMETRO","CENTRO_CUSTO","REQUISICAO","PAGAMENTO","NF","OBSERVACAO"]]; import("xlsx").then((XLSX) => { const book = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(headers), "SERVICOS_RAPIDOS"); XLSX.writeFile(book, "MODELO_SERVICOS_RAPIDOS.xlsx"); }); }
  function printQuickServiceClosing() {
    if (!closingRows.length) { setMessage("NÃ£o hÃ¡ serviÃ§os confirmados para este fornecedor e perÃ­odo."); return; }
    const esc = (value: unknown) => String(value ?? "-").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
    const total = closingRows.reduce((sum, row) => sum + Number(row.totalCents || 0), 0);
    const rows = closingRows.map((row) => `<tr><td>${esc(row.fleetNumber)}</td><td>${esc(row.plate || "")}</td><td>${esc(row.serialNumber || "")}</td><td>${esc(row.driverName || "")}</td><td>${esc(row.ownerName || "")}</td><td>${esc(row.equipmentType || row.equipmentDescription || "")}</td><td>${esc(row.entryDate.split("-").reverse().join("/"))}</td><td>${esc(String(row.systemNumber || "").padStart(4, "0"))}</td><td>${esc(row.requisitionNumber || row.invoiceNumber || "")}</td><td class="num">${esc(row.kilometer ?? "")}</td><td>${esc(companies.find((item) => item.id === companyId)?.tradeName || "SEPCO1")}</td><td class="num">${esc((Number(row.quantityMilli || 0) / 1000).toLocaleString("pt-BR"))}</td><td>${esc(row.serviceDescription || row.category)}</td><td>${esc(row.category || "")}</td><td class="num">${esc(money(row.unitPriceCents))}</td><td class="num">${esc(money(row.totalCents))}</td><td>${esc(row.costCenter || "")}</td></tr>`).join("");
    const company = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1";
    const from = closingFrom.split("-").reverse().join("/");
    const to = closingTo.split("-").reverse().join("/");
    const popup = window.open("", "_blank");
    if (!popup) { setMessage("Permita pop-ups no navegador para imprimir o fechamento."); return; }
    popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Fornecimentos gerais</title><style>@page{size:A4 landscape;margin:8mm}*{box-sizing:border-box}body{font:8px Arial,sans-serif;color:#111;margin:0}header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px}header img{width:105px;max-height:34px;object-fit:contain}.number{text-align:right}h1{text-align:center;font-size:13px;margin:4px 0 7px;text-transform:uppercase}.project{text-align:center;font-weight:bold;margin:0 0 6px}.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 10px;border:1px solid #222;padding:5px;margin-bottom:7px}.meta b{margin-right:4px}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #333;padding:3px 2px;vertical-align:middle;overflow-wrap:anywhere}thead th{text-align:center;font-size:7px}thead tr:first-child th{font-weight:bold}.num{text-align:right;white-space:nowrap}.total{text-align:right;font-weight:bold;margin-top:6px}.approval{margin-top:15px}.approval-title{text-align:center;font-weight:bold;margin-bottom:20px}.signatures{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:center}.signatures div{border-top:1px solid #222;padding-top:3px}.cn{display:block;font-size:7px}</style></head><body><header><img src="/assets/sepco1-logo-template.png" alt="SEPCO1"><div class="number"><b>RELATÃ“RIO NÂº</b> ${esc(closingRows[0]?.systemNumber || "")} &nbsp;&nbsp; <b>DATA:</b> ${esc(new Date().toLocaleDateString("pt-BR"))}</div></header><h1>RELATÃ“RIO DE FORNECIMENTO DE SERVIÃ‡OS GERAIS</h1><div class="project">TRECHO 3 - LT 800 kV GRAÃ‡A ARANHA SILVÃ‚NIA</div><div class="meta"><span><b>FORNECEDOR:</b> ${esc(closingSupplier || "Todos")}</span><span><b>CENTRO DE CUSTO:</b> ${esc([...new Set(closingRows.map((row) => row.costCenter).filter(Boolean))].join(", ") || "Todos")}</span><span><b>MEDIÃ‡ÃƒO GERAL:</b> ${esc(from)} a ${esc(to)}</span><span><b>VALOR DA NOTA:</b> ${esc(money(total))}</span><span><b>EMPRESA:</b> ${esc(company)}</span><span><b>LANÃ‡AMENTOS:</b> ${(Array.isArray(closingRows) ? closingRows.length : 0)}</span></div><table><thead><tr><th colspan="11">VEÃCULO / USUÃRIO</th><th colspan="6">OUTROS</th></tr><tr><th>GS TAG</th><th>Placa</th><th>SÃ©rie</th><th>Motorista</th><th>ProprietÃ¡rio</th><th>Tipo equipamento</th><th>Data</th><th>O.S.</th><th>RequisiÃ§Ã£o</th><th>Total KM</th><th>Empresa</th><th>Quant.</th><th>DescriÃ§Ã£o</th><th>Lubrif.</th><th>PreÃ§o Unit.</th><th>Valor</th><th>C. Custo</th></tr></thead><tbody>${rows}</tbody></table><div class="total">VALOR TOTAL: ${esc(money(total))}</div><div class="approval"><div class="approval-title">CONFERIDO E APROVADO POR:</div><div class="signatures"><div>Gerente<span class="cn">ç»ç†</span></div><div>Subgerente<span class="cn">å‰¯ç»ç†</span></div><div>Verificador<span class="cn">æ ¸éªŒäºº</span></div><div>Requerente<span class="cn">ç”³è¯·äºº</span></div></div></div><script>window.onload=()=>window.print()<\/script></body></html>`);
    popup.document.close();
  }
  async function exportQuickServiceClosing() {
    if (!closingRows.length) { setMessage("NÃ£o hÃ¡ serviÃ§os confirmados para este fornecedor e perÃ­odo."); return; }
    const ExcelJS = await import("exceljs"), workbook = new ExcelJS.Workbook(); workbook.creator = "Frota One | SEPCO1";
    const sheet = workbook.addWorksheet("Fornecimentos gerais", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4 } } });
    const columns = ["Data", "O.S.", "GS TAG", "Placa", "VeÃ­culo / equipamento", "Motorista", "ProprietÃ¡rio", "Tipo", "DescriÃ§Ã£o", "RequisiÃ§Ã£o / NF", "Total KM", "Quantidade", "ObservaÃ§Ã£o", "Valor unitÃ¡rio", "Total", "Centro de custo"];
    sheet.mergeCells(1, 4, 1, columns.length); sheet.getCell(1, 4).value = "RELATÃ“RIO DE FORNECIMENTOS GERAIS";
    sheet.mergeCells(2, 4, 2, columns.length); sheet.getCell(2, 4).value = `${companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1"} | Fornecedor: ${closingSupplier || "Todos"} | PerÃ­odo: ${closingFrom.split("-").reverse().join("/")} a ${closingTo.split("-").reverse().join("/")}`;
    sheet.getRow(1).height = 24; sheet.getRow(2).height = 20; sheet.getRow(1).font = { bold: true, size: 15, color: { argb: "FF173D70" } }; sheet.getRow(2).font = { size: 10, color: { argb: "FF475569" } };
    try { const logoResponse = await fetch("/assets/sepco1-logo-template.png"); if (logoResponse.ok) { const bytes = new Uint8Array(await logoResponse.arrayBuffer()); let binary = ""; for (const byte of bytes) binary += String.fromCharCode(byte); const logoId = workbook.addImage({ base64: `data:image/png;base64,${btoa(binary)}`, extension: "png" }); sheet.addImage(logoId, { tl: { col: 0, row: 0 }, br: { col: 3, row: 2 } }); } } catch { /* CabeÃ§alho textual permanece disponÃ­vel. */ }
    sheet.addRow([]); const header = sheet.addRow(columns); header.font = { bold: true, color: { argb: "FFFFFFFF" } }; header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF173D70" } }; header.alignment = { wrapText: true, vertical: "middle", horizontal: "center" };
    closingRows.forEach((row) => sheet.addRow([row.entryDate.split("-").reverse().join("/"), String(row.systemNumber || "").padStart(6, "0"), row.fleetNumber, row.plate || "", row.equipmentDescription || "", row.driverName || "", row.ownerName || "", row.category, row.serviceDescription, row.requisitionNumber || row.invoiceNumber || "", row.kilometer ?? "", Number(row.quantityMilli || 0) / 1000, row.observation || "", Number(row.unitPriceCents || 0) / 100, Number(row.totalCents || 0) / 100, row.costCenter || ""]));
    const total = closingRows.reduce((sum, row) => sum + Number(row.totalCents || 0), 0), footer = sheet.addRow(["", "", "", "", "", "", "", "", "", "", "", "", "", "VALOR DO FECHAMENTO", total / 100]); footer.font = { bold: true };
    sheet.columns = columns.map((name) => ({ width: Math.max(13, Math.min(34, name.length + 4)) })); sheet.getColumn(14).numFmt = '"R$" #,##0.00'; sheet.getColumn(15).numFmt = '"R$" #,##0.00'; sheet.views = [{ state: "frozen", ySplit: 4 }]; sheet.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4 + closingRows.length, column: columns.length } }; sheet.pageSetup.printArea = `A1:P${footer.number}`;
    const bytes = await workbook.xlsx.writeBuffer(), url = URL.createObjectURL(new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), anchor = document.createElement("a"); anchor.href = url; anchor.download = `Fornecimentos_Gerais_${closingFrom}_${closingTo}.xlsx`; anchor.click(); URL.revokeObjectURL(url);
  }
  return <div className="space-y-4"><section className="panel p-4"><div className="flex flex-wrap items-end justify-between gap-3"><FuelField label="Empresa"><select className="input mt-1 min-w-64" value={companyId} onChange={(e) => selectCompany(e.target.value)}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>
<div className="flex flex-wrap gap-2"><button className="btn-secondary" onClick={downloadModel}><Download size={17}/>Baixar modelo</button><button className="btn-secondary" onClick={() => setMode("import")}><Upload size={17}/>Importar planilha</button><button className="btn-primary" onClick={() => { setEditingQuickId(""); setEquipmentLookup(""); setForm(empty); setMode("manual"); }}><Plus size={17}/>Novo serviÃ§o</button></div></div>{message && <div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}</section>
    {mode === "list" && <section className="panel flex flex-wrap items-end gap-3 p-4"><div className="mr-auto"><h3 className="font-bold">Fechamento de fornecimentos gerais</h3><p className="text-sm text-slate-500">Use o modelo de fornecedor para borracharia, lava-jato e outros serviÃ§os rÃ¡pidos.</p></div><FuelField label="Fornecedor"><select className="input mt-1 min-w-52" value={closingSupplier} onChange={(e) => setClosingSupplier(e.target.value)}><option value="">Todos os fornecedores</option>{(Array.isArray(closingSuppliers) ? closingSuppliers : []).map((name) => <option key={name}>{name}</option>)}</select></FuelField><FuelField label="De"><input type="date" className="input mt-1" value={closingFrom} onChange={(e) => setClosingFrom(e.target.value)}/></FuelField><FuelField label="AtÃ©"><input type="date" className="input mt-1" value={closingTo} onChange={(e) => setClosingTo(e.target.value)}/></FuelField><button type="button" className="btn-secondary" onClick={printQuickServiceClosing}><Printer size={16}/>PDF / imprimir</button><button type="button" className="btn-primary" onClick={exportQuickServiceClosing}><FileSpreadsheet size={16}/>Excel</button><div className="w-full text-right text-sm font-bold">{(Array.isArray(closingRows) ? closingRows.length : 0)} lanÃ§amento(s) | Total: {money((Array.isArray(closingRows) ? closingRows : []).reduce((sum, row) => sum + Number(row.totalCents || 0), 0))}</div></section>}
    <datalist id="quick-service-products">{(Array.isArray(serviceProducts) ? serviceProducts : []).map((row) => <option key={row.id} value={row.name}>{row.category || "ServiÃ§o cadastrado"}</option>)}</datalist><datalist id="quick-service-suppliers">{(Array.isArray(serviceSuppliers) ? serviceSuppliers : []).map((row) => <option key={row.id} value={row.name}>{row.taxId || "Fornecedor cadastrado"}</option>)}</datalist><datalist id="quick-service-professionals">{(Array.isArray(serviceProfessionals) ? serviceProfessionals : []).map((row) => <option key={row.id} value={row.name}>{row.code || "Profissional cadastrado"}</option>)}</datalist><datalist id="quick-service-costs">{(Array.isArray(serviceCosts) ? serviceCosts : []).map((row) => <option key={row.id} value={row.name}>{row.code || "Centro de custo"}</option>)}</datalist>
    {mode === "import" && <section className="panel p-5"><label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center"><Upload className="text-blue-700"/><span className="mt-2 font-semibold">Escolher planilha de serviÃ§os rÃ¡pidos</span><span className="text-xs text-slate-500">IdentificaÃ§Ã£o por ID/frota ou placa</span><input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => importFile(e.target.files?.[0])}/></label></section>}
    {mode === "manual" && <form onSubmit={save} className="panel p-5"><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"><FuelField label="NÃºmero da O.S."><input className="input mt-1 bg-slate-50 font-bold" value={editingQuickId ? String(entries.find((row) => row.id === editingQuickId)?.systemNumber || "").padStart(6, "0") : "AutomÃ¡tico ao salvar"} readOnly/></FuelField><FuelField label="Data"><input type="date" className="input mt-1" value={form.entryDate} onChange={(e) => setForm({...form,entryDate:e.target.value})}/></FuelField>
<FuelField label="Equipamento â€¢ ID ou placa"><input required list="quick-service-equipment" className="input mt-1" value={equipmentLookup} onChange={(e) => lookupAsset(e.target.value)} placeholder="Digite o ID/frota ou a placa"/><datalist id="quick-service-equipment">{(Array.isArray(equipmentRows) ? equipmentRows : []).flatMap((row) => [<option key={`${row.id}-fleet`} value={row.fleetNumber}>{row.plate || "Sem placa"} â€¢ {row.description}</option>, ...(row.plate ? [<option key={`${row.id}-plate`} value={row.plate}>{row.fleetNumber} â€¢ {row.description}</option>] : [])])}</datalist><span className="mt-1 block text-xs font-normal text-slate-500">Digite ou selecione o ID/frota ou a placa cadastrada.</span></FuelField>
<FuelField label="Tipo de serviÃ§o"><select required className="input mt-1" value={form.category} onChange={(e) => setForm({...form,category:e.target.value})}><option value="">Selecione uma categoria de serviÃ§o</option><option>Borracharia</option><option>Lava-jato</option><option>LubrificaÃ§Ã£o</option><option>Outro serviÃ§o recorrente</option></select></FuelField>
<FuelField label="DescriÃ§Ã£o do serviÃ§o"><input required className="input mt-1" value={form.serviceDescription} onChange={(e) => setForm({...form,serviceDescription:e.target.value})} placeholder="Descreva o serviÃ§o executado"/></FuelField>
<FuelField label="Fornecedor"><input list="quick-service-suppliers" className="input mt-1" value={form.supplierName} onChange={(e) => setForm({...form,supplierName:e.target.value})} placeholder="Selecione um fornecedor"/></FuelField>
<FuelField label="Motorista"><input list="quick-service-professionals" className="input mt-1" value={form.driverName} onChange={(e) => setForm({...form,driverName:e.target.value})} placeholder="Selecione um condutor"/></FuelField>
<FuelField label="Quantidade"><input type="number" min="0.001" step="0.001" className="input mt-1" value={form.quantity} onChange={(e) => setForm({...form,quantity:Number(e.target.value)})}/></FuelField>
<FuelField label="Valor unitÃ¡rio"><input type="number" min="0" step="0.01" className="input mt-1" value={form.unitPrice} onChange={(e) => setForm({...form,unitPrice:Number(e.target.value)})}/></FuelField>
          <FuelField label="Valor total"><input type="text" readOnly className="input mt-1 bg-slate-100 font-bold text-slate-900" value={((Number(form.quantity || 0) * Number(form.unitPrice || 0))).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}/></FuelField>
<FuelField label="KM"><input type="number" className="input mt-1" value={form.kilometer} onChange={(e) => setForm({...form,kilometer:e.target.value})}/></FuelField>
<FuelField label="HorÃ­metro"><input type="number" className="input mt-1" value={form.hourmeter} onChange={(e) => setForm({...form,hourmeter:e.target.value})}/></FuelField>
<FuelField label="Centro de custo"><input list="quick-service-costs" className="input mt-1" value={form.costCenter} onChange={(e) => setForm({...form,costCenter:e.target.value})} placeholder="Selecione um cadastro"/></FuelField>
<FuelField label="RequisiÃ§Ã£o / O.S."><input className="input mt-1" value={form.requisitionNumber} onChange={(e) => setForm({...form,requisitionNumber:e.target.value})}/></FuelField>
<FuelField label="Pagamento"><select className="input mt-1" value={form.paymentResponsibility} onChange={(e) => setForm({...form,paymentResponsibility:e.target.value})}><option value="company">Empresa â€¢ custo da obra</option><option value="lessor">Locador â€¢ reembolso</option></select></FuelField>
<FuelField label="Nota fiscal"><input className="input mt-1" value={form.invoiceNumber} onChange={(e) => setForm({...form,invoiceNumber:e.target.value})}/></FuelField>
</div><div className="mt-4 flex justify-end gap-2"><button type="button" className="btn-secondary" onClick={() => setMode("list")}>Cancelar</button><button disabled={busy} className="btn-primary">{busy ? "Salvando..." : "Confirmar serviÃ§o"}</button></div></form>}
    {mode === "list" && <section className="panel overflow-hidden"><div className="overflow-x-auto"><table className="min-w-[1350px]"><thead><tr><th>O.S.</th><th>Data</th><th>ID / placa</th><th>Categoria</th><th>ServiÃ§o</th><th>Fornecedor</th><th>Motorista</th><th>Centro de custo</th><th>Pagamento</th><th className="text-right">Total</th><th>Status</th><th>AÃ§Ãµes</th></tr></thead><tbody>{(Array.isArray(entries) ? entries : []).map((row) => <tr key={row.id}><td className="font-bold text-blue-800">{String(row.systemNumber || 0).padStart(6, "0")}</td><td>{row.entryDate ? String(row.entryDate).slice(0, 10).split("-").reverse().join("/") : "-"}</td><td className="font-semibold">{row.fleetNumber} â€¢ {row.plate || "â€”"}</td><td>{row.category}</td><td>{row.serviceDescription}</td><td>{row.supplierName || "â€”"}</td><td>{row.driverName || "â€”"}</td><td>{row.costCenter || "â€”"}</td><td><Badge tone={row.paymentResponsibility === "lessor" ? "amber" : "blue"}>{row.paymentResponsibility === "lessor" ? "Reembolso" : "Custo da obra"}</Badge></td><td className="text-right font-semibold">{money(Number(row.totalCents || 0))}</td><td><Badge tone={row.status === "draft" ? "amber" : "green"}>{row.status === "draft" ? "Reaberto" : "ConcluÃ­do"}</Badge></td><td><div className="flex flex-wrap gap-2">{row.status === "draft" ? <button onClick={() => editQuick(row)} className="row-action"><Pencil size={14}/>Alterar</button> : <ReopenRequestButton companyId={companyId} module="quick_services" entityType="quick_service" entityId={row.id} label={`O.S. ${String(row.systemNumber || 0).padStart(6, "0")} â€¢ ${row.category}`} snapshot={row} onSent={setMessage}/>}<DeletionRequestButton companyId={companyId} module="maintenance" entityType="quick_service" entityId={row.id} label={`O.S. ${String(row.systemNumber || 0).padStart(6, "0")} â€¢ ${row.category}`} snapshot={row} onSent={(text) => { setMessage(text); selectCompany(companyId); }}/></div></td></tr>)}{(!Array.isArray(entries) || !entries.length) && <tr><td colSpan={12} className="py-10 text-center text-slate-500">Nenhum serviÃ§o rÃ¡pido lanÃ§ado.</td></tr>}</tbody></table></div></section>}
  </div>;
}

function WorksPage() {
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState(""), [records, setRecords] = useState<any[]>([]); const [open, setOpen] = useState(false), [message, setMessage] = useState("");
  const [form, setForm] = useState({ code: "", name: "", client: "", contract: "", city: "", state: "PI", startsAt: "", endsAt: "", responsible: "", status: "Ativa", fronts: "", costCenters: "" });
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows=data.companies||[]; setCompanies(rows); if(rows[0]) selectCompany(rows[0].id); }); }, []);
  async function selectCompany(id:string){setCompanyId(id); const response=await fetch(`/api/master-data?companyId=${encodeURIComponent(id)}&type=obra`),data=await response.json(); setRecords(data.records||[]);}
  async function save(e:React.FormEvent){e.preventDefault(); const description=JSON.stringify(form); const response=await offlineRequest("/api/master-data",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({companyId,type:"obra",code:form.code,name:form.name,description})}); const data=await response.json(); if(!response.ok)return setMessage(data.error||"NÃ£o foi possÃ­vel cadastrar a obra."); setMessage("Obra cadastrada com frentes e centros de custo informados."); setOpen(false); setForm({ code:"",name:"",client:"",contract:"",city:"",state:"PI",startsAt:"",endsAt:"",responsible:"",status:"Ativa",fronts:"",costCenters:""}); await selectCompany(companyId);}
  return <div className="space-y-4"><section className="panel p-4"><div className="flex flex-wrap items-end justify-between gap-3"><FuelField label="Empresa"><select className="input mt-1 min-w-64" value={companyId} onChange={(e)=>selectCompany(e.target.value)}>{companies.map((row)=><option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>
<button className="btn-primary" onClick={()=>setOpen(!open)}><Plus size={17}/>{open?"Fechar cadastro":"Nova obra"}</button></div>{message&&<div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</div>}</section>{open&&<form onSubmit={save} className="panel p-5"><h3 className="font-black">Cadastro da obra / projeto</h3><div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4"><FuelField label="CÃ³digo"><input required className="input mt-1" value={form.code} onChange={(e)=>setForm({...form,code:e.target.value})}/></FuelField>
<FuelField label="Nome da obra"><input required className="input mt-1" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/></FuelField>
<FuelField label="Cliente"><input className="input mt-1" value={form.client} onChange={(e)=>setForm({...form,client:e.target.value})}/></FuelField>
<FuelField label="Contrato da obra"><input className="input mt-1" value={form.contract} onChange={(e)=>setForm({...form,contract:e.target.value})}/></FuelField>
<FuelField label="Cidade"><input className="input mt-1" value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})}/></FuelField>
<FuelField label="UF"><select className="input mt-1" value={form.state} onChange={(e)=>setForm({...form,state:e.target.value})}>{["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"].map((uf)=><option key={uf}>{uf}</option>)}</select></FuelField>
<FuelField label="InÃ­cio"><input type="date" className="input mt-1" value={form.startsAt} onChange={(e)=>setForm({...form,startsAt:e.target.value})}/></FuelField>
<FuelField label="Final"><input type="date" className="input mt-1" value={form.endsAt} onChange={(e)=>setForm({...form,endsAt:e.target.value})}/></FuelField>
<FuelField label="ResponsÃ¡vel"><input className="input mt-1" value={form.responsible} onChange={(e)=>setForm({...form,responsible:e.target.value})}/></FuelField>
<FuelField label="SituaÃ§Ã£o"><select className="input mt-1" value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}><option>MobilizaÃ§Ã£o</option><option>Ativa</option><option>Suspensa</option><option>ConcluÃ­da</option></select></FuelField>
<FuelField label="Frentes de serviÃ§o"><input className="input mt-1" value={form.fronts} onChange={(e)=>setForm({...form,fronts:e.target.value})} placeholder="Separe por vÃ­rgula"/></FuelField>
<FuelField label="Centros de custo"><input className="input mt-1" value={form.costCenters} onChange={(e)=>setForm({...form,costCenters:e.target.value})} placeholder="Separe por vÃ­rgula"/></FuelField>
</div><div className="mt-4 flex justify-end"><button className="btn-primary">Cadastrar obra</button></div></form>}<section className="panel overflow-hidden"><div className="overflow-x-auto"><table><thead><tr><th>CÃ³digo</th><th>Obra / projeto</th><th>Cliente</th><th>LocalizaÃ§Ã£o</th><th>VigÃªncia</th><th>SituaÃ§Ã£o</th></tr></thead><tbody>{records.map((row)=>{let d:any={};try{d=JSON.parse(row.description||"{}")}catch{}return <tr key={row.id}><td className="font-semibold">{row.code||"â€”"}</td><td>{row.name}</td><td>{d.client||"â€”"}</td><td>{[d.city,d.state].filter(Boolean).join("/")||"â€”"}</td><td>{d.startsAt||"â€”"} a {d.endsAt||"â€”"}</td><td><Badge tone={d.status==="Ativa"?"green":"amber"}>{d.status||"Ativa"}</Badge></td></tr>})}{!records.length&&<tr><td colSpan={6} className="py-10 text-center text-slate-500">Nenhuma obra cadastrada nesta empresa.</td></tr>}</tbody></table></div></section></div>;
}

function Appropriation({ setModal, setScreen }: { setModal: (s: string) => void; setScreen?: (s: string) => void }) {
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState("");
  const [equipmentRows, setEquipmentRows] = useState<any[]>([]), [equipmentId, setEquipmentId] = useState("");
  const [referenceMonth, setReferenceMonth] = useState(new Date().toISOString().slice(0, 7));
  const [movementType, setMovementType] = useState<"normal" | "mobilization" | "demobilization">("normal");
  const competencePeriod = (month: string) => { const [year, number] = month.split("-").map(Number), previous = new Date(Date.UTC(year, number - 2, 21)); return { start: previous.toISOString().slice(0, 10), end: `${month}-20` }; };
  const initialPeriod = competencePeriod(referenceMonth);
  const [periodStart, setPeriodStart] = useState(initialPeriod.start), [periodEnd, setPeriodEnd] = useState(initialPeriod.end);
  const [data, setData] = useState<any | null>(null), [message, setMessage] = useState(""), [generalObservation, setGeneralObservation] = useState(""), [showManualAdjustment, setShowManualAdjustment] = useState(false);
  const [maintenanceGraceDays, setMaintenanceGraceDays] = useState(1), [savingMaintenanceRule, setSavingMaintenanceRule] = useState(false);
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((json) => { const rows = json.companies || []; setCompanies(rows); if (rows[0]) { setCompanyId(rows[0].id); loadEquipment(rows[0].id); loadMaintenanceRule(rows[0].id); } }); }, []);
  async function loadEquipment(id: string) {
    const response = await fetch(`/api/equipment?companyId=${encodeURIComponent(id)}`), json = await response.json();
    const rows = [...(json.equipment || [])].sort((a, b) =>
      String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true, sensitivity: "base" })
    );
    setEquipmentRows(rows); setEquipmentId(rows[0]?.id || ""); setData(null);
  }
  async function loadMaintenanceRule(id: string) { const response = await fetch(`/api/maintenance-rule?companyId=${encodeURIComponent(id)}`), json = await response.json(); if (response.ok) setMaintenanceGraceDays(Number(json.graceDays ?? 2)); }
  async function saveMaintenanceRule() { if (!companyId) return; setSavingMaintenanceRule(true); const response = await fetch("/api/maintenance-rule", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, graceDays: maintenanceGraceDays }) }), json = await response.json(); setSavingMaintenanceRule(false); setMessage(response.ok ? `${json.message} A partir do ${json.discountStartsOnDay}Âº dia contÃ­nuo, todos os dias do perÃ­odo serÃ£o descontados.` : json.error || "NÃ£o foi possÃ­vel atualizar a regra."); if (response.ok) setData(null); }
  async function generate() { if (!companyId || !equipmentId) return setMessage("Selecione a empresa e o equipamento."); setMessage("Calculando..."); const response = await fetch(`/api/appropriation?companyId=${encodeURIComponent(companyId)}&equipmentId=${encodeURIComponent(equipmentId)}&referenceMonth=${referenceMonth}&periodStart=${periodStart}&periodEnd=${periodEnd}&movementType=${movementType}`), json = await response.json(); if (!response.ok) { setData(null); return setMessage(json.error || "NÃ£o foi possÃ­vel calcular a apropriaÃ§Ã£o."); } setData(json); setMessage(""); }
  const money = (cents = 0) => (Number(cents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const ap = data?.appropriation, financial = data?.maintenanceFinancial, fuelSummary = data?.fuel, quickSummary = data?.quickServices;
  const summaryTotalDays = () => Math.min(30, Math.max(0, Number(ap?.paidDays || 0)));
  async function printAppropriation() { let workTitle = ""; try { const wr = await fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=obra`, { cache: "no-store" }); if (wr.ok) { const wd = await wr.json(); const wl = wd.records || wd.works || wd.items || []; const m = wl.find((w: any) => String(w.name || "").trim()) || wl[0]; if (m?.name) workTitle = String(m.name).trim(); } } catch {} const finalObra = workTitle || data.equipment.workName || finalObra || "-";
    if (!data) return;
    let logoDataUrl = "";
    try {
      const logoResponse = await fetch("/assets/sepco1-logo-template.png");
      if (!logoResponse.ok) throw new Error("O logotipo SEPCO1 do molde nÃ£o foi encontrado.");
      const logoBlob = await logoResponse.blob();
      logoDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("NÃ£o foi possÃ­vel preparar o logotipo SEPCO1 para impressÃ£o."));
        reader.readAsDataURL(logoBlob);
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel carregar o logotipo SEPCO1.");
      return;
    }
    const esc = (value: any) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] || char));
    const dateLabel = (value: string) => value?.split("-").reverse().join("/") || "â€”";
    const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
    const decimalLabel = (value: number) => round2(value).toLocaleString("pt-BR", { maximumFractionDigits: 2 });
    const dates: string[] = []; const cursor = new Date(`${periodStart}T00:00:00Z`), last = new Date(`${periodEnd}T00:00:00Z`);
    while (cursor <= last) { dates.push(cursor.toISOString().slice(0, 10)); cursor.setUTCDate(cursor.getUTCDate() + 1); }
    const weekdays = ["dom", "seg", "ter", "qua", "qui", "sex", "sÃ¡b"];
    const dailyByDate = new Map((data.dailyEntries || []).map((row: any) => [row.entryDate, row]));
    const fuelsByDate = new Map<string, any>();
    for (const row of data.fuel?.entries || []) { const current = fuelsByDate.get(row.entryDate) || { litersMilli: 0, totalCents: 0, stations: [] as string[] }; current.litersMilli += Number(row.litersMilli || 0); current.totalCents += Number(row.totalCents || 0); if (row.station && !current.stations.includes(row.station)) current.stations.push(row.station); fuelsByDate.set(row.entryDate, current); }
    const servicesByDate = new Map<string, any[]>();
    for (const row of data.maintenanceFinancial?.items || []) { const day = row.closedAt; if (!day) continue; servicesByDate.set(day, [...(servicesByDate.get(day) || []), row]); }
    const rows = dates.map((day) => { const entry: any = dailyByDate.get(day), fuel = fuelsByDate.get(day), services = servicesByDate.get(day) || []; const start = entry?.kilometerStart ?? entry?.hourmeterStart, end = entry?.kilometerEnd ?? entry?.hourmeterEnd; const total = start != null && end != null ? decimalLabel(Number(end) - Number(start)) : ""; const serviceTotal = services.reduce((sum: number, row: any) => sum + Number(row.totalCents || 0), 0); const serviceText = services.map((row: any) => `${row.orderNumber} ${row.productService}`).join("; "); return `<tr><td>${dateLabel(day).slice(0,5)}</td><td>${weekdays[new Date(`${day}T00:00:00Z`).getUTCDay()]}</td><td>${esc(entry?.status || "")}</td><td>${esc(start ?? "")}</td><td>${esc(end ?? "")}</td><td>${esc(total)}</td><td>${fuel ? (fuel.litersMilli / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 3 }) : ""}</td><td>${fuel?.litersMilli ? money(Math.round(fuel.totalCents * 1000 / fuel.litersMilli)) : ""}</td><td>${fuel ? money(fuel.totalCents) : ""}</td><td>${esc(fuel?.stations?.join(", ") || "")}</td><td>${esc(serviceText)}</td><td>${serviceTotal ? money(serviceTotal) : ""}</td><td>${services.map((row: any) => row.invoiceNumber).filter(Boolean).join(", ")}</td><td>${services.some((row: any) => row.paymentResponsibility === "lessor") ? "LOCADOR" : services.length ? "SEPCO1" : ""}</td></tr>`; }).join("");
    const totalKm = round2((data.dailyEntries || []).reduce((sum: number, row: any) => { const start = row.kilometerStart ?? row.hourmeterStart, end = row.kilometerEnd ?? row.hourmeterEnd; return sum + (start != null && end != null ? Number(end) - Number(start) : 0); }, 0));
    const liters = Number(data.fuel?.entries?.reduce((sum: number, row: any) => sum + Number(row.litersMilli || 0), 0) || 0) / 1000;
    const fuelAverage = liters ? Number(data.fuel.totalCents || 0) / 100 / liters : 0;
    const reimbursement = Number(data.maintenanceFinancial?.reimbursementCents || 0) + Number(data.quickServices?.reimbursementCents || 0);
    const tireWash = Number(data.maintenanceFinancial?.tireWashLubricationCents || 0) + Number(data.quickServices?.tireCents || 0) + Number(data.quickServices?.washCents || 0);
    const companyParts = Number(data.maintenanceFinancial?.partsServicesCents || 0);
    const otherDiscounts = Number(data.maintenanceFinancial?.lessorChargeCents || 0);
    const totalDiscounts = otherDiscounts + companyParts;
    const totalGross = Number(ap.payableCents || 0) + Number(data.movement?.valueCents || 0) + reimbursement + Number(data.fuel?.totalCents || 0) + tireWash + companyParts;
    const company = companies.find((row) => row.id === companyId);
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>ApropriaÃ§Ã£o ${esc(data.equipment.fleetNumber)} - ${esc(referenceMonth)}</title><style>@page{size:A4 portrait;margin:4mm}*{box-sizing:border-box}html,body{width:202mm;height:289mm;overflow:hidden}body{margin:0;color:#000;font-family:Arial,"Microsoft YaHei",sans-serif;font-size:6.05pt}.sheet{width:202mm;height:287mm;margin:auto;border:1px solid #000;overflow:hidden;break-inside:avoid;page-break-inside:avoid}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #000;padding:1.1px 2px;vertical-align:middle;line-height:1.05}th{background:#fff;font-weight:700;text-align:center}.title{font-size:9pt;font-weight:800;text-align:center}.logo{width:auto;height:auto;max-width:48mm;max-height:12mm;object-fit:contain;display:block;margin:auto}.label{font-weight:700}.center{text-align:center}.right{text-align:right}.gray{background:#d9d9d9}.section{font-size:7.5pt;font-weight:800;text-align:center}.daily{font-size:5.4pt}.daily th{font-size:5.2pt}.daily td{height:4.1mm;text-align:center}.summary{font-size:5.8pt}.summary td{height:4.1mm}.total{font-size:10pt;font-weight:900}.sign td{height:17mm;text-align:center;vertical-align:bottom}.signline{display:block;margin:0 auto 2px;width:72%;border-top:1px solid #000}.nowrap{white-space:nowrap}.small{font-size:5.2pt}</style></head><body><div class="sheet"><table><tr><td style="width:28%" class="center"><img class="logo" alt="Logotipo SEPCO1" src="${esc(logoDataUrl)}"></td><td colspan="5" class="title">CONTROLE DE APROPRIAÃ‡ÃƒO DE VEÃCULO E/OU EQUIPAMENTO è½¦è¾†å’Œ/æˆ–è®¾å¤‡å ç”¨æŽ§åˆ¶</td></tr><tr><td class="label">OBRA å·¥ä½œ</td><td colspan="3">${esc(finalObra || "â€”")}</td><td class="label">SUPERVISOR å¯¼å¸ˆ</td><td>â€”</td></tr><tr><td class="label">FRENTE DE TRABALHO æ–½å·¥åŒºåŸŸ</td><td colspan="3">${esc(data.equipment.frontName || "â€”")}</td><td class="label">ENCARREGADO çŽ°ä»»</td><td>â€”</td></tr><tr><td class="label">DESCRIÃ‡ÃƒO DO EQUIPAMENTO è®¾å¤‡æè¿°</td><td colspan="2">${esc(data.equipment.description)}</td><td><span class="label">COMB. TIPO ç‡ƒæ–™ç±»åž‹</span><br>${esc(data.equipment.fuelType || "â€”")}</td><td><span class="label">PERÃODO æœˆä»½</span><br>${dateLabel(periodStart)} a ${dateLabel(periodEnd)}</td><td><span class="label">DATA æ‰“å°æ—¥æœŸ</span><br>${new Date().toLocaleDateString("pt-BR")}</td></tr><tr><td class="label">VALOR DA LOCAÃ‡ÃƒO æœˆç§Ÿ</td><td>${money(ap.monthlyRentCents)}</td><td><span class="label">VALOR UNI. å•ä½ä»·å€¼</span><br>${money(ap.dailyValueCents)}</td><td><span class="label">PLACA è½¦ç‰Œå·</span><br>${esc(data.equipment.plate || "â€”")}</td><td class="label">VALOR S. COMPRA è´­ä¹°ä»·å€¼</td><td>${money(ap.monthlyRentCents)}</td></tr><tr><td class="label">LOCADOR å…¬å¸</td><td>${esc(data.contract?.supplierName || data.equipment.lessorName || "â€”")}</td><td class="label">NÂº FROTA èˆ°é˜Ÿæ•°é‡</td><td class="center total">${esc(data.equipment.fleetNumber)}</td><td class="label">CANTEIRO å·¥åœ°</td><td>${esc(data.equipment.costCenter || "â€”")}</td></tr><tr><td class="label">MOTORISTA å¸æœº/æ“ä½œå·¥</td><td>${esc(data.equipment.operatorName || "â€”")}</td><td class="label">INÃCIO CONTRATO åˆåŒèµ·å§‹æ—¥</td><td>${dateLabel(data.contract?.itemStartsAt)}</td><td class="label">RESC. CONTRATO åˆåŒç»ˆæ­¢</td><td>${dateLabel(data.contract?.itemEndsAt)}</td></tr></table><table class="daily"><colgroup><col style="width:5%"><col style="width:4%"><col style="width:3.5%"><col style="width:5.5%"><col style="width:5.5%"><col style="width:4.5%"><col style="width:5.5%"><col style="width:5.5%"><col style="width:6.5%"><col style="width:11%"><col style="width:19%"><col style="width:7%"><col style="width:5%"><col style="width:7.5%"></colgroup><thead><tr><th rowspan="2">DIA<br>å¤©</th><th rowspan="2">SEM.<br>æ˜ŸæœŸ</th><th rowspan="2">TRAB.<br>å·¥ä½œ</th><th colspan="3">QUILOMETRAGEM / HORÃMETRO å…¬é‡Œæ•°</th><th colspan="4">ABASTECIMENTO ä¾›åº”</th><th colspan="4">OUTROS SERVIÃ‡OS å…¶ä»–æœåŠ¡</th></tr><tr><th>INICIAL<br>å¼€å§‹</th><th>FINAL<br>ç»“æŸ</th><th>TOTAL<br>å…¬é‡Œ/å°æ—¶</th><th>LITROS<br>å‡</th><th>UNIT.<br>å•ä½ä»·å€¼</th><th>VALOR<br>ä»·æ ¼</th><th>LOCAL<br>åœ°ç‚¹</th><th>DISCRIMINAÃ‡ÃƒO<br>æ­§è§†</th><th>VALOR<br>ä»·æ ¼</th><th>NF<br>å¸æˆ·</th><th>PAGTO<br>æ”¯ä»˜</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="gray"><td colspan="3">CÃ“D: ${esc(data.equipment.fleetNumber)}</td><td colspan="2" class="label">TOTAL Km/Hr</td><td>${decimalLabel(totalKm)}</td><td>${liters.toLocaleString("pt-BR", { minimumFractionDigits: 3 })}</td><td></td><td>${money(data.fuel?.totalCents)}</td><td></td><td class="label">TOTAL</td><td>${money((data.maintenanceFinancial?.items || []).reduce((sum: number,row: any)=>sum+Number(row.totalCents||0),0))}</td><td colspan="2"></td></tr></tfoot></table><table class="summary"><tr><td colspan="6" class="section">RESUMO DA MEDIÃ‡ÃƒO æµ‹é‡æ‘˜è¦</td></tr><tr><td class="label">DIAS TRABALHADOS å·¥ä½œå¤©æ•°</td><td class="center">${ap.counts.T}</td><td class="right">${money(ap.counts.T * ap.dailyValueCents)}</td><td colspan="3" class="section gray">RESUMO DE CONSUMO æ¶ˆè´¹æ€»ç»“</td></tr><tr><td class="label">DIAS Ã€ DISPOSIÃ‡ÃƒO å¯ç”¨å¤©æ•°</td><td class="center">${ap.counts.D}</td><td class="right">${money(ap.counts.D * ap.dailyValueCents)}</td><td class="label">QUILOMETRAGEM MÃŠS æ¯æœˆé‡Œç¨‹æ•°</td><td colspan="2" class="right">${decimalLabel(totalKm)}</td></tr><tr><td class="label">DIAS EM MANUTENÃ‡ÃƒO ç»´æŠ¤å¤©æ•°</td><td class="center">${ap.counts.M + ap.counts.AB}</td><td class="right">${money((ap.counts.M + ap.counts.AB) * ap.dailyValueCents)}</td><td class="label">COMBUSTÃVEL / LITRO ç‡ƒæ–™/å‡</td><td colspan="2" class="right">${liters.toLocaleString("pt-BR")}</td></tr><tr><td class="label">DIAS ABONADO - AVARIA æ•…éšœå…æ‰£å¤©æ•°</td><td class="center">${ap.counts.AB}</td><td class="right">${money(ap.counts.AB * ap.dailyValueCents)}</td><td colspan="3"></td></tr><tr><td class="label">TOTAL DE DIAS</td><td class="center">${summaryTotalDays()}</td><td class="right">${money(ap.payableCents)}</td><td class="label">MÃ‰DIA HO / KM</td><td colspan="2" class="right">${(() => { const isHourmeter = (data.dailyEntries || []).some((row: any) => row.hourmeterStart != null || row.hourmeterEnd != null) || /HOR/i.test(String(data.equipment?.meterType || data.equipment?.measurementType || "")); if (isHourmeter) return totalKm > 0 ? (liters / totalKm).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " L/h" : "0,00"; return liters > 0 ? (totalKm / liters).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " km/L" : "0,00"; })()}</td></tr><tr><td class="label">REEMBOLSO DE AVARIAS ç»´ä¿®æŠ¥é”€</td><td></td><td class="right">${money(reimbursement)}</td><td class="label">VL CONSUMO COMBUSTÃVEL ç‡ƒæ²¹è´¹</td><td colspan="2" class="right">${money(data.fuel?.totalCents)}</td></tr><tr><td class="label">MÃƒO DE OBRA å¤–åŒ…åŠ³åŠ¡</td><td></td><td class="right">${money(0)}</td><td class="label">MÃ‰DIA LITRO COMBUSTÃVEL å¹³å‡æ¯å‡ç‡ƒæ–™</td><td colspan="2" class="right">${fuelAverage.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td></tr><tr><td class="label">BORRACHARIA / LAVAJATO / LUBRIFICAÃ‡ÃƒO</td><td></td><td class="right">${money(tireWash)}</td><td class="label">CUSTO MÃ‰DIO DIÃRIO å¹³å‡æ¯æ—¥è´¹ç”¨</td><td colspan="2" class="right">${money(Math.round(totalGross / 30))}</td></tr><tr><td class="label">MOBILIZAÃ‡ÃƒO / DESMOBILIZAÃ‡ÃƒO åŠ¨å‘˜/å¤å‘˜è´¹</td><td></td><td class="right">${money(data.movement?.valueCents)}</td><td colspan="3" rowspan="5"><strong>OBSERVAÃ‡Ã•ES GERAIS ä¸€èˆ¬è§‚å¯Ÿ</strong><br><span class="small"></span></td></tr><tr class="gray"><td colspan="3" class="section">DESCONTOS æŠ˜æ‰£</td></tr><tr><td class="label">OUTROS DESCONTOS å…¶ä»–æŠ˜æ‰£</td><td></td><td class="right">${money(otherDiscounts)}</td></tr><tr><td class="label">PEÃ‡AS / SERVIÃ‡OS é›¶ä»¶/æœåŠ¡</td><td></td><td class="right">${money(companyParts)}</td></tr><tr><td class="label">TOTAL DE DESCONTOS æ€»æŠ˜æ‰£</td><td></td><td class="right">${money(totalDiscounts)}</td></tr><tr><td class="label">TOTAL BRUTO ç´¯è®¡</td><td></td><td class="right">${money(totalGross)}</td><td colspan="3"></td></tr><tr><td colspan="2" class="total">TOTAL LÃQUIDO A FATURAR å‡€å€¼</td><td class="right total">${money(data.totals.lessorInvoiceCents)}</td><td colspan="3"></td></tr></table><table class="sign"><tr><td><span class="signline"></span>Apropriador - è¿è¾“åŠ©ç†</td><td><span class="signline"></span>Supervisor - è¿è¾“è´Ÿè´£äºº</td><td><span class="signline"></span>Supervisor ManutenÃ§Ã£o - ç»´æŠ¤ä¸»ç®¡</td></tr><tr><td><span class="signline"></span>Gerente BR - å•†ä¸šå…³ç³»ç»ç†</td><td><span class="signline"></span>Gerente ChinÃªs - ä¸­æ–¹ç»ç†</td><td><span class="signline"></span>Locador - ä¾›åº”å•†</td></tr></table></div><script>window.onload=async()=>{await Promise.all(Array.from(document.images).map((img)=>img.decode().catch(()=>{})));window.print()}<\/script></body></html>`;
    const printableHtml = html
      .replace(`<td class="label">VALOR S. COMPRA è´­ä¹°ä»·å€¼</td><td>${money(ap.monthlyRentCents)}</td>`, `<td class="label">VALOR S. COMPRA è´­ä¹°ä»·å€¼</td><td class="right total">${money(data.totals.lessorInvoiceCents)}</td>`)
      .replace(`<strong>OBSERVAÃ‡Ã•ES GERAIS ä¸€èˆ¬è§‚å¯Ÿ</strong><br><span class="small"></span>`, `<strong>OBSERVAÃ‡Ã•ES GERAIS ä¸€èˆ¬è§‚å¯Ÿ</strong><br><span class="small">${esc(generalObservation).replace(/\n/g, "<br>")}</span>`);
    const printWindow = window.open("", "_blank", "width=900,height=1100"); if (!printWindow) return setMessage("Permita a abertura da janela de impressÃ£o no navegador."); printWindow.document.open(); printWindow.document.write(printableHtml); printWindow.document.close();
  }
  async function exportAppropriationExcel() {
    if (!data) return;
    try {
      
      const templateResponse = await fetch("/templates/modelo-apropriacao.xlsx");
      if (!templateResponse.ok) throw new Error("O modelo public/templates/modelo-apropriacao.xlsx nÃ£o foi encontrado no projeto.");
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const sheet = workbook.getWorksheet("MEDIÃ‡ÃƒO") || workbook.worksheets[0];
      const origBordersMap: Record<number, Record<number, any>> = {};
      for (let br = 16; br <= 35; br++) {
        origBordersMap[br] = {};
        for (let bc = 1; bc <= 17; bc++) {
          const bVal = sheet.getRow(br).getCell(bc).border;
          if (bVal) origBordersMap[br][bc] = JSON.parse(JSON.stringify(bVal));
        }
      }
      if (!sheet) throw new Error("A planilha MEDIÃ‡ÃƒO nÃ£o foi encontrada no modelo de apropriaÃ§Ã£o.");
      // Clear the #VALUE! placeholder present in the official template.
      for (const address of ["A1", "C3"]) sheet.getCell(address).value = null;      const logoResponse = await fetch("/assets/sepco1-logo-template.png");
      if (logoResponse.ok) {
        const logoFile = await logoResponse.blob();
        const logoUrl = URL.createObjectURL(logoFile);
        try {
          const logoImage = new Image();
          logoImage.src = logoUrl;
          await logoImage.decode();
          const logoData = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error("NÃ£o foi possÃ­vel carregar o logotipo do modelo."));
            reader.readAsDataURL(logoFile);
          });
          const logoId = workbook.addImage({ base64: logoData, extension: "png" });
          sheet.addImage(logoId, { tl: { col: 2, row: 2 }, ext: { width: 150, height: 51 }, editAs: "oneCell" });
        } finally {
          URL.revokeObjectURL(logoUrl);
        }
      }

      // Guarda as linhas diÃ¡rias jÃ¡ formatadas para restaurar integralmente o estilo do molde.
      const dailyTemplateRows = [13, 14, 15].map((rowNumber) => {
        const row = sheet.getRow(rowNumber);
        return { rowNumber, height: row.height, styles: Array.from({ length: 17 }, (_, index) => JSON.parse(JSON.stringify(row.getCell(index + 1).style || {}))) };
      });

      const dates: string[] = [];
      const cursor = new Date(`${periodStart}T12:00:00Z`), last = new Date(`${periodEnd}T12:00:00Z`);
      while (cursor <= last) { dates.push(cursor.toISOString().slice(0, 10)); cursor.setUTCDate(cursor.getUTCDate() + 1); }
      if (!dates.length || dates.length > 31) throw new Error("O perÃ­odo da apropriaÃ§Ã£o deve conter de 1 a 31 dias.");
      const totalRow = 14 + Math.max(3, dates.length);
      const insertCount = totalRow - 16;
      const originalMerges: string[] = [...(sheet.model?.merges || Object.keys(sheet._merges || {}))];
      for (const merge of originalMerges) sheet.unMergeCells(merge);
      if (insertCount > 0) {
        // Continua o padrÃ£o jÃ¡ formatado do molde: 13, 14 e 15; a primeira nova linha repete 15.
        sheet.insertRows(16, Array.from({ length: insertCount }, () => []), "n");
        for (let rowIndex = 16; rowIndex < 16 + insertCount; rowIndex++) {
          // A linha 13 tem borda de inÃ­cio do quadro. Repeti-la a cada trÃªs
          // linhas criava bordas sobrepostas no Excel; use a linha 15 como
          // padrÃ£o de continuaÃ§Ã£o para todas as linhas inseridas.
          const sourceRowIndex = 15;
          const referenceRow = sheet.getRow(sourceRowIndex);
          const targetRow = sheet.getRow(rowIndex);
          targetRow.height = referenceRow.height ?? 16;
          targetRow.hidden = false;
          for (let columnIndex = 1; columnIndex <= 17; columnIndex++) {
            const sourceCell = referenceRow.getCell(columnIndex);
            const targetCell = targetRow.getCell(columnIndex);
            targetCell.style = JSON.parse(JSON.stringify(sourceCell.style || {}));
          }
        }
      }
      for (const merge of originalMerges) {
        const match = merge.match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
        if (!match) throw new Error(`N\u00e3o foi poss\u00edvel preservar a c\u00e9lula mesclada ${merge} do modelo.`);
        const [, startColumn, startRowText, endColumn, endRowText] = match;
        const startRow = Number(startRowText), endRow = Number(endRowText);
        const shiftedStart = startRow >= 16 ? startRow + insertCount : startRow;
        const shiftedEnd = startRow < 16 && endRow >= 16 ? endRow + insertCount : endRow >= 16 ? endRow + insertCount : endRow;
        sheet.mergeCells(`${startColumn}${shiftedStart}:${endColumn}${shiftedEnd}`);
      }
      // Restaura bordas, formatos, alturas e alinhamentos exatos das linhas preformatadas 13â€“15.
      for (const templateRow of dailyTemplateRows) {
        const row = sheet.getRow(templateRow.rowNumber);
        row.height = templateRow.height;
        for (let columnIndex = 1; columnIndex <= 17; columnIndex++) {
          row.getCell(columnIndex).style = JSON.parse(JSON.stringify(templateRow.styles[columnIndex - 1]));
        }
      }
      const summaryOffset = totalRow + 2 - 18;
      const summaryRow = (baseRow: number) => baseRow + summaryOffset;
      const set = (address: string, value: any, format?: string) => { const cell = sheet.getCell(address); cell.value = value; if (format) cell.numFmt = format; };
      const joinPresent = (values: unknown[]) => values
        .map((value) => typeof value === "string" ? value.trim() : value)
        .filter((value) => value !== null && value !== undefined && value !== "")
        .join(", ");
      const dailyByDate = new Map((data.dailyEntries || []).map((row: any) => [row.entryDate, row]));
      const fuelsByDate = new Map<string, any>();
      for (const item of data.fuel?.entries || []) {
        const current = fuelsByDate.get(item.entryDate) || { litersMilli: 0, totalCents: 0, stations: [], invoices: [] };
        current.litersMilli += Number(item.litersMilli || 0); current.totalCents += Number(item.totalCents || 0);
        if (item.station && !current.stations.includes(item.station)) current.stations.push(item.station);
        if (item.invoiceNumber && !current.invoices.includes(item.invoiceNumber)) current.invoices.push(item.invoiceNumber);
        fuelsByDate.set(item.entryDate, current);
      }
      const servicesByDate = new Map<string, any[]>();
      for (const item of data.maintenanceFinancial?.items || []) if (item.closedAt) servicesByDate.set(item.closedAt, [...(servicesByDate.get(item.closedAt) || []), item]);
      for (const item of data.quickServices?.entries || []) servicesByDate.set(item.entryDate, [...(servicesByDate.get(item.entryDate) || []), { orderNumber: "", productService: `${item.category || "ServiÃ§o"} - ${item.serviceDescription || ""}`.trim(), totalCents: item.totalCents, invoiceNumber: item.invoiceNumber, paymentResponsibility: item.paymentResponsibility, supplierName: item.supplierName }]);

      const weekdays = ["dom", "seg", "ter", "qua", "qui", "sex", "sÃ¡b"];
      let totalDistance = 0, totalLiters = 0, totalFuelCents = 0, totalServiceCents = 0;
      for (let rowNumber = 13; rowNumber < 13 + Math.max(3, dates.length); rowNumber++) {
        const dayRow = sheet.getRow(rowNumber);
        dayRow.height = 19;
        for (let column = 1; column <= 17; column++) {
          const cell = dayRow.getCell(column);
          cell.value = null;
          if (column >= 3) cell.alignment = { ...cell.alignment, vertical: "middle" };
        }
      }
      for (let index = 0; index < dates.length; index++) {
        const day = dates[index], rowNumber = 13 + index;
        const entry: any = dailyByDate.get(day), fuel = fuelsByDate.get(day), services = servicesByDate.get(day) || [];
        const start = entry?.kilometerStart ?? entry?.hourmeterStart ?? null, end = entry?.kilometerEnd ?? entry?.hourmeterEnd ?? null;
        const distance = start != null && end != null ? Math.round((Number(end) - Number(start) + Number.EPSILON) * 100) / 100 : 0;
        const liters = Number(fuel?.litersMilli || 0) / 1000, fuelCents = Number(fuel?.totalCents || 0);
        const serviceCents = services.reduce((sum: number, item: any) => sum + Number(item.totalCents || 0), 0);
        totalDistance = Math.round((totalDistance + distance) * 100) / 100; totalLiters = Math.round((totalLiters + liters) * 1000) / 1000; totalFuelCents += fuelCents; totalServiceCents += serviceCents;
        // A e B sÃ£o colunas auxiliares fora da Ã¡rea impressa. NÃ£o recriar as
        // fÃ³rmulas do modelo: algumas versÃµes do Excel/WPS avaliam essas
        // referÃªncias como #VALOR! apÃ³s inserir linhas no intervalo diÃ¡rio.
        set(`A${rowNumber}`, null);
        set(`B${rowNumber}`, null);
        set(`C${rowNumber}`, new Date(`${day}T12:00:00Z`), "dd/mm");
        set(`D${rowNumber}`, weekdays[new Date(`${day}T12:00:00Z`).getUTCDay()]);
        set(`E${rowNumber}`, entry?.status || "");
        set(`F${rowNumber}`, start ?? "", "General"); set(`G${rowNumber}`, end ?? "", "General"); set(`H${rowNumber}`, distance || "", "General");
        set(`I${rowNumber}`, liters || "", "#,##0.000"); set(`J${rowNumber}`, liters ? fuelCents / 100 / liters : "", '"R$" #,##0.00'); set(`K${rowNumber}`, fuelCents ? fuelCents / 100 : "", '"R$" #,##0.00');
        set(`L${rowNumber}`, joinPresent(fuel?.invoices || [])); set(`M${rowNumber}`, joinPresent(fuel?.stations || []));
        const groupedDesc: string[] = [];
        const byOrder = new Map<string, { header: string; items: string[] }>();
        for (const item of services) {
          const ordKey = String(item.orderNumber || item.id || Math.random());
          const headerText = [item.orderNumber, item.orderDescription].filter(Boolean).join(" - ").trim();
          const prodText = String(item.productService || item.description || "").trim();
          if (!byOrder.has(ordKey)) byOrder.set(ordKey, { header: headerText, items: [] });
          const entryGrp = byOrder.get(ordKey)!;
          if (prodText && !entryGrp.items.includes(prodText) && prodText.toLowerCase() !== headerText.toLowerCase()) {
            entryGrp.items.push(prodText);
          }
        }
        for (const grp of byOrder.values()) {
          if (grp.header && grp.items.length) groupedDesc.push(`${grp.header}: ${grp.items.join("; ")}`);
          else if (grp.header) groupedDesc.push(grp.header);
          else if (grp.items.length) groupedDesc.push(grp.items.join("; "));
        }
        const finalDiscrimText = groupedDesc.join(" | ");
        set(`N${rowNumber}`, finalDiscrimText);
        sheet.getCell(`N${rowNumber}`).alignment = { horizontal: "left", vertical: "middle", wrapText: true };
        if (finalDiscrimText.length > 32) {
          const lineLines = Math.min(4, Math.ceil(finalDiscrimText.length / 30));
          sheet.getRow(rowNumber).height = Math.max(Number(sheet.getRow(rowNumber).height || 18), lineLines * 14);
        }
        set(`O${rowNumber}`, serviceCents ? serviceCents / 100 : "", '"R$" #,##0.00');
        set(`P${rowNumber}`, joinPresent(services.map((item: any) => item.invoiceNumber)));
        set(`Q${rowNumber}`, services.some((item: any) => item.paymentResponsibility === "lessor") ? "LOCADOR" : services.some((item: any) => item.paymentResponsibility === "company_charge_lessor") ? "DESCONTO LOCADOR" : services.length ? "SEPCO1" : "");
      }
      const spacerRow = totalRow - 1;
      for (let col = 1; col <= 17; col++) { const cell = sheet.getRow(spacerRow).getCell(col); cell.value = null; }
      const allFuelLiters = totalLiters;
      const totalGrossCents = Number(ap.payableCents || 0) + Number(data.movement?.valueCents || 0) + Number(financial?.reimbursementCents || 0) + Number(quickSummary?.reimbursementCents || 0) + Number(data.fuel?.totalCents || 0) + Number(financial?.tireWashLubricationCents || 0) + Number(quickSummary?.tireCents || 0) + Number(quickSummary?.washCents || 0) + Number(financial?.partsServicesCents || 0) + Number(quickSummary?.otherCents || 0);
      const reimbursementCents = Number(financial?.reimbursementCents || 0) + Number(quickSummary?.reimbursementCents || 0);
      const tireWashCents = Number(financial?.tireWashLubricationCents || 0) + Number(quickSummary?.tireCents || 0) + Number(quickSummary?.washCents || 0);
      const autoLessorChargeCents = (data.daily || []).reduce((acc: number, row: any) => acc + (row.services || []).filter((it: any) => it.paymentResponsibility === "company_charge_lessor").reduce((s: number, it: any) => s + Number(it.totalCents || 0), 0), 0); const autoLessorPartsCents = (data.daily || []).reduce((acc: number, row: any) => acc + (row.services || []).filter((it: any) => it.paymentResponsibility === "lessor").reduce((s: number, it: any) => s + Number(it.totalCents || 0), 0), 0); const otherDiscountCents = Number(financial?.lessorChargeCents || 0) > 0 ? Number(financial.lessorChargeCents) : (Number(quickSummary?.lessorChargeCents || 0) || autoLessorChargeCents); const partsDiscountCents = Number(financial?.partsServicesCents || 0) > 0 ? Number(financial.partsServicesCents) : (Number(quickSummary?.partsServicesCents || 0) || autoLessorPartsCents);
      const totalDiscountCents = otherDiscountCents + partsDiscountCents;
      const company = companies.find((row) => row.id === companyId);
      let workTitle = ""; try { const wr = await fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=obra`, { cache: "no-store" }); if (wr.ok) { const wd = await wr.json(); const wl = wd.records || wd.works || wd.items || []; const m = wl.find((w: any) => String(w.name || "").trim()) || wl[0]; if (m?.name) workTitle = String(m.name).trim(); } } catch {} const finalObra = workTitle || data.equipment.workName || company?.tradeName || company?.name || data.equipment.projectName || "-";
    set("E5", finalObra); set("G6", data.equipment.frontName || "-");
      set("G7", data.equipment.description || "-");
      set("K7", data.equipment.fuelType || "-");
      set("N7", `${periodStart.split("-").reverse().join("/")} a ${periodEnd.split("-").reverse().join("/")}`);
      set("O7", "DATA:\u6253\u5370\u65e5\u671f");
      set("Q7", { formula: "TODAY()", result: new Date() }, "dd/mm/yyyy");
      const rawMonthlyOpCents = Number(data.contract?.monthlyOperatorCents || 0);
      const rawMonthlyRentCents = Number(ap.monthlyRentCents || 0);
      const pureEquipMonthlyCents = (rawMonthlyOpCents > 0 && rawMonthlyRentCents > rawMonthlyOpCents) ? (rawMonthlyRentCents - rawMonthlyOpCents) : rawMonthlyRentCents;
      const pureEquipDailyCents = Math.round(pureEquipMonthlyCents / 30);
      set("G8", data.contract ? pureEquipMonthlyCents / 100 : 0, '"R$" #,##0.00'); set("J8", data.contract ? pureEquipDailyCents / 100 : 0, '"R$" #,##0.00');
      set("M8", data.equipment.plate || "-"); set("O8", Number(data.totals.lessorInvoiceCents || 0) / 100, '"R$" #,##0.00');
      set("E9", data.contract?.supplierName || data.equipment.lessorName || "-"); set("L9", data.equipment.fleetNumber || "-"); set("O9", data.equipment.costCenter || "-");
      const eqObsParts = String(data.equipment.observation || "").split("|").map((s: string) => s.trim());
      const eqEnc = eqObsParts.find((s: string) => /^Encarregado:/i.test(s))?.replace(/^Encarregado:\s*/i, "") || "";
      const eqSup = eqObsParts.find((s: string) => /^Supervisor:/i.test(s))?.replace(/^Supervisor:\s*/i, "") || "";
      set("N5", eqSup || "-");
      set("N6", eqEnc || "-");
      set("E10", data.equipment.operatorName || "-");
      set("L10", data.contract?.itemStartsAt?.split("-").reverse().join("/") || "-");
      const rawEqStatus = String(data.equipment.status || "").toLowerCase();
      const rescStatus = (rawEqStatus.includes("desmob") || rawEqStatus === "demobilized" || rawEqStatus === "inactive" || rawEqStatus === "terminated") ? "Desmobilizado" : "Ativo";
      set("P10", rescStatus);
      set(`C${totalRow}`, `CÃ“D: ${data.equipment.fleetNumber}`); set(`E${totalRow}`, "TOTAL:"); set(`H${totalRow}`, totalDistance, "General");
      set(`I${totalRow}`, totalLiters, "#,##0.000"); set(`K${totalRow}`, totalFuelCents / 100, '"R$" #,##0.00'); set(`N${totalRow}`, "TOTAL"); set(`O${totalRow}`, totalServiceCents / 100, '"R$" #,##0.00');
      const r = (baseRow: number) => summaryRow(baseRow);
      const summaryLabels = [
        [19, "DIAS TRABALHADOS å·¥ä½œå¤©æ•°", ap.counts.T, ap.counts.T * Number(ap.dailyValueCents || 0) / 100],
        [20, "DIAS Ã€ DISPOSIÃ‡ÃƒO å¯ç”¨å¤©æ•°", ap.counts.D, ap.counts.D * Number(ap.dailyValueCents || 0) / 100],
        [21, "DIAS EM MANUTENÃ‡ÃƒO ç»´æŠ¤å¤©æ•°", (ap.counts.M + ap.counts.AB), (ap.counts.M + ap.counts.AB) * Number(ap.dailyValueCents || 0) / 100],
        [22, "DIAS ABONADO - AVARIA æ•…éšœå…æ‰£å¤©æ•°", ap.counts.AB, ap.counts.AB * Number(ap.dailyValueCents || 0) / 100],
        [23, "TOTAL DE DIAS", summaryTotalDays(), Number(ap.payableCents || 0) / 100],
      ] as [number, string, number, number][];
      for (const [base, label, daysCount, amount] of summaryLabels) {
        const rowNum = r(base);
        try { sheet.unMergeCells(`C${rowNum}:H${rowNum}`); } catch {}
        try { sheet.unMergeCells(`C${rowNum}:G${rowNum}`); } catch {}
        try { sheet.mergeCells(`C${rowNum}:G${rowNum}`); } catch {}
        const labelCell = sheet.getCell(`C${rowNum}`);
        labelCell.value = label;
        labelCell.alignment = { horizontal: "left", vertical: "middle" };
        const countCell = sheet.getCell(`H${rowNum}`);
        countCell.value = daysCount;
        countCell.alignment = { horizontal: "center", vertical: "middle" };
        const adjAmount = (rawMonthlyOpCents > 0 && pureEquipMonthlyCents !== rawMonthlyRentCents && rawMonthlyRentCents > 0) ? Number(((amount * pureEquipMonthlyCents) / rawMonthlyRentCents).toFixed(2)) : amount;
        set(`I${rowNum}`, adjAmount, '"R$" #,##0.00');
      }
      const doubleRows = [totalRow, r(18), r(23), r(24), r(29), r(32), r(33)];
      for (const dRowIdx of doubleRows) {
        const dRow = sheet.getRow(dRowIdx);
        for (let col = 3; col <= 17; col++) {
          const cell = dRow.getCell(col);
          const b = cell.border ? JSON.parse(JSON.stringify(cell.border)) : {};
          b.top = { style: "thin", color: { argb: "FF000000" } };
          b.bottom = { style: "thin", color: { argb: "FF000000" } };
          cell.border = b;
        }
      }
      const laborProportionalCents = Math.round((rawMonthlyOpCents / 30) * ((Number(data.totals?.workedDays || 0) + Number(data.totals?.standbyDays || 0) + Number(data.totals?.maintenanceDays || 0)) || 30));
      const companyPartsServicesCents = Number(financial?.companyPartsServicesCents || 0);
      const extraSummary = [
        ["I", 4, reimbursementCents / 100],
        ["I", 5, laborProportionalCents / 100],
        ["I", 6, tireWashCents / 100],
        ["I", 7, data.movement?.type === "mobilization" ? Number(data.movement.valueCents || 0) / 100 : 0],
        ["I", 8, data.movement?.type === "demobilization" ? Number(data.movement.valueCents || 0) / 100 : 0],
      ] as [string, number, number][];
      for (const [column, offset, value] of extraSummary) set(`${column}${r(20 + offset)}`, value, '"R$" #,##0.00');
      set(`H${r(25)}`, rawMonthlyOpCents > 0 ? ((Number(data.totals?.workedDays || 0) + Number(data.totals?.standbyDays || 0) + Number(data.totals?.maintenanceDays || 0)) || 30) : 0, "General");
      set(`H${r(30)}`, otherDiscountCents / 100, '"R$" #,##0.00');
      set(`H${r(31)}`, partsDiscountCents / 100, '"R$" #,##0.00');
      set(`H${r(32)}`, totalDiscountCents / 100, '"R$" #,##0.00');

      const safeFuelCents = Number(data.fuel?.totalCents || 0);
      const safeTireWashCents = Number(tireWashCents || 0);
      const safeReimbCents = Number(reimbursementCents || 0);
      const safeMoveCents = Number(data.movement?.valueCents || 0);
      const safeLaborCents = Number(laborProportionalCents || 0);
      const safePartsCents = Number(companyPartsServicesCents || 0);
      const safePayableCents = Number(ap.payableCents || 0);
      const safeDiscountCents = Number(totalDiscountCents || 0);
      const finalGrossCents = safePayableCents + safeReimbCents + safeLaborCents + safeTireWashCents + safeMoveCents + safeFuelCents + safePartsCents;
      const finalNetCents = Math.max(0, finalGrossCents - safeFuelCents - safeTireWashCents - safePartsCents - safeDiscountCents);

      set("O8", finalNetCents / 100, '"R$" #,##0.00');
      set(`H${r(33)}`, {
        formula: `K${totalRow}+I${r(23)}+I${r(24)}+I${r(25)}+I${r(26)}+I${r(27)}+I${r(28)}`,
        result: Number((finalGrossCents / 100).toFixed(2))
      }, '"R$" #,##0.00');
      set(`H${r(34)}`, {
        formula: `H${r(33)}-K${totalRow}-I${r(26)}-H${r(32)}`,
        result: Number((finalNetCents / 100).toFixed(2))
      }, '"R$" #,##0.00');
      const contractMonthlyLabor = Number(data.contract?.monthlyOperatorCents || 0) / 100; set("N1", contractMonthlyLabor, '"R$" #,##0.00');
      set(`H${r(25)}`, { formula: `H${r(23)}` }, "General");
      set(`I${r(25)}`, { formula: `$N$1/30*H${r(25)}` }, '"R$" #,##0.00');
      set(`N${r(20)}`, totalDistance, "General"); set(`N${r(21)}`, allFuelLiters, "#,##0.000");
      set(`N${r(22)}`, (() => { const isHourmeter = (data.dailyEntries || []).some((row: any) => row.hourmeterStart != null || row.hourmeterEnd != null) || /HOR/i.test(String(data.equipment?.meterType || data.equipment?.measurementType || "")); if (isHourmeter) return totalDistance > 0 ? Number((allFuelLiters / totalDistance).toFixed(2)) : 0; return allFuelLiters > 0 ? Number((totalDistance / allFuelLiters).toFixed(2)) : 0; })(), "General"); set(`N${r(23)}`, Number(data.fuel?.totalCents || 0) / 100, '"R$" #,##0.00');
      set(`N${r(24)}`, allFuelLiters ? Number(data.fuel?.totalCents || 0) / 100 / allFuelLiters : 0, '"R$" #,##0.00'); set(`N${r(25)}`, totalGrossCents / 100 / 30, '"R$" #,##0.00');
      set(`K${r(29)}`, generalObservation || "");
      for (let extraRow = r(36) + 1; extraRow <= Math.max(sheet.rowCount, r(36) + 40); extraRow++) { const rowObj = sheet.getRow(extraRow); rowObj.hidden = false; for (let col = 1; col <= 20; col++) { const cell = rowObj.getCell(col); cell.value = null; cell.border = {}; cell.fill = { type: "pattern", pattern: "none" }; } } for (let extraRow = r(36) + 1; extraRow <= Math.max(sheet.rowCount, r(36) + 40); extraRow++) { const rowObj = sheet.getRow(extraRow); rowObj.hidden = false; for (let col = 1; col <= 20; col++) { const cell = rowObj.getCell(col); cell.value = null; cell.border = {}; cell.fill = { type: "pattern", pattern: "none" }; } } const { scale: _templateScale, ...templatePageSetup } = sheet.pageSetup;
      // Restaura 100% das bordas originais do molde nas linhas deslocadas do Resumo (r(16)..r(35))
      for (let br = 16; br <= 35; br++) {
        const targetRowIdx = br === 16 ? totalRow : r(br);
        const targetRow = sheet.getRow(targetRowIdx);
        for (let bc = 1; bc <= 17; bc++) {
          if (origBordersMap[br] && origBordersMap[br][bc]) {
            targetRow.getCell(bc).border = JSON.parse(JSON.stringify(origBordersMap[br][bc]));
          }
        }
      }
      // Garante a borda externa direita continua da pagina na coluna Q (col 17) em todo o quadro (linhas 3 ate r(35))
      const endPageRow = r(35);
      for (let brRow = 3; brRow <= endPageRow; brRow++) {
        const rightCell = sheet.getRow(brRow).getCell(17);
        const curBorder = rightCell.border ? JSON.parse(JSON.stringify(rightCell.border)) : {};
        curBorder.right = { style: "thin", color: { argb: "FF000000" } };
        rightCell.border = curBorder;
      }
      // Preserva integralmente a configuracao, margens, larguras e alturas do modelo original
      const maxRowToKeep = r(35);
      if (sheet.rowCount > maxRowToKeep) {
        sheet.spliceRows(maxRowToKeep + 1, sheet.rowCount - maxRowToKeep);
      }
      // Ajusta apenas o final da printArea original do modelo caso tenham sido inseridas linhas de dias no mes
      if (sheet.pageSetup && typeof sheet.pageSetup.printArea === "string" && sheet.pageSetup.printArea.includes(":")) {
        sheet.pageSetup.printArea = sheet.pageSetup.printArea.replace(/(:[$]?[A-Z]+[$]?)\d+/i, `$1${maxRowToKeep}`);
      }
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob), anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `Apropriacao_${data.equipment.fleetNumber}_${referenceMonth}.xlsx`;
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("ApropriaÃ§Ã£o exportada usando o modelo oficial de public/templates.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel gerar o Excel com o modelo de apropriaÃ§Ã£o."); }
  }
  return <div className="space-y-5">
    <section className="panel p-5"><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-7"><FuelField label="Empresa"><select className="input mt-1" value={companyId} onChange={(e) => { setCompanyId(e.target.value); loadEquipment(e.target.value); loadMaintenanceRule(e.target.value); }}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>
<FuelField label="Equipamento"><select className="input mt-1" value={equipmentId} onChange={(e) => { setEquipmentId(e.target.value); setData(null); }}><option value="">Selecione ID ou placa</option>{equipmentRows.map((row) => <option key={row.id} value={row.id}>{row.fleetNumber} â€¢ {row.plate || "Sem placa"} â€¢ {row.description}</option>)}</select></FuelField>
<FuelField label="CompetÃªncia"><input type="month" className="input mt-1" value={referenceMonth} onChange={(e) => { const value = e.target.value, period = competencePeriod(value); setReferenceMonth(value); setPeriodStart(period.start); setPeriodEnd(period.end); setData(null); }}/></FuelField>
<FuelField label="PerÃ­odo inicial"><input type="date" className="input mt-1" value={periodStart} onChange={(e) => { setPeriodStart(e.target.value); setData(null); }}/></FuelField>
<FuelField label="PerÃ­odo final"><input type="date" className="input mt-1" value={periodEnd} onChange={(e) => { setPeriodEnd(e.target.value); setData(null); }}/></FuelField>
<FuelField label="MovimentaÃ§Ã£o"><select className="input mt-1" value={movementType} onChange={(e) => { setMovementType(e.target.value as "normal" | "mobilization" | "demobilization"); setData(null); }}><option value="normal">ApropriaÃ§Ã£o normal</option><option value="mobilization">MobilizaÃ§Ã£o</option><option value="demobilization">DesmobilizaÃ§Ã£o</option></select></FuelField>
<div className="flex items-end"><button onClick={generate} className="btn-primary w-full justify-center"><BarChart3 size={17}/>Gerar apropriaÃ§Ã£o</button></div></div><div className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto]"><FuelField label="ObservaÃ§Ãµes gerais da apropriaÃ§Ã£o / ä¸€èˆ¬è§‚å¯Ÿ"><textarea className="input mt-1 min-h-20 resize-y" value={generalObservation} onChange={(e) => setGeneralObservation(e.target.value)} placeholder="Digite aqui as observaÃ§Ãµes que devem aparecer no PDF e no Excel"/></FuelField><div className="flex items-end"><button onClick={() => setShowManualAdjustment((value) => !value)} className={showManualAdjustment ? "btn-primary" : "btn-secondary"}><Pencil size={17}/>{showManualAdjustment ? "Fechar ajuste manual" : "Ajuste manual da mediÃ§Ã£o"}</button></div></div><div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><div className="flex flex-wrap items-end justify-between gap-3"><div><div className="font-bold text-amber-950">Regra de manutenÃ§Ã£o da empresa</div><p className="mt-1 text-sm text-amber-800">O prazo abaixo Ã© abonado. Se a manutenÃ§Ã£o ultrapassar esse prazo, todos os dias contÃ­nuos da ocorrÃªncia serÃ£o descontados.</p></div><div className="flex flex-wrap items-end gap-2"><FuelField label="Prazo de abono"><select className="input mt-1 min-w-48 bg-white" value={maintenanceGraceDays} onChange={(e) => setMaintenanceGraceDays(Number(e.target.value))}><option value={0}>Sem abono</option><option value={1}>24 horas â€¢ 1 dia</option><option value={2}>48 horas â€¢ 2 dias</option><option value={3}>72 horas â€¢ 3 dias</option></select></FuelField><button type="button" disabled={savingMaintenanceRule} onClick={saveMaintenanceRule} className="btn-secondary">{savingMaintenanceRule ? "Salvando..." : "Salvar regra"}</button></div></div><div className="mt-2 text-sm font-semibold text-amber-900">Regra atual: {maintenanceGraceDays} dia(s) de abono. A partir do {maintenanceGraceDays + 1}Âº dia contÃ­nuo, o perÃ­odo completo entra em desconto.</div></div>{message && <div className="mt-3 text-sm font-semibold text-blue-800">{message}</div>}</section>
    {showManualAdjustment && <div id="ajuste-manual-medicao" className="space-y-3"><div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3"><h3 className="font-black text-red-800">Tela para CorreÃ§Ã£o Manual de MediÃ§Ã£o</h3><p className="text-sm text-red-700">Ajuste valor medido, mobilizaÃ§Ã£o, reembolso, desconto e observaÃ§Ãµes antes de imprimir.</p></div><MeasurementReport/></div>}
    {!data ? <section className="panel p-10 text-center"><ClipboardCheck className="mx-auto text-slate-300" size={42}/><h3 className="mt-3 font-bold">Selecione o equipamento e a competÃªncia</h3><p className="mt-1 text-sm text-slate-500">A apropriaÃ§Ã£o serÃ¡ formada pelas partes diÃ¡rias e pelas O.S. concluÃ­das no perÃ­odo.</p></section> : <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="panel p-5"><div className="flex flex-wrap justify-between gap-3 border-b border-slate-200 pb-4"><div><h3 className="text-lg font-black">APROPRIAÃ‡ÃƒO DE EQUIPAMENTO</h3><p className="text-sm text-slate-500">Frota {data.equipment.fleetNumber} â€¢ {data.equipment.plate || "Sem placa"} â€¢ CompetÃªncia {referenceMonth} â€¢ {periodStart.split("-").reverse().join("/")} a {periodEnd.split("-").reverse().join("/")}</p></div><div className="flex flex-wrap gap-2"><button onClick={exportAppropriationExcel} className="btn-secondary"><FileSpreadsheet size={17}/>Excel</button><button onClick={printAppropriation} className="btn-secondary"><Printer size={17}/>Imprimir</button><button onClick={printAppropriation} className="btn-primary"><Printer size={17}/>PDF A4</button></div></div>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"><Mini value={String(ap.counts.T)} label="T â€¢ Trabalhando"/><Mini value={String(ap.counts.D)} label="D â€¢ DisposiÃ§Ã£o"/><Mini value={String(ap.counts.M)} label="M â€¢ ManutenÃ§Ã£o"/><Mini value={String(ap.counts.AB)} label="AB â€¢ Abono"/></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><Mini value={money(ap.monthlyRentCents)} label="Valor mensal"/><Mini value={money(ap.discountCents)} label="Desconto da manutenÃ§Ã£o"/><Mini value={money(financial?.lessorChargeCents || 0)} label="Descontos de O.S."/><Mini value={money(ap.payableCents)} label="LocaÃ§Ã£o apÃ³s manutenÃ§Ã£o"/><Mini value={money(data.movement?.valueCents)} label={data.movement?.type === "mobilization" ? "MobilizaÃ§Ã£o do contrato" : data.movement?.type === "demobilization" ? "DesmobilizaÃ§Ã£o do contrato" : "MobilizaÃ§Ã£o / desmobilizaÃ§Ã£o"}/><Mini value={money(data.totals.lessorInvoiceCents)} label="Total a pagar ao locador"/></div>
        <h4 className="mt-6 font-bold">OcorrÃªncias de manutenÃ§Ã£o</h4><div className="mt-2 overflow-x-auto rounded-lg border border-slate-200"><table className="min-w-[700px]"><thead><tr><th>O.S.</th><th>PerÃ­odo</th><th>Dias reais</th><th>TolerÃ¢ncia</th><th>Descontados</th><th>Desconto</th></tr></thead><tbody>{ap.occurrences.length ? ap.occurrences.map((row: any, index: number) => <tr key={index}><td className="font-semibold">{row.orderNumber || "â€”"}</td><td><button type="button" title="Abrir Parte DiÃ¡ria deste dia" onClick={() => { try { sessionStorage.setItem("frota_daily_jump", JSON.stringify({ companyId, equipmentId, date: row.startDate })); } catch {} setScreen("Partes diÃ¡rias"); }} className="inline-flex items-center gap-1 font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900">{row.startDate === row.endDate ? row.startDate : `${row.startDate} a ${row.endDate}`}</button></td><td>{row.realDays}</td><td>{row.toleranceDays}</td><td>{row.discountedDays}</td><td>{money(row.discountCents)}</td></tr>) : <tr><td colSpan={6} className="py-6 text-center text-slate-500">Sem ocorrÃªncia de manutenÃ§Ã£o no perÃ­odo.</td></tr>}</tbody></table></div>
        <h4 className="mt-6 font-bold">PeÃ§as, serviÃ§os, reembolsos e descontos das O.S.</h4><div className="mt-2 overflow-x-auto rounded-lg border border-slate-200"><table className="min-w-[850px]"><thead><tr><th>O.S.</th><th>DescriÃ§Ã£o</th><th>Categoria</th><th>Fornecedor</th><th>NF</th><th>Pagamento</th><th className="text-right">Valor</th></tr></thead><tbody>{financial.items.length ? financial.items.map((row: any, index: number) => <tr key={index}><td className="font-semibold">{row.orderNumber}</td><td>{row.productService}</td><td>{row.serviceClass}</td><td>{row.supplierName || "â€”"}</td><td>{row.invoiceNumber || "â€”"}</td><td><Badge tone={row.paymentResponsibility === "lessor" ? "amber" : row.paymentResponsibility === "company_charge_lessor" ? "red" : "blue"}>{row.paymentResponsibility === "lessor" ? "Locador â€¢ reembolso" : row.paymentResponsibility === "company_charge_lessor" ? "Desconto do locador" : "SEPCO1 â€¢ custo da obra"}</Badge></td><td className="text-right font-semibold">{money(Number(row.totalCents || 0))}</td></tr>) : <tr><td colSpan={7} className="py-6 text-center text-slate-500">Nenhuma O.S. financeira concluÃ­da nesta competÃªncia.</td></tr>}</tbody></table></div>
        <h4 className="mt-6 font-bold">Abastecimento e serviÃ§os rÃ¡pidos</h4><div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Mini value={money(fuelSummary?.totalCents)} label="CombustÃ­vel"/><Mini value={money(quickSummary?.tireCents)} label="Borracharia"/><Mini value={money(quickSummary?.washCents)} label="Lava-jato"/><Mini value={money((financial?.reimbursementCents || 0) + (quickSummary?.reimbursementCents || 0))} label="Reembolso total ao locador"/></div>
      </section>
      <aside className="space-y-4"><div className="panel p-5"><h3 className="font-bold">Resumo da mediÃ§Ã£o</h3><div className="mt-4 space-y-3"><Progress label="LocaÃ§Ã£o apÃ³s descontos" value={money(ap.payableCents)}/>{data.movement?.type !== "normal" && <Progress label={data.movement.type === "mobilization" ? "MobilizaÃ§Ã£o" : "DesmobilizaÃ§Ã£o"} value={money(data.movement.valueCents)}/>}<Progress label="Reembolso ao locador" value={money((financial?.reimbursementCents || 0) + (quickSummary?.reimbursementCents || 0))}/><Progress label="Total a pagar ao locador" value={money(data.totals.lessorInvoiceCents)}/><Progress label="Custos pagos pela SEPCO1" value={money(data.totals.companyCostCents)}/></div></div><div className="rounded-2xl bg-[#0b1930] p-5 text-white"><h3 className="font-bold">ConciliaÃ§Ã£o automÃ¡tica</h3><p className="mt-2 text-sm text-slate-300">Partes diÃ¡rias, combustÃ­vel, serviÃ§os rÃ¡pidos e O.S. concluÃ­das sÃ£o conciliados na mesma competÃªncia. MobilizaÃ§Ã£o ou desmobilizaÃ§Ã£o utiliza o valor do equipamento cadastrado no contrato. Reembolsos aumentam a fatura do locador; custos diretos permanecem como despesa da obra.</p></div></aside>
    </div>}
  </div>;
}

function MeasurementReport() {
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState(""), [suppliersList, setSuppliersList] = useState<string[]>([]), [supplierName, setSupplierName] = useState("");
  const [referenceMonth, setReferenceMonth] = useState(new Date().toISOString().slice(0,7));
  const periodFor = (month: string) => { const [year, number] = month.split("-").map(Number), previous = new Date(Date.UTC(year, number - 2, 21)); return { start: previous.toISOString().slice(0,10), end: `${month}-20` }; };
  const initial = periodFor(referenceMonth); const [periodStart, setPeriodStart] = useState(initial.start), [periodEnd, setPeriodEnd] = useState(initial.end);
  const [report, setReport] = useState<any>(null), [rows, setRows] = useState<any[]>([]), [originalRows, setOriginalRows] = useState<any[]>([]), [history, setHistory] = useState<any[]>([]), [justification, setJustification] = useState(""), [message, setMessage] = useState("");
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const list = data.companies || []; setCompanies(list); if (list[0]) selectCompany(list[0].id); }); }, []);
  async function selectCompany(id: string) { setCompanyId(id); setReport(null); const response = await fetch(`/api/contracts?companyId=${encodeURIComponent(id)}`), data = await response.json(); const names = [...new Set((data.contracts || []).map((row: any) => row.supplierName).filter(Boolean))] as string[]; setSuppliersList(names); setSupplierName(names[0] || ""); }
  const [supplierContractsInfo, setSupplierContractsInfo] = useState<{ contracts: any[]; measuredApprovedCents: number }>({ contracts: [], measuredApprovedCents: 0 });
  const isApproved = history.some((h: any) => h.fieldName === "approval_status" && h.newValue === "APROVADO");
  async function approveMeasurement() {
    if (!report) return;
    setMessage("Aprovando mediÃ§Ã£o...");
    const r = await fetch("/api/appropriation-adjustments", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, scope: "measurement", referenceMonth, periodStart, periodEnd, supplierName, justification: justification.trim() || "MediÃ§Ã£o conferida e aprovada oficialmente.", changes: [{ itemId: "report", fieldName: "approval_status", oldValue: "PENDENTE", newValue: "APROVADO" }] }) });
    if (!r.ok) return setMessage("Erro ao aprovar mediÃ§Ã£o.");
    await generateReport();
    setMessage("MediÃ§Ã£o APROVADA! Novas geraÃ§Ãµes exigem justificativa.");
  }
  async function regenerateWithJustification() {
    if (justification.trim().length < 5) return setMessage("MediÃ§Ã£o APROVADA. Informe a justificativa (mÃ­n. 5 letras) para gerar novamente.");
    await fetch("/api/appropriation-adjustments", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, scope: "measurement", referenceMonth, periodStart, periodEnd, supplierName, justification: justification.trim(), changes: [{ itemId: "report", fieldName: "approval_status", oldValue: "APROVADO", newValue: "REABERTO" }] }) });
    await generateReport();
    setMessage("MediÃ§Ã£o gerada novamente com justificativa.");
  }
  async function generateReport() { setMessage("Gerando relatÃ³rio..."); const response = await fetch(`/api/measurement-report?companyId=${encodeURIComponent(companyId)}&supplierName=${encodeURIComponent(supplierName)}&referenceMonth=${referenceMonth}&periodStart=${periodStart}&periodEnd=${periodEnd}&_t=${Date.now()}`, { cache: "no-store" }), data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel gerar o relatÃ³rio."); setReport(data); setRows(data.items || []); setOriginalRows(JSON.parse(JSON.stringify(data.items || []))); setHistory(data.history || []); try { const [ctR, msR] = await Promise.all([fetch("/api/contracts?companyId=" + encodeURIComponent(companyId), { cache: "no-store" }), fetch("/api/measurements?companyId=" + encodeURIComponent(companyId), { cache: "no-store" })]); const ctJ = ctR.ok ? await ctR.json() : { contracts: [] }; const msJ = msR.ok ? await msR.json() : { measurements: [] }; const supN = supplierName.trim().toLowerCase(); setSupplierContractsInfo({ contracts: (ctJ.contracts || []).filter((x: any) => String(x.supplierName || "").trim().toLowerCase() === supN), measuredApprovedCents: (msJ.measurements || []).filter((m: any) => m.status === "approved" && String(m.supplierName || "").trim().toLowerCase() === supN).reduce((a: number, m: any) => a + Number(m.amountCents || 0), 0) }); } catch {} setJustification(""); setMessage(""); }
  function updateRow(id: string, field: string, value: string) { setRows((current) => current.map((row) => { if (row.id !== id) return row; const centsFields = ["monthlyCents","measuredCents","mobilizationCents","demobilizationCents","reimbursementCents","discountCents","mobDesmobCents","operatorMonthlyCents","operatorMeasuredCents"]; const converted: any = centsFields.includes(field) ? Math.round(Number(value || 0) * 100) : field === "workedDays" ? Number(value || 0) : value; const next = field === "mobDesmobCents" ? { ...row, mobilizationCents: converted, demobilizationCents: 0 } : { ...row, [field]: converted }; if (field === "workedDays") { const days = Number(converted || 0); const eqMonthly = Number(next.equipmentMonthlyCents || next.monthlyCents || 0); const opMonthly = Number(next.operatorMonthlyCents || 0); next.equipmentMeasuredCents = days >= 30 ? eqMonthly : Math.min(eqMonthly, Math.round((eqMonthly * days) / 30)); next.operatorMeasuredCents = days >= 30 ? opMonthly : Math.min(opMonthly, Math.round((opMonthly * days) / 30)); next.measuredCents = next.equipmentMeasuredCents + next.operatorMeasuredCents; } if (field === "operatorMonthlyCents" || field === "operatorMeasuredCents") { next.monthlyCents = Number(next.equipmentMonthlyCents || 0) + Number(next.operatorMonthlyCents || 0); next.measuredCents = Number(next.equipmentMeasuredCents || 0) + Number(next.operatorMeasuredCents || 0); } next.totalCents = Number(next.measuredCents || 0) + Number(next.mobilizationCents || 0) + Number(next.demobilizationCents || 0) + Number(next.reimbursementCents || 0) - Number(next.discountCents || 0); return next; })); }
  const number = (cents = 0) => (Number(cents) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const totals = rows.reduce((sum, row) => ({ measured: sum.measured + row.measuredCents, mob: sum.mob + row.mobilizationCents + row.demobilizationCents, reimbursement: sum.reimbursement + row.reimbursementCents, discount: sum.discount + row.discountCents, total: sum.total + row.totalCents }), { measured: 0, mob: 0, reimbursement: 0, discount: 0, total: 0 });
  const auditFields: Record<string,string> = { monthlyCents:"PreÃ§o unitÃ¡rio", operatorMonthlyCents:"PreÃ§o unitÃ¡rio (MÃ£o de obra)", workedDays:"Dias trabalhados", measuredCents:"Valor medido", operatorMeasuredCents:"Valor medido (MÃ£o de obra)", mobilizationCents:"MobilizaÃ§Ã£o", demobilizationCents:"DesmobilizaÃ§Ã£o", reimbursementCents:"Reembolso", discountCents:"Desconto", observation:"ObservaÃ§Ã£o" };
  async function saveCorrections() {
    const changes: any[] = [];
    for (const row of rows) { const previous = originalRows.find((item) => item.id === row.id); if (!previous) continue; for (const fieldName of Object.keys(auditFields)) if (String(previous[fieldName] ?? "") !== String(row[fieldName] ?? "")) changes.push({ itemId: row.id, equipmentId: row.equipmentId, fieldName, oldValue: previous[fieldName] ?? "", newValue: row[fieldName] ?? "" }); }
    if (!changes.length) return setMessage("Nenhuma correÃ§Ã£o foi identificada.");
    if (justification.trim().length < 5) return setMessage("Informe a justificativa da correÃ§Ã£o para a auditoria.");
    setMessage("Salvando correÃ§Ã£o e histÃ³rico...");
    const response = await fetch("/api/appropriation-adjustments", { method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({ companyId, scope:"measurement", referenceMonth, periodStart, periodEnd, supplierName, justification, changes }) });
    const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar a correÃ§Ã£o.");
    await generateReport(); setMessage(`CorreÃ§Ã£o salva. ${data.saved} campo(s) registrado(s) no histÃ³rico de auditoria.`);
  }
  const auditValue = (field:string,value:any) => field === "observation" ? (value || "â€”") : field === "workedDays" ? String(value || 0) : number(Number(value || 0));
  async function printReport() { try { await fetch("/api/appropriation-adjustments", { method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({ companyId, scope:"measurement", referenceMonth, periodStart, periodEnd, supplierName, justification:"RelatÃ³rio de mediÃ§Ã£o impresso/emitido", changes:[{ itemId:"report", fieldName:"print_status", oldValue:"nao_impresso", newValue:"impresso" }] }) }); await generateReport(); } catch {} document.body.classList.add("printing-measurement"); const cleanup = () => document.body.classList.remove("printing-measurement"); window.addEventListener("afterprint", cleanup, { once: true }); window.print(); setTimeout(cleanup, 1200); }
  return <section className="panel overflow-hidden"><div className="panel-head"><div><h3>RelatÃ³rio de mediÃ§Ã£o por locadora</h3><p>FaÃ§a os ajustes finais e emita no padrÃ£o oficial SEPCO1.</p></div></div><div className="grid gap-3 p-5 md:grid-cols-3 xl:grid-cols-6"><FuelField label="Empresa"><select className="input mt-1" value={companyId} onChange={(e) => selectCompany(e.target.value)}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField><FuelField label="Locador / fornecedor"><select className="input mt-1" value={supplierName} onChange={(e) => setSupplierName(e.target.value)}>{suppliersList.map((name) => <option key={name}>{name}</option>)}</select></FuelField><FuelField label="CompetÃªncia"><input type="month" className="input mt-1" value={referenceMonth} onChange={(e) => { const value=e.target.value,p=periodFor(value); setReferenceMonth(value); setPeriodStart(p.start); setPeriodEnd(p.end); }}/></FuelField><FuelField label="PerÃ­odo inicial"><input type="date" className="input mt-1" value={periodStart} onChange={(e) => setPeriodStart(e.target.value)}/></FuelField><FuelField label="PerÃ­odo final"><input type="date" className="input mt-1" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)}/></FuelField><div className="flex items-end"><button onClick={() => isApproved ? setMessage("MediÃ§Ã£o APROVADA. Informe a justificativa abaixo para gerar novamente.") : generateReport()} className="btn-primary w-full justify-center"><BarChart3 size={17}/>{isApproved ? "Aprovado" : "Gerar"}</button></div></div>{message && <div className="px-5 pb-4 text-sm font-semibold text-blue-800">{message}</div>}{report && <div className="measurement-print p-5"><div className="overflow-x-auto"><table className="measurement-table"><thead><tr className="print-repeat-banner"><th colSpan={12} className="print-banner-cell"><div className="measurement-title">RELATÃ“RIO DE MEDIÃ‡ÃƒO - {report.supplier.name}</div><div className="measurement-header"><div><div><strong>FORNECEDOR</strong> &nbsp; {report.supplier.name}</div><div><strong>CNPJ_Medicao</strong> &nbsp; {report.supplier.taxId || "NÃ£o informado"}</div><div><strong>PerÃ­odo:</strong> &nbsp; De {periodStart.split("-").reverse().join("/")} atÃ© {periodEnd.split("-").reverse().join("/")}</div></div><img src="/assets/sepco1-logo-template.png" alt="SEPCO1 SEPCO1 ConstruÃ§Ãµes do Brasil Ltda"/></div></th></tr><tr className="measurement-cols"><th>ITEM</th><th>TIPO EQUIPAMENTO</th><th>ID</th><th>PLACA</th><th>PREÃ‡O UNITÃRIO</th><th>DIAS TRAB</th><th>VALOR MEDIDO</th><th>MOB/DESMOB</th><th>REEMBOLSO</th><th>DESCONTO</th><th>TOTAL</th><th>OBSERVAÃ‡ÃƒO</th></tr></thead><tbody>{rows.map((row, index) => { const hasOp = Number(row.operatorMonthlyCents || 0) > 0 || Number(row.operatorMeasuredCents || 0) > 0; const opMonthly = Number(row.operatorMonthlyCents || 0); const opMeasured = Number(row.operatorMeasuredCents || 0); const eqMonthly = hasOp ? Math.max(0, Number(row.monthlyCents || 0) - opMonthly) : Number(row.monthlyCents || 0); const eqMeasured = hasOp ? Math.max(0, Number(row.measuredCents || 0) - opMeasured) : Number(row.measuredCents || 0); const eqTotal = hasOp ? Math.max(0, Number(row.totalCents || 0) - opMeasured) : Number(row.totalCents || 0); return [<tr key={row.id}><td>{index+1}</td><td>{row.description}</td><td>{row.fleetNumber}</td><td>{row.plate || "â€”"}</td><td><input value={number(eqMonthly)} onChange={(e) => { const v = Number(e.target.value.replace(/\./g,"").replace(",",".") || 0); updateRow(row.id,"monthlyCents",String(v + opMonthly)); }}/></td><td><input value={row.workedDays} onChange={(e) => updateRow(row.id,"workedDays",e.target.value)}/></td><td><input value={number(eqMeasured)} onChange={(e) => { const v = Number(e.target.value.replace(/\./g,"").replace(",",".") || 0); updateRow(row.id,"measuredCents",String(v + opMeasured)); }}/></td><td><input value={number(row.mobilizationCents + row.demobilizationCents)} onChange={(e) => updateRow(row.id,"mobDesmobCents",e.target.value.replace(/\./g,"").replace(",","."))}/></td><td><input value={number(row.reimbursementCents)} onChange={(e) => updateRow(row.id,"reimbursementCents",e.target.value.replace(/\./g,"").replace(",","."))}/></td><td><input value={number(row.discountCents)} onChange={(e) => updateRow(row.id,"discountCents",e.target.value.replace(/\./g,"").replace(",","."))}/></td><td className="font-semibold">{number(eqTotal)}</td><td><input value={row.observation} onChange={(e) => updateRow(row.id,"observation",e.target.value)}/></td></tr>, hasOp && <tr key={`${row.id}-op`} className="bg-slate-50/70"><td></td><td>MÃƒO DE OBRA - {row.description}</td><td>{row.fleetNumber}</td><td>{row.plate || "â€”"}</td><td className="text-right">{number(opMonthly)}</td><td className="text-right">{row.workedDays}</td><td className="text-right">{number(opMeasured)}</td><td className="text-right">0,00</td><td className="text-right">0,00</td><td className="text-right">0,00</td><td className="font-semibold">{number(opMeasured)}</td><td>MÃ£o de obra / Operador</td></tr>]; })}</tbody><tfoot><tr><td></td><td colSpan={4}>Totais</td><td></td><td>{number(totals.measured)}</td><td>{number(totals.mob)}</td><td>{number(totals.reimbursement)}</td><td>{number(totals.discount)}</td><td>{number(totals.total)}</td><td></td></tr></tfoot></table></div><div className="measurement-total"><strong>VALOR A SER FATURADO</strong><strong>{number(totals.total)}</strong></div><div className="measurement-date">Emitido em {(() => { const d = new Date(); return `${d.toLocaleDateString("pt-BR")} Ã s ${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`; })()}</div><div className="measurement-print-footer">RelatÃ³rio de MediÃ§Ã£o â€” Emitido em {(() => { const d = new Date(); return `${d.toLocaleDateString("pt-BR")} Ã s ${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`; })()}</div>{(() => {
    const stageLogs = history.filter((h: any) => h.fieldName === "workflow_stage" || h.fieldName === "approval_status");
    const lastStage = stageLogs.length ? stageLogs[stageLogs.length - 1].newValue : (isApproved ? "ENCERRADA" : "GERADA");
    const globalContractCents = supplierContractsInfo.contracts.reduce((acc: number, x: any) => acc + Number(x.totalValueCents || 0), 0);
    const remainingAfterCurrentCents = Math.max(0, globalContractCents - supplierContractsInfo.measuredApprovedCents - (lastStage === "ENCERRADA" ? 0 : totals.total));
    const advanceStage = async (nextStage: string, extraNote: string, closeContract = false) => {
      setMessage("Registrando etapa: " + nextStage + "...");
      const pendingChanges: any[] = [];
      for (const row of rows) {
        const previous = originalRows.find((item) => item.id === row.id);
        if (!previous) continue;
        for (const fieldName of Object.keys(auditFields)) {
          if (String(previous[fieldName] ?? "") !== String(row[fieldName] ?? "")) {
            pendingChanges.push({ itemId: row.id, equipmentId: row.equipmentId, fieldName, oldValue: previous[fieldName] ?? "", newValue: row[fieldName] ?? "" });
          }
        }
      }
      pendingChanges.push({ itemId: "report", fieldName: "workflow_stage", oldValue: lastStage, newValue: nextStage });
      if (closeContract) pendingChanges.push({ itemId: "report", fieldName: "approval_status", oldValue: "PENDENTE", newValue: "APROVADO" });
      const r = await fetch("/api/appropriation-adjustments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          companyId, scope: "measurement", referenceMonth, periodStart, periodEnd, supplierName,
          justification: extraNote + (justification.trim() ? " | Obs: " + justification.trim() : ""),
          changes: pendingChanges,
        }),
      });
      if (!r.ok) return setMessage("Erro ao registrar etapa da medi??o.");
      if (closeContract && supplierContractsInfo.contracts[0]?.id) {
        await fetch("/api/measurements", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ contractId: supplierContractsInfo.contracts[0].id, referenceMonth, amountCents: totals.total, status: "approved" }),
        });
      }
      await generateReport();
      setMessage(closeContract ? "Medi??o ENCERRADA e abatida do Saldo Contratual com sucesso!" : "Etapa atualizada para: " + nextStage);
    };
    return (
      <div className="mt-4 space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 print:hidden">
        <div className="grid gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs sm:grid-cols-4">
          <div><span className="text-slate-500">Valor Global do Contrato</span><div className="text-sm font-extrabold text-slate-900">{money(globalContractCents)}</div></div>
          <div><span className="text-slate-500">Total J? Medido (Encerrado)</span><div className="text-sm font-extrabold text-blue-700">{money(supplierContractsInfo.measuredApprovedCents)}</div></div>
          <div><span className="text-slate-500">Medi??o Atual</span><div className="text-sm font-extrabold text-amber-700">{money(totals.total)}</div></div>
          <div><span className="text-slate-500">Saldo Restante do Contrato</span><div className="text-sm font-extrabold text-emerald-700">{money(remainingAfterCurrentCents)}</div></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-2 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-800">Etapa Atual: {lastStage}</span>
            <span className="font-semibold text-slate-700">Impress?o: {history.some((h: any) => h.fieldName === "print_status") ? "J? IMPRESSO" : "N?O IMPRESSO"}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(lastStage === "GERADA" || lastStage === "EM_NEGOCIACAO") && (
              <button type="button" onClick={() => advanceStage("APROVADA_INTERNA", "Aprova??o interna realizada" + (signedAttachmentName ? " (Anexo: " + signedAttachmentName + ")" : ""))} className="btn-primary text-xs"><CheckCircle2 size={15}/>1. Aprova??o Interna + Anexo</button>
            )}
            {lastStage === "APROVADA_INTERNA" && (
              <button type="button" onClick={() => advanceStage("ENVIADA_LOCADOR", "Enviado ao locador" + (signedAttachmentName ? " com anexo: " + signedAttachmentName : ""))} className="btn-primary text-xs">2. Enviar ao Locador</button>
            )}
            {lastStage === "ENVIADA_LOCADOR" && (
              <>
                <button type="button" onClick={() => { if (!justification.trim()) return setMessage("Informe a justificativa do locador antes de colocar em negocia??o."); advanceStage("EM_NEGOCIACAO", "Locador n?o aprovou ? Em negocia??o"); }} className="btn-secondary text-xs">Locador N?o Aprovou (Negociar)</button>
                <button type="button" onClick={() => advanceStage("FATURAMENTO_AUTORIZADO", "Aprovada pelo locador ? Faturamento autorizado")} className="btn-primary text-xs"><CheckCircle2 size={15}/>3. Locador Aprovou ? Autorizar Faturamento</button>
              </>
            )}
            {lastStage === "FATURAMENTO_AUTORIZADO" && (
              <button type="button" onClick={() => { if (!fiscalInvoicesList.trim() || !internalInvoiceNumber.trim()) return setMessage("Informe as Faturas/NFs e o N? da Fatura Interna Fiscal."); advanceStage("ENCERRADA", "Faturas/NFs: " + fiscalInvoicesList + " | Modalidade: " + modalityCheck + " | Impostos: " + (taxesCheck || "Conferidos") + " | Fatura Interna: " + internalInvoiceNumber, true); }} className="btn-primary text-xs"><CheckCircle2 size={15}/>4. Emitir Fatura Interna e Encerrar (Abater Contrato)</button>
            )}
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div><label className="text-xs font-semibold text-slate-700">Anexo da Aprova??o Assinada (PDF/Arquivo)</label><input type="file" accept=".pdf,.png,.jpg,.jpeg" className="input mt-1 bg-white text-xs" onChange={(e) => setSignedAttachmentName(e.target.files?.[0]?.name || "")}/></div>
          <div><label className="text-xs font-semibold text-slate-700">M?ltiplas Faturas / Notas Fiscais do Locador</label><input className="input mt-1 bg-white text-xs" value={fiscalInvoicesList} onChange={(e) => setFiscalInvoicesList(e.target.value)} placeholder="Ex: NF 1042 (R$ 15.000), NF 1043 (R$ 8.500)..."/></div>
          <div><label className="text-xs font-semibold text-slate-700">Confer?ncia por Modalidade e Impostos</label><div className="mt-1 grid grid-cols-2 gap-2"><input className="input bg-white text-xs" value={modalityCheck} onChange={(e) => setModalityCheck(e.target.value)} placeholder="Modalidade"/><input className="input bg-white text-xs" value={taxesCheck} onChange={(e) => setTaxesCheck(e.target.value)} placeholder="Impostos (ISS, INSS, IRRF...)"/></div></div>
          <div><label className="text-xs font-semibold text-slate-700">N? Fatura Interna (Setor Fiscal)</label><input className="input mt-1 bg-white text-xs" value={internalInvoiceNumber} onChange={(e) => setInternalInvoiceNumber(e.target.value)} placeholder="Ex: FAT-INT-2026-0089"/></div>
        </div>
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <div><label className="text-xs font-semibold text-slate-700">Justificativa / Hist?rico de Negocia??o</label><textarea className="input mt-1 min-h-16 bg-white" value={justification} onChange={(e) => setJustification(e.target.value)} placeholder="Informe a justificativa para revis?o, negocia??o ou regera??o..."/></div>
          <div className="flex flex-col justify-end gap-2">
            {message && <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-900">{message}</div>}
            <button type="button" onClick={saveCorrections} className="btn-primary text-xs"><CheckCircle2 size={15}/>Salvar altera??es da planilha</button>
            {lastStage === "ENCERRADA" && (<button type="button" onClick={regenerateWithJustification} className="btn-secondary text-xs"><BarChart3 size={15}/>Reabrir / Gerar novamente com justificativa</button>)}
          </div>
        </div>
      </div>
    );
  })()}<div className="mt-4 flex justify-end print:hidden"><button onClick={printReport} className="btn-primary"><Printer size={17}/>Imprimir / Salvar PDF</button></div>{history.length>0&&<div className="mt-6 rounded-xl border border-slate-200 print:hidden"><div className="border-b border-slate-200 p-4"><h4 className="font-black">HistÃ³rico de correÃ§Ãµes para auditoria</h4><p className="text-sm text-slate-500">Registros permanentes da competÃªncia, com responsÃ¡vel e justificativa.</p></div><div className="overflow-x-auto"><table><thead><tr><th>Data e hora</th><th>ResponsÃ¡vel</th><th>Equipamento</th><th>Campo</th><th>Antes</th><th>Depois</th><th>Justificativa</th></tr></thead><tbody>{[...history].reverse().map((entry:any)=><tr key={entry.id}><td>{new Date(entry.createdAt).toLocaleString("pt-BR")}</td><td>{entry.createdByName}</td><td>{rows.find((row)=>row.id===entry.itemId)?.fleetNumber||entry.equipmentId||"â€”"}</td><td>{auditFields[entry.fieldName]||entry.fieldName}</td><td>{auditValue(entry.fieldName,entry.oldValue)}</td><td className="font-semibold">{auditValue(entry.fieldName,entry.newValue)}</td><td>{entry.justification}</td></tr>)}</tbody></table></div></div>}</div>}</section>;
}

type ReportSearchOption = { value: string; label: string; search?: string };

function ReportSearchSelect({ id, value, options, onChange, emptyLabel, placeholder = "Digite para pesquisar" }: { id: string; value: string; options: ReportSearchOption[]; onChange: (value: string) => void; emptyLabel: string; placeholder?: string }) {
  const selected = options.find((option) => option.value === value);
  const [query, setQuery] = useState(selected?.label || "");
  const [open, setOpen] = useState(false);
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
  const matches = options.filter((option) => normalize(`${option.label} ${option.search || ""}`).includes(normalize(query.trim()))).slice(0, 100);
  useEffect(() => { if (!open) setQuery(selected?.label || ""); }, [value, selected?.label, open]);
  return <div className="relative">
    <div className="flex gap-1"><input id={id} className="input mt-1" value={query} placeholder={placeholder} autoComplete="off" onFocus={() => setOpen(true)} onBlur={() => window.setTimeout(() => setOpen(false), 140)} onChange={(event) => { setQuery(event.target.value); setOpen(true); }}/>{value && <button type="button" className="btn-secondary mt-1 px-2" onMouseDown={(event) => event.preventDefault()} onClick={() => { onChange(""); setQuery(""); setOpen(false); }}>Ã—</button>}</div>
    {open && <div className="absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-xl"><button type="button" className="block w-full px-3 py-2 text-left text-sm hover:bg-blue-50" onMouseDown={(event) => event.preventDefault()} onClick={() => { onChange(""); setQuery(""); setOpen(false); }}>{emptyLabel}</button>{matches.map((option) => <button type="button" key={option.value} className="block w-full px-3 py-2 text-left text-sm hover:bg-blue-50" onMouseDown={(event) => event.preventDefault()} onClick={() => { onChange(option.value); setQuery(option.label); setOpen(false); }}>{option.label}</button>)}{!matches.length && <div className="px-3 py-2 text-sm text-slate-500">Nenhum cadastro encontrado.</div>}</div>}
  </div>;
}

function ReportsPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [from, setFrom] = useState("2026-10-21");
  const [to, setTo] = useState("2026-11-20");
  const [periodMode, setPeriodMode] = useState("21-20");
  const [referenceMonth, setReferenceMonth] = useState("2026-11");
  const [report, setReport] = useState("Gastos por fornecedor e notas pagas");
  const [dailyPartEntries, setDailyPartEntries] = useState<any[]>([]);
  const [dailyEquipmentFilter, setDailyEquipmentFilter] = useState("");
  const [dailyEquipmentTypeFilter, setDailyEquipmentTypeFilter] = useState("");
  const [reportEquipmentOptions, setReportEquipmentOptions] = useState<any[]>([]);
  const [productivityView, setProductivityView] = useState("type");
  const [productivityTypeFilter, setProductivityTypeFilter] = useState("");
  const [productivityEquipmentFilter, setProductivityEquipmentFilter] = useState("");
  const [dailyWorksiteFilter, setDailyWorksiteFilter] = useState("");
  const [registeredCostCenters, setRegisteredCostCenters] = useState<any[]>([]);
  const [supplierFilter, setSupplierFilter] = useState("");
  const [data, setData] = useState<any>(null);
  const [rows, setRows] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const money = (cents: any = 0) => (Number(cents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const dailyReadingTotal = (start: any, end: any): number | null => start == null || end == null || start === "" || end === "" ? null : Math.round((Number(end) - Number(start) + Number.EPSILON) * 100) / 100;
  const dailyReadingLabel = (value: number | null) => value == null ? "-" : value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  function applyPeriod(mode: string, month = referenceMonth) { setPeriodMode(mode); setReferenceMonth(month); setData(null); setRows([]); if (mode === "custom") return; const [year, number] = month.split("-").map(Number); if (mode === "calendar") { const last = new Date(Date.UTC(year, number, 0)).getUTCDate(); setFrom(`${month}-01`); setTo(`${month}-${String(last).padStart(2,"0")}`); } else { const previous = new Date(Date.UTC(year, number - 2, 21)); setFrom(previous.toISOString().slice(0,10)); setTo(`${month}-20`); } }
  const reportOptions = [
    ["Produtivo x Improdutivo", "VisÃ£o por tipo e equipamento; eficiÃªncia = trabalhado + Ã  disposiÃ§Ã£o; improdutivo = disposiÃ§Ã£o + manutenÃ§Ã£o"],
    ["ComposiÃ§Ã£o da frota", "Frota completa (Ativos e Desmobilizados separados) em Excel e PDF"],
  ["Estoque e consumo", "Entradas por NF (Atualizar estoque), saÃ­das por O.S. e saldo atual"],
    ["Dashboard mensal de frota", "Frota, locadores, custos e manutenÃ§Ã£o no perÃ­odo"],
    ["Painel mensal de gestÃ£o", "Resumo executivo bilÃ­ngue de custos e desempenho"],
    ["Gastos por fornecedor e notas pagas", "Notas fiscais pagas, parciais e pendentes"],
    ["Controle de pneus", "IdentificaÃ§Ã£o, DOT, condiÃ§Ã£o, estoque e descarte"],
    ["Controle de baterias", "Certificado, nota fiscal e aplicaÃ§Ã£o"],
    ["Custo de veÃ­culos", "LocaÃ§Ã£o, combustÃ­vel, serviÃ§os e manutenÃ§Ã£o"],
    ["Contrato x despesas", "Valor contratual, despesas vinculadas e saldo"],
    ["Partes Di\u00e1rias Lan\u00e7adas - Simplificado", "Resumo por data, equipamento, situa\u00e7\u00e3o e centro de custo"],
    ["Partes Di\u00e1rias Lan\u00e7adas - Anal\u00edtico", "Detalhamento com hor\u00edmetro, KM, O.S. e observa\u00e7\u00f5es"],
  ];
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((payload) => { const list = payload.companies || []; setCompanies(list); if (list[0]) setCompanyId(list[0].id); }).catch(() => setMessage("NÃ£o foi possÃ­vel carregar as empresas.")); }, []);
  useEffect(() => { if (!companyId) return; fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=centro_custo`).then((r) => r.json()).then((payload) => setRegisteredCostCenters((payload.records || []).filter((row: any) => row.active !== false))).catch(() => setRegisteredCostCenters([])); fetch(`/api/equipment?companyId=${encodeURIComponent(companyId)}&dailyList=1&consumer=reports`).then((r) => r.json()).then((payload) => setReportEquipmentOptions(payload.equipment || [])).catch(() => setReportEquipmentOptions([])); setSupplierFilter(""); }, [companyId]);
  function displayRows(payload: any, selected = report, entries = dailyPartEntries) {
  if (selected === "Estoque e consumo") {
    Promise.all([
      fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}`),
      fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`),
      fetch(`/api/products?companyId=${encodeURIComponent(companyId)}`)
    ]).then(async ([invRes, ordRes, prodRes]) => {
      const [invData, ordData, prodData] = await Promise.all([invRes.json(), ordRes.json(), prodRes.json()]);
      const invoicesList = invData.invoices || [];
      const ordersList = ordData.orders || [];
      const productsList = prodData.products || [];
      const invDetails = await Promise.all(invoicesList.filter((inv: any) => inv.stockUpdated).map(async (inv: any) => { const r = await fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(inv.id)}`); const d = await r.json(); return { inv, items: d.items || [] }; }));
      const ordDetails = await Promise.all(ordersList.map(async (o: any) => { const r = await fetch(`/api/maintenance/items?companyId=${encodeURIComponent(companyId)}&orderId=${encodeURIComponent(o.id)}`); const d = await r.json(); return { o, items: d.items || [] }; }));
      const stockMap = new Map<string, any>();
      const normKey = (pid: any, desc: any) => pid ? `id:${pid}` : `desc:${String(desc || "").trim().toLowerCase()}`;
      productsList.forEach((pr: any) => { stockMap.set(`id:${pr.id}`, { Produto: pr.name, Categoria: pr.category || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }); });
      invDetails.forEach(({ items }: any) => { items.forEach((it: any) => { if (!it.stockEntry) return; const k = normKey(it.productId, it.description); const cur = stockMap.get(k) || { Produto: it.description, Categoria: it.category || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }; cur.Entradas += Number(it.quantity || 0); stockMap.set(k, cur); }); });
      ordDetails.forEach(({ o, items }: any) => { items.forEach((it: any) => { const k = normKey(it.productId, it.productService); const cur = stockMap.get(k); if (!cur && !it.productId) return; const row = cur || { Produto: it.productService, Categoria: it.serviceClass || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }; row["SaÃ­das (O.S.)"] += Number(it.quantity || 0); row["Ãšltima O.S. / AplicaÃ§Ã£o"] = `O.S. ${o.orderNumber} (${o.fleetNumber || "Frota"})`; stockMap.set(k, row); }); });
      setRows([...stockMap.values()].filter((r) => r.Entradas > 0 || r["SaÃ­das (O.S.)"] > 0).map((r) => ({ ...r, Saldo: Number((r.Entradas - r["SaÃ­das (O.S.)"]).toFixed(2)), Entradas: Number(r.Entradas.toFixed(2)), "SaÃ­das (O.S.)": Number(r["SaÃ­das (O.S.)"].toFixed(2)) })));
    }).catch((e: any) => setMessage(e?.message || "Erro ao carregar estoque"));
    return [];
  }
    if (selected === "ComposiÃ§Ã£o da frota") { fetch(`/api/equipment?companyId=${encodeURIComponent(companyId)}`).then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error || "Erro"); setRows((d.equipment || []).map((eq: any, idx: number) => { const isDemob = eq.status === "demobilized" || Boolean(eq.departureDate); const obs: Record<string, string> = {}; String(eq.observation || "").split("|").forEach((pt: string) => { const [k, ...rest] = pt.split(":"); if (k && rest.length) obs[k.trim()] = rest.join(":").trim(); }); return { "SituaÃ§Ã£o": isDemob ? "DESMOBILIZADO" : "ATIVO", "Item": obs["Item"] || String(idx + 1), "Canteiro / Centro de Custo": eq.costCenter || eq.projectName || "â€”", "Placa": eq.plate || "â€”", "ID / Frota": eq.fleetNumber || "â€”", "Tipo Equipamento": eq.equipmentType || "â€”", "Marca": eq.brand || "â€”", "Modelo": eq.model || "â€”", "Ano": eq.manufactureYear || "â€”", "Tipo Frota": eq.ownershipType === "leased" ? "LOCADA" : "PRÃ“PRIA", "Motorista / Operador": eq.operatorName || "â€”", "FunÃ§Ã£o": obs["FunÃ§Ã£o"] || "â€”", "MatrÃ­cula": obs["MatrÃ­cula"] || "â€”", "Encarregado": obs["Encarregado"] || eq.supervisorName || "â€”", "Supervisor": obs["Supervisor"] || "â€”", "Frente de ServiÃ§o": eq.workFront || "â€”", "Disciplina": obs["Disciplina"] || "â€”", "Locador": eq.lessorName || eq.ownerName || "â€”", "Data Chegada": eq.arrivalDate || "â€”", "Data InÃ­cio": obs["Data InÃ­cio"] || eq.arrivalDate || "â€”", "Data Final": obs["Data Final"] || eq.departureDate || "â€”", "MÃªs InÃ­cio": obs["MÃªs InÃ­cio"] || "â€”", "Vlr. LocaÃ§Ã£o": money(eq.monthlyRentCents || 0), "Vlr. Mob/Desmob.": obs["Vlr. Mob/Desmob."] || "â€”", "Limite Hora MÃªs": obs["Limite Hora MÃªs"] || "â€”", "Dt. Prev. Desmob.": obs["Dt. Prev. Desmob."] || "â€”", "Dt. Desmob.": eq.departureDate || "â€”", "Reg. CNH": obs["Reg. CNH"] || "â€”", "Val. CNH": obs["Val. CNH"] || "â€”", "NÂº Contrato": eq.contractNumber || "â€”", "Tipo Faturamento": obs["Tipo Faturamento"] || "â€”", "ObservaÃ§Ã£o": obs["Obs."] || eq.observation || "â€”" }; })); }).catch((e: any) => setMessage(e?.message || "Erro")); return []; } if (selected.includes("Partes")) {
      const filtered = entries
        .filter((r: any) => !dailyEquipmentTypeFilter || r.equipmentType === dailyEquipmentTypeFilter)
        .filter((r: any) => !dailyEquipmentFilter || r.equipmentId === dailyEquipmentFilter)
        .filter((r: any) => !dailyWorksiteFilter || (r.costCenter || r.projectName || "") === dailyWorksiteFilter);
      const detailedRows = filtered.map((r: any) => ({
        Data: r.entryDate?.split("-").reverse().join("/"), Frota: r.fleetNumber, Placa: r.plate || "-",
        Equipamento: r.description, "Centro de custo": r.costCenter || r.projectName || "-", SituaÃ§Ã£o: r.status,
        "Total de partes lanÃ§adas no dia": filtered.filter((x: any) => x.entryDate === r.entryDate).length,
        "HorÃ­metro inicial": r.hourmeterStart ?? "-", "HorÃ­metro final": r.hourmeterEnd ?? "-",
        "Total horÃ­metro": dailyReadingTotal(r.hourmeterStart, r.hourmeterEnd) == null ? "-" : dailyReadingLabel(dailyReadingTotal(r.hourmeterStart, r.hourmeterEnd)),
        "KM inicial": r.kilometerStart ?? "-", "KM final": r.kilometerEnd ?? "-",
        "Total KM": dailyReadingTotal(r.kilometerStart, r.kilometerEnd) == null ? "-" : dailyReadingLabel(dailyReadingTotal(r.kilometerStart, r.kilometerEnd)),
        "NÂº O.S.": r.maintenanceOrderNumber || "-", ObservaÃ§Ã£o: r.observation || "-",
      }));
      if (!selected.includes("Simplificado")) return detailedRows;
      const dates: string[] = [];
      const cursor = new Date(`${from}T00:00:00Z`), last = new Date(`${to}T00:00:00Z`);
      while (cursor <= last) { dates.push(cursor.toISOString().slice(0, 10)); cursor.setUTCDate(cursor.getUTCDate() + 1); }
      const format = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}/${date.slice(2, 4)}`;
      const dayLabels = dates.map(format), grouped = new Map<string, Record<string, any>>();
      for (const item of filtered) {
        const worksite = item.costCenter || item.projectName || "";
        const id = item.equipmentId || `${item.fleetNumber || ""}:${item.plate || ""}`;
        const key = `${worksite}\u0000${id}`;
        if (!grouped.has(key)) {
          const row: Record<string, any> = { Canteiro: worksite, "Equipto ID-PLACA": `${item.fleetNumber || ""} / ${item.plate || "-"}` };
          for (const label of dayLabels) row[label] = "";
          row.TOTAL = 0; grouped.set(key, row);
        }
        const row = grouped.get(key)!;
        const status = String(item.status || "").trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const shortStatus = /^(AB|ABONO)/.test(status) ? "AB" : /^(T|TRABALHANDO)/.test(status) ? "T" : /^(D|A DISPOSICAO|DISPOSICAO)/.test(status) ? "D" : /^(M|MANUTENCAO)/.test(status) ? "M" : status;
        row[format(item.entryDate)] = shortStatus;
      }
      return [...grouped.values()].map((row) => { row.TOTAL = dayLabels.filter((label) => row[label] !== "").length; return row; })
        .sort((a, b) => String(a.Canteiro).localeCompare(String(b.Canteiro), "pt-BR", { numeric: true, sensitivity: "base" }) || String(a["Equipto ID-PLACA"]).localeCompare(String(b["Equipto ID-PLACA"]), "pt-BR", { numeric: true, sensitivity: "base" }));
    }
    if (selected === "Produtivo x Improdutivo") {
      if (productivityView === "type") return (payload.productivityByType || []).filter((r: any) => !productivityTypeFilter || r.equipmentType === productivityTypeFilter).map((r: any, index: number) => ({ VisÃ£o: "Por tipo de equipamento", Ranking: index + 1, "Tipo de equipamento": r.equipmentType, Equipamento: "Todos", Trabalhado: r.worked, "Ã€ disposiÃ§Ã£o": r.idle, ManutenÃ§Ã£o: r.maintenance, Abono: r.allowance, Improdutivo: r.unproductive, "EficiÃªncia": r.worked + r.idle, Total: r.total, "% EficiÃªncia": `${(((r.worked + r.idle) / Math.max(1, r.total)) * 100).toFixed(1)}%`, "% Improdutivo": `${(r.unproductiveRate * 100).toFixed(1)}%` }));
      return (payload.productivityByEquipment || []).filter((r: any) => (!productivityTypeFilter || r.equipmentType === productivityTypeFilter) && (!productivityEquipmentFilter || r.equipmentId === productivityEquipmentFilter)).map((r: any, index: number) => ({ VisÃ£o: "Por equipamento", Ranking: index + 1, "Tipo de equipamento": r.equipmentType, "ID / placa": `${r.fleetNumber} / ${r.plate || "-"}`, Equipamento: r.description, Trabalhado: r.worked, "Ã€ disposiÃ§Ã£o": r.idle, ManutenÃ§Ã£o: r.maintenance, Abono: r.allowance, Improdutivo: r.unproductive, "EficiÃªncia": r.efficiencyDays, Total: r.total, "% EficiÃªncia": `${(r.efficiency * 100).toFixed(1)}%`, "% Improdutivo": `${(r.unproductiveRate * 100).toFixed(1)}%` }));
    }
    if (selected === "Dashboard mensal de frota") return [];
    if (selected === "Painel mensal de gestÃ£o") return [];
    if (selected === "Gastos por fornecedor e notas pagas") return (payload.invoiceDetails || []).filter((r: any) => !supplierFilter || r.supplierId === supplierFilter).map((r: any) => ({ Fornecedor: r.supplierName, "Nota fiscal": r.invoiceNumber, EmissÃ£o: r.issueDate, Vencimento: r.dueDate || "-", "Centro de custo": r.costCenter, "Valor da NF": money(r.totalCents), Pago: money(r.paidCents), "A pagar": money(Math.max(r.payableCents || 0, r.totalCents - r.paidCents)), SituaÃ§Ã£o: r.paymentStatus }));
    if (selected === "Controle de pneus") return (payload.tires || []).map((r: any) => ({ "O.S.": r.orderNumber, Data: r.date, Frota: r.fleetNumber, Placa: r.plate, "Pneu anterior": r.previousIdentification || "â€”", "Pneu atual": r.currentIdentification || "â€”", DOT: r.dot || "â€”", CondiÃ§Ã£o: r.condition || "â€”", Destino: r.destination || "â€”", Fornecedor: r.supplier || "â€”", Valor: money(r.valueCents) }));
    if (selected === "Controle de baterias") return (payload.batteries || []).map((r: any) => ({ "O.S.": r.orderNumber, Data: r.date, Frota: r.fleetNumber, Placa: r.plate, Certificado: r.certificate || "â€”", "Nota fiscal": r.invoice || "â€”", Fornecedor: r.supplier || "â€”", Valor: money(r.valueCents), ObservaÃ§Ã£o: r.observation || "â€”" }));
    if (selected === "Custo de veÃ­culos") return (payload.vehicleCosts || []).map((r: any) => ({ Frota: r.fleetNumber, Placa: r.plate || "â€”", Equipamento: r.description, LocaÃ§Ã£o: money(r.rentCents), CombustÃ­vel: money(r.fuelCents), "ServiÃ§os rÃ¡pidos": money(r.quickCents), "ManutenÃ§Ã£o direta": money(r.directMaintenanceCents), Total: money(r.totalCents) }));
    return (payload.contractExpenses || []).map((r: any) => ({ Contrato: r.contractNumber, Objeto: r.contractObject, Locador: r.supplierName || "â€”", Obra: r.projectName || "â€”", "Valor contratual": money(r.contractCents), Despesas: money(r.expenseCents), Saldo: money(r.balanceCents) }));
  }
  useEffect(() => { if (report.includes("Partes") && dailyPartEntries.length) setRows(displayRows({}, report)); }, [dailyPartEntries, dailyEquipmentFilter, dailyEquipmentTypeFilter, dailyWorksiteFilter, report]);
  useEffect(() => { if (report === "Gastos por fornecedor e notas pagas" && data) setRows(displayRows(data, report)); }, [supplierFilter, data, report]);
  useEffect(() => { if (report === "Produtivo x Improdutivo" && data) setRows(displayRows(data, report)); }, [data, report, productivityView, productivityTypeFilter, productivityEquipmentFilter]);
  async function generate(selected = report) { if (!companyId) return setMessage("Selecione uma empresa."); setLoading(true); setMessage(""); try { if (selected.includes("Partes")) { const response = await fetch(`/api/daily-parts?companyId=${encodeURIComponent(companyId)}&from=${from}&to=${to}`); const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "NÃ£o foi possÃ­vel gerar o relatÃ³rio de Partes DiÃ¡rias."); const entries = payload.entries || []; setDailyPartEntries(entries); setRows(displayRows({}, selected, entries)); return; } const response = await fetch(`/api/reports?companyId=${encodeURIComponent(companyId)}&from=${from}&to=${to}`); const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "NÃ£o foi possÃ­vel gerar o relatÃ³rio."); setData(payload); setRows(displayRows(payload, selected)); } catch (error: any) { setRows([]); setMessage(error.message || "NÃ£o foi possÃ­vel gerar o relatÃ³rio."); } finally { setLoading(false); } }
  function printSelectedReport() { if (report === "ComposiÃ§Ã£o da frota" && rows.length) { const ativos = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"), cols = ["Item","Canteiro / Centro de Custo","Placa","ID / Frota","Tipo Equipamento","Marca","Modelo","Ano","Tipo Frota","Motorista / Operador","FunÃ§Ã£o","Encarregado","Frente de ServiÃ§o","Locador","Data Chegada","Dt. Desmob.","Vlr. LocaÃ§Ã£o","NÂº Contrato"], companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1", logo = `${window.location.origin}/assets/sepco1-logo-template.png`, mk = (t: string, rs: any[]) => `<h2>${t} (${rs.length})</h2><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rs.map(r=>`<tr>${cols.map(c=>`<td>${r[c]||"â€”"}</td>`).join("")}</tr>`).join("")}</tbody></table>`, w = window.open("", "_blank", "width=1200,height=800"); if (w) { w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>COMPOSIÃ‡ÃƒO DA FROTA</title><style>@page{size:A4 landscape;margin:8mm}body{font-family:Arial,sans-serif;font-size:9px;margin:0}header{height:56px;display:flex;align-items:center;justify-content:center;position:relative;border-bottom:1px solid #555;margin-bottom:8px}header img{position:absolute;left:0;top:4px;width:120px;height:44px;object-fit:contain}h1{font-size:16px;margin:0}h2{font-size:12px;margin:14px 0 4px;color:#0b1930}table{width:100%;border-collapse:collapse}th,td{border:1px solid #64748b;padding:3px 4px;text-align:left}th{background:#f1f5f9}</style></head><body><header><img src="${logo}"><h1>COMPOSIÃ‡ÃƒO DA FROTA</h1></header><div>${companyName} Â· EmissÃ£o: ${new Date().toLocaleDateString("pt-BR")} Â· Total: ${rows.length} (Ativos: ${ativos.length} | Desmobilizados: ${desmob.length})</div>${mk("1. EQUIPAMENTOS ATIVOS", ativos)}${mk("2. EQUIPAMENTOS DESMOBILIZADOS", desmob)}<script>window.onload=()=>{window.print();window.onafterprint=()=>window.close()}</script></body></html>`); w.document.close(); return; } } if (report === "ComposiÃ§Ã£o da frota" && rows.length) { const ativos = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"), cols = ["Item","Canteiro / Centro de Custo","Placa","ID / Frota","Tipo Equipamento","Marca","Modelo","Ano","Tipo Frota","Motorista / Operador","FunÃ§Ã£o","Encarregado","Frente de ServiÃ§o","Locador","Data Chegada","Dt. Desmob.","Vlr. LocaÃ§Ã£o","NÂº Contrato"], companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1", logo = `${window.location.origin}/assets/sepco1-logo-template.png`, mk = (t: string, rs: any[]) => `<h2>${t} (${rs.length})</h2><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rs.map(r=>`<tr>${cols.map(c=>`<td>${r[c]||"â€”"}</td>`).join("")}</tr>`).join("")}</tbody></table>`, w = window.open("", "_blank", "width=1200,height=800"); if (w) { w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>COMPOSIÃ‡ÃƒO DA FROTA</title><style>@page{size:A4 landscape;margin:8mm}body{font-family:Arial,sans-serif;font-size:9px;margin:0}header{height:56px;display:flex;align-items:center;justify-content:center;position:relative;border-bottom:1px solid #555;margin-bottom:8px}header img{position:absolute;left:0;top:4px;width:120px;height:44px;object-fit:contain}h1{font-size:16px;margin:0}h2{font-size:12px;margin:14px 0 4px;color:#0b1930}table{width:100%;border-collapse:collapse}th,td{border:1px solid #64748b;padding:3px 4px;text-align:left}th{background:#f1f5f9}</style></head><body><header><img src="${logo}"><h1>COMPOSIÃ‡ÃƒO DA FROTA</h1></header><div>${companyName} Â· EmissÃ£o: ${new Date().toLocaleDateString("pt-BR")} Â· Total: ${rows.length} (Ativos: ${ativos.length} | Desmobilizados: ${desmob.length})</div>${mk("1. EQUIPAMENTOS ATIVOS", ativos)}${mk("2. EQUIPAMENTOS DESMOBILIZADOS", desmob)}<script>window.onload=()=>{window.print();window.onafterprint=()=>window.close()}</script></body></html>`); w.document.close(); return; } }
    if (report.includes("Partes") && report.includes("Simplificado") && rows.length) {
      const headers = Object.keys(rows[0]);
      const escapeHtml = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
      const companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1";
      const logo = `${window.location.origin}/assets/sepco1-logo-template.png`;
      const tableHead = headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("");
      const tableRows = rows.map((record) => `<tr>${headers.map((header) => `<td>${escapeHtml(record[header] ?? "")}</td>`).join("")}</tr>`).join("");
      const printWindow = window.open("", "_blank", "width=1200,height=800");
      if (!printWindow) return setMessage("Permita a abertura da janela para imprimir o relatÃ³rio.");
      printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>LANÃ‡AMENTO DE PARTE DIÃRIA</title><style>@page{size:A4 landscape;margin:10mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#111;margin:0}header{height:62px;display:flex;align-items:center;justify-content:center;position:relative;border-bottom:1px solid #555;margin-bottom:8px}header img{position:absolute;left:0;top:5px;width:130px;height:48px;object-fit:contain}h1{font-size:16px;margin:0;text-align:center}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:9px}th,td{border:1px solid #555;padding:4px 3px;text-align:center;overflow-wrap:anywhere}th{font-weight:bold;background:#eee}th:first-child,td:first-child{text-align:left;width:18%}th:nth-child(2),td:nth-child(2){text-align:left;width:18%}th:last-child,td:last-child{width:6%;font-weight:bold}thead{display:table-header-group}tr{break-inside:avoid}footer{margin-top:5px;font-size:9px;color:#444}</style></head><body><header><img src="${logo}" alt="SEPCO1"><h1>LANÃ‡AMENTO DE PARTE DIÃRIA</h1></header><table><thead><tr>${tableHead}</tr></thead><tbody>${tableRows}</tbody></table><footer>${escapeHtml(companyName)} â€¢ PerÃ­odo: ${escapeHtml(from.split("-").reverse().join("/"))} a ${escapeHtml(to.split("-").reverse().join("/"))}</footer><script>window.onload=()=>{window.print();window.onafterprint=()=>window.close()}</script></body></html>`);
      printWindow.document.close();
      return;
    }
    document.body.classList.add("printing-measurement"); const cleanup = () => document.body.classList.remove("printing-measurement"); window.addEventListener("afterprint", cleanup, { once: true }); window.print(); setTimeout(cleanup, 1000);
  }
  function selectReport(name: string) { setReport(name); if (name.includes("Partes")) { setRows([]); setDailyPartEntries([]); return; } if (data) setRows(displayRows(data, name)); setProductivityEquipmentFilter(""); setProductivityTypeFilter(""); setProductivityView("type"); }
  async function exportExcel() { if (report === "ComposiÃ§Ã£o da frota" && rows.length) { const ExcelJS = (await import("exceljs")).default, wb = new ExcelJS.Workbook(), companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1", ativos = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"); for (const [sName, sTitle, list] of [["01_ATIVOS","COMPOSIÃ‡ÃƒO DA FROTA â€” ATIVOS",ativos],["02_DESMOBILIZADOS","COMPOSIÃ‡ÃƒO DA FROTA â€” DESMOBILIZADOS",desmob]] as any) { const ws = wb.addWorksheet(sName, { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } }), hs = Object.keys(rows[0]).filter(k => k !== "SituaÃ§Ã£o"); ws.columns = hs.map(h => ({ key: h, width: Math.min(32, Math.max(12, h.length + 3)) })); ws.getCell("A1").value = sTitle; ws.getCell("A2").value = `${companyName} Â· Total: ${list.length}`; ws.getCell("A1").font = { bold: true, size: 14, color: { argb: "FF0B3B70" } }; const hr = ws.getRow(4); hr.values = hs; hr.eachCell(c => { c.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 9 }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0B3B70" } }; }); list.forEach((rec: any) => ws.addRow(hs.map(h => rec[h] ?? ""))); if (!list.length) ws.addRow(["Nenhum equipamento nesta situaÃ§Ã£o."]); } const buf = await wb.xlsx.writeBuffer(), blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "Composicao_da_Frota.xlsx"; a.click(); return; } if (report === "ComposiÃ§Ã£o da frota" && rows.length) { const ExcelJS = (await import("exceljs")).default, wb = new ExcelJS.Workbook(), companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1", ativos = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = rows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"); for (const [sName, sTitle, list] of [["01_ATIVOS","COMPOSIÃ‡ÃƒO DA FROTA â€” ATIVOS",ativos],["02_DESMOBILIZADOS","COMPOSIÃ‡ÃƒO DA FROTA â€” DESMOBILIZADOS",desmob]] as any) { const ws = wb.addWorksheet(sName, { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } }), hs = Object.keys(rows[0]).filter(k => k !== "SituaÃ§Ã£o"); ws.columns = hs.map(h => ({ key: h, width: Math.min(32, Math.max(12, h.length + 3)) })); ws.getCell("A1").value = sTitle; ws.getCell("A2").value = `${companyName} Â· Total: ${list.length}`; ws.getCell("A1").font = { bold: true, size: 14, color: { argb: "FF0B3B70" } }; const hr = ws.getRow(4); hr.values = hs; hr.eachCell(c => { c.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 9 }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0B3B70" } }; }); list.forEach((rec: any) => ws.addRow(hs.map(h => rec[h] ?? ""))); if (!list.length) ws.addRow(["Nenhum equipamento nesta situaÃ§Ã£o."]); } const buf = await wb.xlsx.writeBuffer(), blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "Composicao_da_Frota.xlsx"; a.click(); return; }
    if ((report === "Dashboard mensal de frota" || report === "Painel mensal de gestÃ£o") && data) {
      try {
        
        const workbook = new ExcelJS.Workbook(); workbook.creator = "Frota One | SEPCO1";
        const companyName = companies.find((row: any) => row.id === companyId)?.tradeName || "SEPCO1";
        const periodLabel = `${from.split("-").reverse().join("/")} a ${to.split("-").reverse().join("/")}`;
        const summary = data.summary || {}, cents = (value: any) => Number(value || 0) / 100;
        const costs = [
          { Grupo: "LocaÃ§Ã£o", Valor: cents(summary.rentCents) }, { Grupo: "Abastecimento", Valor: cents(summary.fuelCents) },
          { Grupo: "ManutenÃ§Ã£o direta", Valor: cents(summary.directMaintenanceCents) }, { Grupo: "ServiÃ§os rÃ¡pidos", Valor: cents(summary.quickCompanyCents) },
          { Grupo: "Total", Valor: cents(summary.totalCompanyCostCents) },
        ];
        const operations = (data.productivityByEquipment || []).map((row: any) => ({
          Tipo: row.equipmentType || "NÃ£o informado", Frota: row.fleetNumber, Placa: row.plate || "-", Equipamento: row.description || "-",
          Trabalhado: row.worked, "Ã€ disposiÃ§Ã£o": row.idle, ManutenÃ§Ã£o: row.maintenance, Abono: row.allowance,
          Improdutivo: row.unproductive, EficiÃªncia: row.efficiencyDays, Total: row.total,
          "% EficiÃªncia": row.efficiency, "% Produtivo": row.productiveRate, "% Improdutivo": row.unproductiveRate,
        }));
        const vehicleRows = (data.vehicleCosts || []).map((row: any) => ({
          Frota: row.fleetNumber, Placa: row.plate || "-", Tipo: row.equipmentType || "NÃ£o informado", Equipamento: row.description || "-",
          LocaÃ§Ã£o: cents(row.rentCents), Abastecimento: cents(row.fuelCents), "ServiÃ§os rÃ¡pidos": cents(row.quickCents),
          "ManutenÃ§Ã£o direta": cents(row.directMaintenanceCents), "Custo total": cents(row.totalCents),
        }));
        const camioneteRows = vehicleRows.filter((row: any) => /caminh|camionete|cam\b|truck|pick.?up/i.test(`${row.Tipo} ${row.Equipamento}`));
        const summaryRows = [
          { Indicador: "Equipamentos cadastrados", Valor: summary.equipmentTotal || 0, Unidade: "equipamentos" },
          { Indicador: "Equipamentos ativos", Valor: summary.activeEquipment || 0, Unidade: "equipamentos" },
          { Indicador: "Desmobilizados", Valor: summary.demobilizedEquipment || 0, Unidade: "equipamentos" },
          { Indicador: "Produtividade", Valor: Number(summary.worked || 0) / Math.max(1, Number(summary.worked || 0) + Number(summary.idle || 0) + Number(summary.maintenance || 0)), Unidade: "%" },
          { Indicador: "EficiÃªncia", Valor: Number(summary.efficiency || 0), Unidade: "%" },
          { Indicador: "EficiÃªncia entre 91% e 100%", Valor: data.monthlyPanel?.efficiency91to100 || 0, Unidade: "equipamentos" },
          { Indicador: "Custo total da empresa", Valor: cents(summary.totalCompanyCostCents), Unidade: "R$" },
        ];
        const maintenanceRows = (data.maintenanceEntries || []).map((row: any) => ({ Data: row.date || "", "NÂº O.S.": row.orderNumber || "", Frota: row.fleetNumber || "", Placa: row.plate || "", Equipamento: row.equipment || "-", ServiÃ§o: row.service || "-", Categoria: row.serviceClass || "", Fornecedor: row.supplier || "", Pagamento: row.paymentResponsibility || "", Valor: cents(row.totalCents) }));
        const topRows = (data.monthlyPanel?.topEquipment || []).map((row: any, index: number) => ({ Ranking: index + 1, Frota: row.fleetNumber, Placa: row.plate || "-", Tipo: row.equipmentType || "", Equipamento: row.description || "", "Custo total": cents(row.totalCents) }));
        const efficiencyBands = Array.from({ length: 10 }, (_, index) => { const lower = index * 10, upper = index === 9 ? 100 : lower + 10; const total = (data.productivityByEquipment || []).filter((row: any) => { const rate = Number(row.efficiency || 0) * 100; return index === 0 ? rate <= 10 : rate > lower && rate <= upper; }).length; return { "Faixa de eficiÃªncia": `${lower === 0 ? 0 : lower + 1}% a ${upper}%`, Equipamentos: total }; });
        const specs: any[] = [
          { name: "01_CAPA", title: "PAINEL MENSAL DE GESTÃƒO", rows: summaryRows },
          { name: "02_FROTA", title: "QUANTIDADE DE EQUIPAMENTOS POR TIPO", rows: (data.monthlyPanel?.equipmentByType || []).map((row: any) => ({ "Tipo de equipamento": row.name, Quantidade: row.total })) },
          { name: "03_CUSTOS", title: "CUSTOS DO PERÃODO", rows: costs },
          { name: "04_PRODUTIVIDADE", title: "PRODUTIVIDADE E EFICIÃŠNCIA POR EQUIPAMENTO", rows: operations },
          { name: "05_MANUTENÃ‡ÃƒO", title: "ITENS DE MANUTENÃ‡ÃƒO DO PERÃODO", rows: maintenanceRows },
          { name: "06_TOP_EQUIPAMENTOS", title: "EQUIPAMENTOS COM MAIOR CUSTO", rows: topRows },
          { name: "07_CAMINHONETES", title: "CUSTOS DE CAMINHÃ•ES E CAMINHONETES", rows: camioneteRows },
          { name: "08_TIPOS_MANUTENÃ‡ÃƒO", title: "DESPESAS POR TIPO DE MANUTENÃ‡ÃƒO", rows: (data.monthlyPanel?.maintenanceByType || []).map((row: any) => ({ "Tipo de manutenÃ§Ã£o": row.name, Despesa: cents(row.totalCents) })) },
          { name: "09_EFICIENCIA", title: "ÃNDICE DE EFICIÃŠNCIA POR FAIXA", rows: efficiencyBands },
        ];
        let logoId: number | undefined;
        try { const response = await fetch("/assets/sepco1-logo-template.png"); if (response.ok) { const bytes = new Uint8Array(await response.arrayBuffer()); let binary = ""; for (const byte of bytes) binary += String.fromCharCode(byte); logoId = workbook.addImage({ base64: `data:image/png;base64,${btoa(binary)}`, extension: "png" }); } } catch { /* MantÃ©m cabeÃ§alho textual. */ }
        for (const spec of specs) {
          const sheet = workbook.addWorksheet(spec.name, { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.25, right: 0.25, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 } } });
          const headers = spec.rows.length ? Object.keys(spec.rows[0]) : ["Resultado"];
          sheet.columns = headers.map((header: string) => ({ key: header, width: Math.min(36, Math.max(13, header.length + 3)) }));
          const lastCol = Math.max(3, headers.length); sheet.mergeCells(1, 3, 1, lastCol); sheet.mergeCells(2, 3, 2, lastCol); sheet.mergeCells(3, 3, 3, lastCol);
          sheet.getCell("C1").value = spec.title; sheet.getCell("C2").value = companyName; sheet.getCell("C3").value = `PerÃ­odo: ${periodLabel} Â· Dados dos lanÃ§amentos do sistema`;
          sheet.getRow(1).height = 28; sheet.getRow(2).height = 21; sheet.getRow(3).height = 21; sheet.getRow(4).height = 8;
          sheet.getCell("C1").font = { name: "Aptos Display", size: 16, bold: true, color: { argb: "FF0B3B70" } }; sheet.getCell("C2").font = { name: "Aptos", size: 11, bold: true, color: { argb: "FF475569" } }; sheet.getCell("C3").font = { name: "Aptos", size: 10, color: { argb: "FF64748B" } };
          for (const ref of ["C1", "C2", "C3"]) sheet.getCell(ref).alignment = { vertical: "middle", horizontal: "left" };
          if (logoId !== undefined) sheet.addImage(logoId, { tl: { col: 0, row: 0 }, br: { col: 2, row: 3 } });
          const header = sheet.getRow(5); header.values = headers; header.height = 32; header.eachCell((cell) => { cell.font = { name: "Aptos", bold: true, color: { argb: "FFFFFFFF" }, size: 9 }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0B3B70" } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; });
          spec.rows.forEach((record: any, index: number) => { const row = sheet.addRow(headers.map((header: string) => record[header] ?? "")); row.height = 22; row.eachCell((cell, column) => { const name = headers[column - 1] || ""; cell.font = { name: "Aptos", size: 9, color: { argb: "FF172554" } }; cell.alignment = { vertical: "middle", wrapText: true }; cell.border = { bottom: { style: "hair", color: { argb: "FFCBD5E1" } } }; if (index % 2) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } }; if (name.includes("%")) cell.numFmt = "0.0%"; else if (/Valor|Despesa|LocaÃ§Ã£o|Abastecimento|ServiÃ§os rÃ¡pidos|ManutenÃ§Ã£o direta|Custo total/.test(name)) cell.numFmt = '"R$" #,##0.00'; }); });
          if (!spec.rows.length) sheet.addRow(["Sem lanÃ§amentos encontrados no perÃ­odo selecionado."]);
          sheet.views = [{ state: "frozen", ySplit: 5 }]; sheet.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5 + Math.max(1, spec.rows.length), column: headers.length } }; sheet.pageSetup.printTitlesRow = "1:5"; sheet.pageSetup.horizontalCentered = true; sheet.pageSetup.printArea = `A1:${sheet.getColumn(headers.length).letter}${5 + Math.max(1, spec.rows.length)}`;
        }
        const buffer = await workbook.xlsx.writeBuffer(); const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `Dashboard_Frota_${from}_${to}.xlsx`; anchor.click(); URL.revokeObjectURL(url);
      } catch (error) { console.error(error); setMessage("NÃ£o foi possÃ­vel criar o dashboard XLSX com os dados do sistema. Tente novamente."); }
      return;
    }
    if (!rows.length) return setMessage("Gere o relat\u00f3rio antes de exportar.");
    if (report.includes("Partes")) {
      try {
        
        const workbook = new ExcelJS.Workbook();
        workbook.creator = "Frota One | SEPCO1";
        const simplified = report.includes("Simplificado");
    const sheet = workbook.addWorksheet(simplified ? "Simplificado" : "AnalÃ­tico", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.25, right: 0.25, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 } } });
        const headers = Object.keys(rows[0]);
        const lastColumn = headers.length;
        const companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1";
        if (simplified) {
          sheet.columns = headers.map((header, index) => ({ key: header, width: index < 2 ? 24 : index === headers.length - 1 ? 9 : 8 }));
          sheet.mergeCells(1, 1, 1, lastColumn);
          sheet.getCell("A1").value = "LANÃ‡AMENTO DE PARTE DIÃRIA";
          sheet.getCell("A1").font = { name: "Arial", size: 16, bold: true, color: { argb: "FF000000" } };
          sheet.getCell("A1").alignment = { vertical: "middle", horizontal: "center" };
          sheet.getRow(1).height = 38;
          try {
            const logoResponse = await fetch("/assets/sepco1-logo-template.png");
            if (logoResponse.ok) {
              const bytes = new Uint8Array(await logoResponse.arrayBuffer()); let binary = "";
              for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
              const imageId = workbook.addImage({ base64: `data:image/png;base64,${btoa(binary)}`, extension: "png" });
              sheet.addImage(imageId, { tl: { col: 0, row: 0 }, ext: { width: 130, height: 44 } });
            }
          } catch { /* MantÃ©m o relatÃ³rio mesmo se o logotipo nÃ£o carregar. */ }
          const heading = sheet.getRow(2); heading.values = headers; heading.height = 32;
          heading.eachCell((cell) => { cell.font = { name: "Arial", bold: true, size: 9, color: { argb: "FF000000" } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; cell.border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }; });
          rows.forEach((record) => { const row = sheet.addRow(headers.map((header) => record[header] ?? "")); row.height = 20; row.eachCell((cell) => { cell.font = { name: "Arial", size: 9, color: { argb: "FF000000" } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; cell.border = { top: { style: "hair" }, bottom: { style: "hair" }, left: { style: "hair" }, right: { style: "hair" } }; }); });
          sheet.getColumn(1).alignment = { horizontal: "left", vertical: "middle" }; sheet.getColumn(2).alignment = { horizontal: "left", vertical: "middle" };
          sheet.views = [{ state: "frozen", ySplit: 2 }]; sheet.pageSetup.printTitlesRow = "1:2"; sheet.pageSetup.horizontalCentered = true; sheet.pageSetup.printArea = `A1:${sheet.getColumn(lastColumn).letter}${sheet.lastRow?.number || 2}`;
          const buffer = await workbook.xlsx.writeBuffer();
          const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
          const anchor = document.createElement("a"); anchor.href = url; anchor.download = `Simplificado_Partes_Diarias_${from}_${to}.xlsx`; anchor.click(); URL.revokeObjectURL(url);
          return;
        }
        sheet.columns = headers.map((header) => ({ key: header, width: Math.min(34, Math.max(12, header.length + 3)) }));
        sheet.mergeCells(1, 3, 1, lastColumn); sheet.mergeCells(2, 3, 2, lastColumn); sheet.mergeCells(3, 3, 3, lastColumn);
        sheet.getCell("C1").value = report.toLocaleUpperCase("pt-BR");
        sheet.getCell("C2").value = companyName;
        sheet.getCell("C3").value = `Per\u00edodo: ${from.split("-").reverse().join("/")} a ${to.split("-").reverse().join("/")}`;
        sheet.getRow(1).height = 26; sheet.getRow(2).height = 20; sheet.getRow(3).height = 20; sheet.getRow(4).height = 8;
        sheet.getCell("C1").font = { name: "Aptos Display", size: 16, bold: true, color: { argb: "FF0B3B70" } };
        sheet.getCell("C2").font = { name: "Aptos", size: 11, bold: true, color: { argb: "FF475569" } };
        sheet.getCell("C3").font = { name: "Aptos", size: 10, color: { argb: "FF64748B" } };
        for (const address of ["C1", "C2", "C3"]) sheet.getCell(address).alignment = { vertical: "middle", horizontal: "left" };
        try {
          const logoResponse = await fetch("/assets/sepco1-logo-template.png");
          if (logoResponse.ok) {
            const bytes = new Uint8Array(await logoResponse.arrayBuffer()); let binary = "";
            for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
            const imageId = workbook.addImage({ base64: `data:image/png;base64,${btoa(binary)}`, extension: "png" });
            sheet.addImage(imageId, { tl: { col: 0, row: 0 }, br: { col: 2, row: 3 } });
          }
        } catch { /* Continua com o cabe\u00e7alho mesmo se o logotipo n\u00e3o carregar. */ }
        const heading = sheet.getRow(5); heading.values = headers; heading.height = 32;
        heading.eachCell((cell) => { cell.font = { name: "Aptos", bold: true, color: { argb: "FFFFFFFF" }, size: 9 }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0B3B70" } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; cell.border = { bottom: { style: "medium", color: { argb: "FF082F5B" } } }; });
        rows.forEach((record, index) => { const row = sheet.addRow(headers.map((header) => record[header] ?? "")); row.height = 22; row.eachCell((cell) => { cell.font = { name: "Aptos", size: 9, color: { argb: "FF172554" } }; cell.alignment = { vertical: "middle", wrapText: true }; cell.border = { bottom: { style: "hair", color: { argb: "FFCBD5E1" } } }; if (index % 2) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } }; }); });
        const footer = sheet.addRow([]); footer.getCell(1).value = `Total de partes di\u00e1rias: ${rows.length}`; footer.height = 24; footer.getCell(1).font = { name: "Aptos", bold: true, color: { argb: "FF0B3B70" } };
        sheet.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5 + rows.length, column: lastColumn } };
        sheet.views = [{ state: "frozen", ySplit: 5 }]; sheet.pageSetup.printTitlesRow = "1:5"; sheet.pageSetup.horizontalCentered = true; sheet.pageSetup.printArea = `A1:${sheet.getColumn(lastColumn).letter}${footer.number}`;
        const buffer = await workbook.xlsx.writeBuffer();
        const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
        const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${simplified ? "Simplificado" : "Analitico"}_Partes_Diarias_${from}_${to}.xlsx`; anchor.click(); URL.revokeObjectURL(url);
      } catch (error) { console.error(error); setMessage("N\u00e3o foi poss\u00edvel criar o arquivo XLSX. Tente novamente."); }
      return;
    }
    try {
      
      const workbook = new ExcelJS.Workbook(); workbook.creator = "Frota One | SEPCO1";
      const sheet = workbook.addWorksheet("RelatÃ³rio", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.25, right: 0.25, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 } } });
      const headers = Object.keys(rows[0]); const lastColumn = headers.length; const companyName = companies.find((row) => row.id === companyId)?.tradeName || "SEPCO1";
      sheet.columns = headers.map((header) => ({ key: header, width: Math.min(36, Math.max(12, header.length + 3)) }));
      sheet.mergeCells(1, 3, 1, lastColumn); sheet.mergeCells(2, 3, 2, lastColumn); sheet.mergeCells(3, 3, 3, lastColumn);
      sheet.getCell("C1").value = report.toLocaleUpperCase("pt-BR"); sheet.getCell("C2").value = companyName; sheet.getCell("C3").value = `PerÃ­odo: ${from.split("-").reverse().join("/")} a ${to.split("-").reverse().join("/")}`;
      sheet.getRow(1).height = 26; sheet.getRow(2).height = 20; sheet.getRow(3).height = 20; sheet.getRow(4).height = 8;
      sheet.getCell("C1").font = { name: "Aptos Display", size: 15, bold: true, color: { argb: "FF0B3B70" } }; sheet.getCell("C2").font = { name: "Aptos", size: 11, bold: true, color: { argb: "FF475569" } }; sheet.getCell("C3").font = { name: "Aptos", size: 10, color: { argb: "FF64748B" } };
      for (const address of ["C1", "C2", "C3"]) sheet.getCell(address).alignment = { vertical: "middle", horizontal: "left" };
      try { const logoResponse = await fetch("/assets/sepco1-logo-template.png"); if (logoResponse.ok) { const bytes = new Uint8Array(await logoResponse.arrayBuffer()); let binary = ""; for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]); const imageId = workbook.addImage({ base64: `data:image/png;base64,${btoa(binary)}`, extension: "png" }); sheet.addImage(imageId, { tl: { col: 0, row: 0 }, br: { col: 2, row: 3 } }); } } catch { /* CabeÃ§alho continua legÃ­vel sem imagem. */ }
      const heading = sheet.getRow(5); heading.values = headers; heading.height = 32; heading.eachCell((cell) => { cell.font = { name: "Aptos", bold: true, color: { argb: "FFFFFFFF" }, size: 9 }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0B3B70" } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; cell.border = { bottom: { style: "medium", color: { argb: "FF082F5B" } } }; });
      rows.forEach((record, index) => { const row = sheet.addRow(headers.map((header) => record[header] ?? "")); row.height = 22; row.eachCell((cell) => { cell.font = { name: "Aptos", size: 9, color: { argb: "FF172554" } }; cell.alignment = { vertical: "middle", wrapText: true }; cell.border = { bottom: { style: "hair", color: { argb: "FFCBD5E1" } } }; if (index % 2) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } }; }); });
      sheet.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5 + rows.length, column: lastColumn } }; sheet.views = [{ state: "frozen", ySplit: 5 }]; sheet.pageSetup.printTitlesRow = "1:5"; sheet.pageSetup.horizontalCentered = true; sheet.pageSetup.printArea = `A1:${sheet.getColumn(lastColumn).letter}${5 + rows.length}`;
      const buffer = await workbook.xlsx.writeBuffer(); const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${report.replace(/\s+/g, "_")}_${from}_${to}.xlsx`; anchor.click(); URL.revokeObjectURL(url);
    } catch (error) { console.error(error); setMessage("NÃ£o foi possÃ­vel criar o arquivo XLSX. Tente novamente."); }
  }
  const reportLabel = (name: string) => name.includes("Partes") ? name.replace(" - ", " | ") : name;
  const summary = data?.summary || {};
  const dailyEquipmentTypeOptions = Array.from(new Set([...reportEquipmentOptions, ...dailyPartEntries].map((row: any) => row.equipmentType).filter(Boolean))).sort((a: any, b: any) => String(a).localeCompare(String(b), "pt-BR", { numeric: true, sensitivity: "base" }));
  const dailyEquipmentOptions = Array.from(new Map([...reportEquipmentOptions, ...dailyPartEntries].filter((row: any) => !dailyEquipmentTypeFilter || row.equipmentType === dailyEquipmentTypeFilter).map((row: any) => [row.id || row.equipmentId, { ...row, equipmentId: row.id || row.equipmentId }])).values()).sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true, sensitivity: "base" }));
  const productivityTypeOptions = Array.from(new Set((data?.productivityByType || []).map((row: any) => row.equipmentType).filter(Boolean))).sort((a: any, b: any) => String(a).localeCompare(String(b), "pt-BR", { numeric: true, sensitivity: "base" }));
  const productivityEquipmentOptions = [...reportEquipmentOptions].sort((a: any, b: any) => String(a.fleetNumber || "").localeCompare(String(b.fleetNumber || ""), "pt-BR", { numeric: true, sensitivity: "base" }));
  const dailyWorksiteOptions = Array.from(new Set([...registeredCostCenters.map((row: any) => row.name), ...dailyPartEntries.map((row: any) => row.costCenter || row.projectName)].filter(Boolean))).sort((a: any, b: any) => String(a).localeCompare(String(b), "pt-BR", { numeric: true, sensitivity: "base" }));
  const supplierOptions = data?.invoiceDetails ? Array.from(new Map(data.invoiceDetails.filter((row: any) => row.supplierId && row.supplierName).map((row: any) => [row.supplierId, { id: row.supplierId, name: row.supplierName }])).values()).sort((a: any, b: any) => String(a.name).localeCompare(String(b.name), "pt-BR", { numeric: true, sensitivity: "base" })) : [];
  return <div className="space-y-5">
    <section className="panel p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-2xl font-black">Central de relatÃ³rios</h2><p className="text-slate-500">RelatÃ³rios financeiros e operacionais formados pelos lanÃ§amentos reais do sistema.</p></div><img src="/assets/sepco1-logo-template.png" alt="SEPCO1" className="h-12 max-w-48 object-contain"/></div><div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6"><FuelField label="Empresa"><select className="input mt-1" value={companyId} onChange={(e) => { setCompanyId(e.target.value); setData(null); setRows([]); }}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField><FuelField label="Tipo de perÃ­odo"><select className="input mt-1" value={periodMode} onChange={(e)=>applyPeriod(e.target.value)}><option value="21-20">MediÃ§Ã£o â€” dia 21 ao dia 20</option><option value="calendar">MÃªs civil â€” dia 01 ao Ãºltimo dia</option><option value="custom">Personalizado</option></select></FuelField><FuelField label="MÃªs de referÃªncia"><input type="month" className="input mt-1" value={referenceMonth} onChange={(e)=>applyPeriod(periodMode,e.target.value)}/></FuelField><FuelField label="PerÃ­odo inicial"><input type="date" className="input mt-1" value={from} onChange={(e) => {setFrom(e.target.value);setPeriodMode("custom");setData(null);setRows([]);}}/></FuelField><FuelField label="PerÃ­odo final"><input type="date" className="input mt-1" value={to} onChange={(e) => {setTo(e.target.value);setPeriodMode("custom");setData(null);setRows([]);}}/></FuelField><div className="flex items-end"><button onClick={() => generate()} disabled={loading} className="btn-primary w-full justify-center"><Search size={17}/>{loading ? "Gerando..." : "Gerar relatÃ³rio"}</button></div></div>{message && <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900">{message}</div>}</section>
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Mini label="Notas fiscais no perÃ­odo" value={money(summary.invoiceTotalCents || 0)}/><Mini label="Notas pagas" value={money(summary.invoicePaidCents || 0)}/><Mini label="Custo operacional" value={money(summary.companyOperatingCostCents || 0)}/><Mini label="Custo total da empresa" value={money(summary.totalCompanyCostCents || 0)}/></section>
    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Selecione o relatÃ³rio</h3><p>Clique em uma opÃ§Ã£o e depois em Gerar relatÃ³rio.</p></div></div><div className="grid gap-px bg-slate-200 md:grid-cols-2 xl:grid-cols-3">{reportOptions.map(([name, description]) => <button key={name} onClick={() => selectReport(name)} className={`bg-white p-4 text-left hover:bg-slate-50 ${report === name ? "ring-2 ring-inset ring-blue-500 bg-blue-50" : ""}`}><div className="flex items-center gap-3"><div className="iconbox blue"><FileSpreadsheet size={19}/></div><div><div className="font-bold">{reportLabel(name)}</div><div className="text-sm text-slate-500">{description}</div></div></div></button>)}</div></section>
     <section className="panel overflow-hidden measurement-print">
       <div className="panel-head"><div><h3>{reportLabel(report)}</h3><p>{rows.length} registros de {from.split("-").reverse().join("/")} a {to.split("-").reverse().join("/")}</p></div><img src="/assets/sepco1-logo-template.png" alt="SEPCO1" className="hidden h-12 max-w-48 object-contain print:block"/><div className="flex gap-2 print:hidden"><button onClick={printSelectedReport} className="btn-secondary"><Printer size={17}/>PDF / imprimir</button><button onClick={exportExcel} className="btn-primary"><FileSpreadsheet size={17}/>Excel</button></div></div>
         {report.includes("Partes") && <div className="grid gap-3 border-b border-slate-200 p-4 md:grid-cols-2 xl:grid-cols-3">
        {report.includes("AnalÃ­tico") && <FuelField label="Tipo de equipamento"><ReportSearchSelect id="daily-equipment-type" value={dailyEquipmentTypeFilter} options={dailyEquipmentTypeOptions.map((type: any) => ({ value: String(type), label: String(type) }))} onChange={(value) => { setDailyEquipmentTypeFilter(value); setDailyEquipmentFilter(""); }} emptyLabel="Todos os tipos"/></FuelField>}
        <FuelField label="Equipamento - ID / placa"><ReportSearchSelect id="daily-equipment" value={dailyEquipmentFilter} options={dailyEquipmentOptions.map((row: any) => ({ value: String(row.equipmentId), label: String(row.fleetNumber) + " / " + (row.plate || "-") + " - " + row.description, search: String(row.fleetNumber) + " " + (row.plate || "") + " " + row.description }))} onChange={setDailyEquipmentFilter} emptyLabel="Todos os equipamentos" placeholder="Digite o ID ou a placa"/></FuelField>
        <FuelField label="Centro de custo"><ReportSearchSelect id="daily-cost-center" value={dailyWorksiteFilter} options={dailyWorksiteOptions.map((site: any) => ({ value: String(site), label: String(site) }))} onChange={setDailyWorksiteFilter} emptyLabel="Todos os centros de custo"/></FuelField>
       </div>}
      {report === "Produtivo x Improdutivo" && <div className="grid gap-3 border-b border-slate-200 p-4 md:grid-cols-2 xl:grid-cols-3">
        <FuelField label="VisÃ£o do relatÃ³rio"><select className="input mt-1" value={productivityView} onChange={(e) => { setProductivityView(e.target.value); setProductivityEquipmentFilter(""); }}><option value="type">Por tipo de equipamento</option><option value="equipment">Por equipamento</option></select></FuelField>
        <FuelField label="Tipo de equipamento"><ReportSearchSelect id="productivity-type" value={productivityTypeFilter} options={productivityTypeOptions.map((type: any) => ({ value: String(type), label: String(type) }))} onChange={(value) => { setProductivityTypeFilter(value); setProductivityEquipmentFilter(""); }} emptyLabel="Todos os tipos"/></FuelField>
        {productivityView === "equipment" && <FuelField label="Equipamento - ID / placa"><ReportSearchSelect id="productivity-equipment" value={productivityEquipmentFilter} options={productivityEquipmentOptions.filter((row: any) => !productivityTypeFilter || row.equipmentType === productivityTypeFilter).map((row: any) => ({ value: String(row.id || row.equipmentId), label: String(row.fleetNumber) + " / " + (row.plate || "-") + " - " + row.description, search: String(row.fleetNumber) + " " + (row.plate || "") + " " + row.description }))} onChange={setProductivityEquipmentFilter} emptyLabel="Todos os equipamentos" placeholder="Digite o ID ou a placa"/></FuelField>}
       </div>}
      {report === "Gastos por fornecedor e notas pagas" && <div className="border-b border-slate-200 p-4"><FuelField label="Fornecedor"><ReportSearchSelect id="report-supplier" value={supplierFilter} options={supplierOptions.map((row: any) => ({ value: String(row.id), label: String(row.name), search: String(row.name) }))} onChange={setSupplierFilter} emptyLabel="Todos os fornecedores"/></FuelField></div>}
       {(report === "Dashboard mensal de frota" || report === "Painel mensal de gestÃ£o") && data ? <MonthlyFleetDashboard data={data} period={`${from.split("-").reverse().join("/")} a ${to.split("-").reverse().join("/")}`} companyName={companies.find((row: any) => row.id === companyId)?.tradeName || "SEPCO1"} money={money}/> : <div className="overflow-x-auto">{rows.length ? <><table className="min-w-[1000px]"><thead><tr>{Object.keys(rows[0]).map((key) => <th key={key}>{key}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{Object.keys(rows[0]).map((key) => <td key={key}>{String(row[key] ?? "")}</td>)}</tr>)}</tbody></table>{report.includes("Partes") && <div className="border-t border-slate-200 bg-slate-50 p-4 text-right font-bold">Total de partes diÃ¡rias lanÃ§adas: {rows.length}</div>}</> : <div className="p-10 text-center text-slate-500">Gere o relatÃ³rio para exibir os lanÃ§amentos; ajuste os filtros por equipamento e canteiro acima.</div>}</div>}
    </section>
  </div>;
}

function MonthlyFleetDashboard({ data, period, companyName, money }: { data: any; period: string; companyName: string; money: (value: any) => string }) {
  const summary = data?.summary || {};
  const statusDays = Number(summary.worked || 0) + Number(summary.idle || 0) + Number(summary.maintenance || 0);
  const productivity = statusDays ? Number(summary.worked || 0) / statusDays : 0;
  const efficiency = statusDays ? (Number(summary.worked || 0) + Number(summary.idle || 0)) / statusDays : 0;
  const costs = [
    { name: "LocaÃ§Ã£o", value: Number(summary.rentCents || 0) },
    { name: "Abastecimento", value: Number(summary.fuelCents || 0) },
    { name: "ManutenÃ§Ã£o direta", value: Number(summary.directMaintenanceCents || 0) },
    { name: "ServiÃ§os rÃ¡pidos", value: Number(summary.quickCompanyCents || 0) },
  ].filter((row) => row.value > 0);
  const equipmentTypes = (data?.monthlyPanel?.equipmentByType || []).slice(0, 10);
  const lessors = (data?.monthlyPanel?.expensesByLessor || []).slice(0, 8).map((row: any) => ({ name: row.name, value: Number(row.totalCents || 0) }));
  const maintenanceTypes = (data?.monthlyPanel?.maintenanceByType || []).slice(0, 8).map((row: any) => ({ name: row.name, value: Number(row.totalCents || 0) }));
  const topEquipment = (data?.monthlyPanel?.topEquipment || []).slice(0, 4);
  const efficiencyBands = Array.from({ length: 10 }, (_, index) => {
    const lower = index * 10, upper = index === 9 ? 100 : lower + 10;
    const count = (data?.productivityByEquipment || []).filter((row: any) => { const rate = Number(row.efficiency || 0) * 100; return index === 0 ? rate <= 10 : rate > lower && rate <= upper; }).length;
    return { name: `${lower === 0 ? 0 : lower + 1}% a ${upper}%`, total: count };
  });
  const palette = ["#1d4ed8", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#64748b", "#14b8a6"];
  const card = (label: string, value: string, detail: string, color: string) => <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold text-slate-500">{label}</span><span className={`h-2.5 w-2.5 rounded-full ${color}`}/></div>
    <div className="mt-2 text-2xl font-black tracking-tight text-slate-900">{value}</div>
    <div className="mt-1 text-xs text-slate-500">{detail}</div>
  </div>;
  const panel = (title: string, subtitle: string, content: any) => <section className="panel min-w-0 overflow-hidden p-4 md:p-5"><div className="mb-3"><h4 className="font-bold text-slate-900">{title}</h4><p className="text-xs text-slate-500">{subtitle}</p></div>{content}</section>;
  const moneyTooltip = (value: any) => money(Number(value || 0));
  return <div className="space-y-4 p-4 md:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl bg-[#0b1930] p-5 text-white">
      <div><div className="text-xs font-bold uppercase tracking-widest text-blue-200">Painel executivo da frota</div><h3 className="mt-1 text-xl font-black">{companyName}</h3><p className="mt-1 text-sm text-slate-300">PerÃ­odo: {period} Â· Indicadores gerados dos lanÃ§amentos reais do sistema</p></div>
      <img src="/assets/sepco1-logo-template.png" alt="SEPCO1" className="h-10 max-w-40 object-contain"/>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {card("Equipamentos ativos", String(summary.activeEquipment || 0), `${summary.activeEquipment || 0} ativos Â· ${summary.demobilizedEquipment || 0} desmobilizados`, "bg-blue-600")}
      {card("Produtividade", `${(productivity * 100).toFixed(1)}%`, `${summary.worked || 0} dias trabalhados nas partes diÃ¡rias`, "bg-emerald-500")}
      {card("EficiÃªncia", `${(efficiency * 100).toFixed(1)}%`, "Trabalhado + Ã  disposiÃ§Ã£o Ã· T + D + M", "bg-cyan-500")}
      {card("ManutenÃ§Ã£o direta", money(summary.directMaintenanceCents), `${summary.maintenance || 0} apontamentos em manutenÃ§Ã£o`, "bg-rose-500")}
      {card("Custo total da empresa", money(summary.totalCompanyCostCents), "LocaÃ§Ã£o + combustÃ­vel + serviÃ§os + manutenÃ§Ã£o direta", "bg-amber-500")}
    </div>
    <div className="grid gap-4 xl:grid-cols-2">
      {panel("ComposiÃ§Ã£o dos custos", "Valores registrados no perÃ­odo selecionado", costs.length ? <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={costs} dataKey="value" nameKey="name" innerRadius={58} outerRadius={95} paddingAngle={2}>{costs.map((row: any, index: number) => <Cell key={row.name} fill={palette[index % palette.length]}/>)}</Pie><Tooltip formatter={moneyTooltip}/><Legend/></PieChart></ResponsiveContainer></div> : <div className="flex h-72 items-center justify-center text-sm text-slate-500">Sem despesas registradas no perÃ­odo.</div>)}
      {panel("Frota por tipo de equipamento", "Quantidade cadastrada por categoria", equipmentTypes.length ? <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={equipmentTypes} layout="vertical" margin={{ left: 8, right: 18, top: 5, bottom: 5 }}><XAxis type="number" allowDecimals={false}/><YAxis type="category" dataKey="name" width={145} tick={{ fontSize: 10 }}/><Tooltip/><Bar dataKey="total" name="Equipamentos" fill="#2563eb" radius={[0, 6, 6, 0]}/></BarChart></ResponsiveContainer></div> : <div className="flex h-72 items-center justify-center text-sm text-slate-500">Nenhum equipamento cadastrado.</div>)}
      {panel("Despesas de manutenÃ§Ã£o por tipo", "Ordens de serviÃ§o pagas diretamente pela empresa", maintenanceTypes.length ? <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={maintenanceTypes} layout="vertical" margin={{ left: 8, right: 24, top: 5, bottom: 5 }}><XAxis type="number" tickFormatter={(value) => `R$ ${(Number(value) / 1000).toFixed(0)} mil`}/><YAxis type="category" dataKey="name" width={145} tick={{ fontSize: 10 }}/><Tooltip formatter={moneyTooltip}/><Bar dataKey="value" name="Despesa" fill="#0f766e" radius={[0, 6, 6, 0]}/></BarChart></ResponsiveContainer></div> : <div className="flex h-72 items-center justify-center text-sm text-slate-500">Sem despesas de manutenÃ§Ã£o no perÃ­odo.</div>)}
      {panel("Despesas de locaÃ§Ã£o por fornecedor", "Maiores valores de mediÃ§Ã£o calculados para o perÃ­odo", lessors.length ? <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={lessors} layout="vertical" margin={{ left: 8, right: 24, top: 5, bottom: 5 }}><XAxis type="number" tickFormatter={(value) => `R$ ${(Number(value) / 100000).toFixed(0)} mil`}/><YAxis type="category" dataKey="name" width={145} tick={{ fontSize: 10 }}/><Tooltip formatter={moneyTooltip}/><Bar dataKey="value" name="LocaÃ§Ã£o" fill="#7c3aed" radius={[0, 6, 6, 0]}/></BarChart></ResponsiveContainer></div> : <div className="flex h-72 items-center justify-center text-sm text-slate-500">Sem mediÃ§Ãµes de locaÃ§Ã£o no perÃ­odo.</div>)}
      {panel("Ãndice de eficiÃªncia por faixa", "Quantidade de equipamentos em cada intervalo de eficiÃªncia", <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={efficiencyBands} margin={{ left: 0, right: 12, top: 8, bottom: 8 }}><XAxis dataKey="name" tick={{ fontSize: 9 }} interval={0}/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="total" name="Equipamentos" fill="#0891b2" radius={[6, 6, 0, 0]}>{efficiencyBands.map((row, index) => <Cell key={row.name} fill={index === 9 ? "#10b981" : palette[index % palette.length]}/>)}</Bar></BarChart></ResponsiveContainer></div>)}
    </div>
    {panel("Equipamentos com maior custo no perÃ­odo", "LocaÃ§Ã£o, combustÃ­vel, serviÃ§os rÃ¡pidos e manutenÃ§Ã£o direta", topEquipment.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{topEquipment.map((row: any, index: number) => <div key={row.equipmentId} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs font-bold uppercase text-slate-500">{index + 1}Âº maior custo</div><div className="mt-1 font-bold text-slate-900">{row.fleetNumber} Â· {row.plate || row.description}</div><div className="mt-1 text-xs text-slate-500">{row.equipmentType || row.description}</div><div className="mt-3 text-lg font-black text-blue-800">{money(Number(row.totalCents || 0))}</div></div>)}</div> : <div className="py-8 text-center text-sm text-slate-500">Sem custos vinculados a equipamentos no perÃ­odo.</div>)}
    <p className="text-xs text-slate-500">Fonte dos indicadores: cadastros e lanÃ§amentos da empresa selecionada (contratos, partes diÃ¡rias, abastecimentos, serviÃ§os rÃ¡pidos e ordens de serviÃ§o). Os filtros de empresa e perÃ­odo controlam esta visualizaÃ§Ã£o.</p>
  </div>;
}

function ReportsPageLegacy() {
/* Disabled unstable report implementation from version 81.
  const [companies, setCompanies] = useState<any[]>([]), [companyId, setCompanyId] = useState("");
  const [from, setFrom] = useState("2026-10-21"), [to, setTo] = useState("2026-11-20");
  const [selectedReport, setSelectedReport] = useState("Painel mensal de gestÃ£o"), [data, setData] = useState<any>(null), [loading, setLoading] = useState(false);
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((d) => { const list=d.companies||[]; setCompanies(list); if(list[0]) setCompanyId(list[0].id); }); }, []);
  async function loadReport(id=companyId) { if(!id) return; setLoading(true); const response=await fetch(`/api/reports?companyId=${encodeURIComponent(id)}&from=${from}&to=${to}`), result=await response.json(); setData(response.ok?result:null); setLoading(false); }
  useEffect(() => { if(companyId) loadReport(companyId); }, [companyId]);
  const reports = [["Painel mensal de gestÃ£o","Frota, custos e desempenho do mÃªs","GestÃ£o"],["Ãndice de eficiÃªncia","Produtividade, disposiÃ§Ã£o e manutenÃ§Ã£o","Operacional"],["Custo de veÃ­culo - perÃ­odo","CombustÃ­vel, serviÃ§os e manutenÃ§Ã£o direta","Financeiro"],["Controle de pneus","IdentificaÃ§Ã£o anterior/atual, DOT e destino","Pneus"],["Controle de baterias","Certificado, nota fiscal e aplicaÃ§Ã£o","Baterias"],["ApropriaÃ§Ã£o de equipamentos","MediÃ§Ã£o mensal e ajustes","MediÃ§Ã£o"]];
  const s=data?.summary||{};
  const rows = selectedReport === "Controle de pneus" ? data?.tires || [] : selectedReport === "Controle de baterias" ? data?.batteries || [] : selectedReport === "Ãndice de eficiÃªncia" ? data?.efficiency || [] : data?.vehicleCosts || [];
  function exportReport() { const headers = selectedReport === "Controle de pneus" ? ["O.S.","Data","Frota","Placa","Equipamento","IdentificaÃ§Ã£o anterior","IdentificaÃ§Ã£o atual","DOT","CondiÃ§Ã£o","Destino","Fornecedor","Valor","ObservaÃ§Ã£o"] : selectedReport === "Controle de baterias" ? ["O.S.","Data","Frota","Placa","Equipamento","Certificado","Nota fiscal","Fornecedor","Valor","ObservaÃ§Ã£o"] : selectedReport === "Ãndice de eficiÃªncia" ? ["Frota","Placa","Equipamento","Trabalhado","DisposiÃ§Ã£o","ManutenÃ§Ã£o","Abono","EficiÃªncia"] : ["Frota","Placa","Equipamento","CombustÃ­vel","ServiÃ§os rÃ¡pidos","ManutenÃ§Ã£o direta SEPCO1","Total"]; const csv=[headers.join(";")].concat(rows.map((r:any)=>Object.values(selectedReport === "Controle de pneus" ? {a:r.orderNumber,b:r.date,c:r.fleetNumber,d:r.plate,e:r.description,f:r.previousIdentification,g:r.currentIdentification,h:r.dot,i:r.condition,j:r.destination,k:r.supplier,l:(r.valueCents||0)/100,m:r.observation} : selectedReport === "Controle de baterias" ? {a:r.orderNumber,b:r.date,c:r.fleetNumber,d:r.plate,e:r.description,f:r.certificate,g:r.invoice,h:r.supplier,i:(r.valueCents||0)/100,j:r.observation} : selectedReport === "Ãndice de eficiÃªncia" ? {a:r.fleetNumber,b:r.plate,c:r.description,d:r.worked,e:r.idle,f:r.maintenance,g:r.allowance,h:(r.efficiency*100).toFixed(1)+"%"} : {a:r.fleetNumber,b:r.plate,c:r.description,d:(r.fuelCents||0)/100,e:(r.quickCents||0)/100,f:(r.directMaintenanceCents||0)/100,g:(r.totalCents||0)/100}).map((v:any)=>`"${String(v??"").replaceAll('"','""')}"`).join(";"))); const blob=new Blob(["\ufeff"+csv.join("\n")],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a"); a.href=url;a.download=`${selectedReport.replace(/\s+/g,"_")}_${from}_${to}.csv`;a.click();URL.revokeObjectURL(url); }
  return <div className="space-y-5">
    <section className="panel p-5"><div className="grid gap-3 md:grid-cols-4"><FuelField label="Empresa"><select className="input mt-1" value={companyId} onChange={(e)=>setCompanyId(e.target.value)}>{companies.map((c)=><option key={c.id} value={c.id}>{c.tradeName}</option>)}</select></FuelField><FuelField label="PerÃ­odo inicial"><input type="date" className="input mt-1" value={from} onChange={(e)=>setFrom(e.target.value)}/></FuelField><FuelField label="PerÃ­odo final"><input type="date" className="input mt-1" value={to} onChange={(e)=>setTo(e.target.value)}/></FuelField><div className="flex items-end gap-2"><button onClick={()=>loadReport()} className="btn-primary flex-1"><Search size={17}/>{loading?"Carregando...":"Aplicar"}</button><button onClick={()=>window.print()} className="btn-secondary"><Printer size={17}/></button></div></div></section>
    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Painel mensal de gestÃ£o</h3><p>{from.split("-").reverse().join("/")} a {to.split("-").reverse().join("/")} â€¢ dados consolidados do sistema</p></div><img src="/assets/sepco1-logo-template.png" alt="SEPCO1" className="h-12 max-w-48 object-contain"/></div><div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4"><Mini value={String(s.equipmentTotal||0)} label="Total de equipamentos"/><Mini value={String(s.activeEquipment||0)} label="Ativos"/><Mini value={`${((s.efficiency||0)*100).toFixed(1)}%`} label="Ãndice de eficiÃªncia"/><Mini value={money(s.totalCompanyCostCents||0)} label="Custo total da empresa"/></div><div className="grid gap-3 border-t border-slate-200 p-5 sm:grid-cols-2 xl:grid-cols-4"><Mini value={money(s.rentCents||0)} label="LocaÃ§Ã£o"/><Mini value={money(s.fuelCents||0)} label="Abastecimento"/><Mini value={money(s.quickCompanyCents||0)} label="ServiÃ§os rÃ¡pidos pagos pela empresa"/><div className="rounded-xl border-2 border-red-200 bg-red-50 p-4"><div className="text-sm font-bold text-red-800">ManutenÃ§Ã£o direta SEPCO1</div><div className="mt-2 text-2xl font-black text-red-900">{money(s.directMaintenanceCents||0)}</div><div className="mt-1 text-xs text-red-700">Pago pela empresa e nÃ£o descontado do locador</div></div></div><div className="grid gap-3 border-t border-slate-200 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4"><Mini value={money(s.lessorReimbursementCents||0)} label="Reembolso ao locador"/><Mini value={money(s.lessorDiscountCents||0)} label="Cobrado/descontado do locador"/><Mini value={String(s.idle||0)} label="Dias Ã  disposiÃ§Ã£o"/><Mini value={String(s.maintenance||0)} label="Dias em manutenÃ§Ã£o"/></div></section>
    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Central de relatÃ³rios</h3><p>Escolha o relatÃ³rio, consulte, imprima ou exporte.</p></div></div><div className="grid gap-px bg-slate-200 md:grid-cols-2 xl:grid-cols-3">{reports.map(([name,desc,group])=><button key={name} onClick={()=>setSelectedReport(name)} className={`flex items-center gap-3 p-4 text-left ${selectedReport===name?"bg-blue-50 ring-2 ring-inset ring-blue-500":"bg-white hover:bg-slate-50"}`}><div className="iconbox blue"><FileSpreadsheet size={19}/></div><div className="min-w-0 flex-1"><div className="font-semibold">{name}</div><div className="text-sm text-slate-500">{desc}</div></div><Badge tone="blue">{group}</Badge></button>)}</div></section>
    {selectedReport !== "Painel mensal de gestÃ£o" && selectedReport !== "ApropriaÃ§Ã£o de equipamentos" && <section className="panel overflow-hidden"><div className="panel-head"><div><h3>{selectedReport}</h3><p>{rows.length} registro(s) no perÃ­odo</p></div><div className="flex gap-2"><button onClick={()=>window.print()} className="btn-secondary"><Printer size={17}/>PDF</button><button onClick={exportReport} className="btn-primary"><FileSpreadsheet size={17}/>Excel</button></div></div><div className="overflow-x-auto"><table className="min-w-[900px]"><thead><tr>{selectedReport==="Controle de pneus"?<><th>O.S.</th><th>Data</th><th>Frota / placa</th><th>Pneu anterior</th><th>Pneu atual</th><th>DOT</th><th>CondiÃ§Ã£o</th><th>Destino</th><th>Fornecedor</th><th className="text-right">Valor</th></>:selectedReport==="Controle de baterias"?<><th>O.S.</th><th>Data</th><th>Frota / placa</th><th>Certificado</th><th>Nota fiscal</th><th>Fornecedor</th><th className="text-right">Valor</th><th>ObservaÃ§Ã£o</th></>:selectedReport==="Ãndice de eficiÃªncia"?<><th>Frota / placa</th><th>Equipamento</th><th>T</th><th>D</th><th>M</th><th>AB</th><th>EficiÃªncia</th></>:<><th>Frota / placa</th><th>Equipamento</th><th className="text-right">CombustÃ­vel</th><th className="text-right">ServiÃ§os rÃ¡pidos</th><th className="text-right">ManutenÃ§Ã£o direta</th><th className="text-right">Total</th></>}</tr></thead><tbody>{rows.length?rows.map((r:any,i:number)=><tr key={i}>{selectedReport==="Controle de pneus"?<><td>{r.orderNumber}</td><td>{r.date}</td><td>{r.fleetNumber} â€¢ {r.plate}</td><td>{r.previousIdentification||"â€”"}</td><td>{r.currentIdentification||"â€”"}</td><td>{r.dot||"â€”"}</td><td>{r.condition||"â€”"}</td><td>{r.destination||"â€”"}</td><td>{r.supplier||"â€”"}</td><td className="text-right">{money(r.valueCents)}</td></>:selectedReport==="Controle de baterias"?<><td>{r.orderNumber}</td><td>{r.date}</td><td>{r.fleetNumber} â€¢ {r.plate}</td><td>{r.certificate||"â€”"}</td><td>{r.invoice||"â€”"}</td><td>{r.supplier||"â€”"}</td><td className="text-right">{money(r.valueCents)}</td><td>{r.observation||"â€”"}</td></>:selectedReport==="Ãndice de eficiÃªncia"?<><td>{r.fleetNumber} â€¢ {r.plate}</td><td>{r.description}</td><td>{r.worked}</td><td>{r.idle}</td><td>{r.maintenance}</td><td>{r.allowance}</td><td className="font-bold">{(r.efficiency*100).toFixed(1)}%</td></>:<><td>{r.fleetNumber} â€¢ {r.plate}</td><td>{r.description}</td><td className="text-right">{money(r.fuelCents)}</td><td className="text-right">{money(r.quickCents)}</td><td className="text-right">{money(r.directMaintenanceCents)}</td><td className="text-right font-bold">{money(r.totalCents)}</td></>}</tr>):<tr><td colSpan={12} className="py-8 text-center text-slate-500">Nenhum lanÃ§amento encontrado neste perÃ­odo.</td></tr>}</tbody></table></div></section>}
*/
  const [period, setPeriod] = useState("21/08/2026 a 20/09/2026");
  const [project, setProject] = useState("Todos os centros de custo");
  const [selectedReport, setSelectedReport] = useState("Despesas da frota");
  const [reportCompanies, setReportCompanies] = useState<any[]>([]), [reportCompanyId, setReportCompanyId] = useState("");
  const [reportRows, setReportRows] = useState<any[]>([]), [reportMessage, setReportMessage] = useState(""), [reportLoading, setReportLoading] = useState(false), [reportData, setReportData] = useState<any>(null);
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const list=data.companies||[]; setReportCompanies(list); if(list[0]) setReportCompanyId(list[0].id); }).catch(()=>setReportMessage("NÃ£o foi possÃ­vel carregar as empresas.")); }, []);
  const periodDates = () => { const match=period.match(/(\d{2})\/(\d{2})\/(\d{4}) a (\d{2})\/(\d{2})\/(\d{4})/); return match ? { from:`${match[3]}-${match[2]}-${match[1]}`, to:`${match[6]}-${match[5]}-${match[4]}` } : { from:"",to:"" }; };
  async function generateSelectedReport(name=selectedReport) {
    if(!reportCompanyId) return; setReportLoading(true); setReportMessage(""); setReportRows([]);
    try { const {from,to}=periodDates();
      if(["Gastos por fornecedor e notas pagas","Controle de pneus","Controle de baterias","Custo de veÃ­culos","Contrato x despesas","Despesas da frota"].includes(name)) { const response=await fetch(`/api/reports?companyId=${encodeURIComponent(reportCompanyId)}&from=${from}&to=${to}`), payload=await response.json(); if(!response.ok) throw new Error(payload.error); setReportData(payload);
        if(name==="Gastos por fornecedor e notas pagas") setReportRows((payload.invoiceDetails||[]).map((r:any)=>({Fornecedor:r.supplierName,"Nota fiscal":r.invoiceNumber,EmissÃ£o:r.issueDate,Vencimento:r.dueDate||"â€”","Centro de custo":r.costCenter,"Valor da NF":money(r.totalCents),Pago:money(r.paidCents),"A pagar":money(Math.max(r.payableCents,r.totalCents-r.paidCents)),SituaÃ§Ã£o:r.paymentStatus})));
        else if(name==="Controle de pneus") setReportRows((payload.tires||[]).map((r:any)=>({"O.S.":r.orderNumber,Data:r.date,Frota:r.fleetNumber,Placa:r.plate,"Pneu anterior":r.previousIdentification||"â€”","Pneu atual":r.currentIdentification||"â€”",DOT:r.dot||"â€”",CondiÃ§Ã£o:r.condition||"â€”",Destino:r.destination||"â€”",Fornecedor:r.supplier||"â€”",Valor:money(r.valueCents),ObservaÃ§Ã£o:r.observation||"â€”"})));
        else if(name==="Controle de baterias") setReportRows((payload.batteries||[]).map((r:any)=>({"O.S.":r.orderNumber,Data:r.date,Frota:r.fleetNumber,Placa:r.plate,Certificado:r.certificate||"â€”","Nota fiscal":r.invoice||"â€”",Fornecedor:r.supplier||"â€”",Valor:money(r.valueCents),ObservaÃ§Ã£o:r.observation||"â€”"})));
        else if(name==="Custo de veÃ­culos") setReportRows((payload.vehicleCosts||[]).map((r:any)=>({Frota:r.fleetNumber,Placa:r.plate,Equipamento:r.description,LocaÃ§Ã£o:money(r.rentCents),CombustÃ­vel:money(r.fuelCents),"ServiÃ§os rÃ¡pidos":money(r.quickCents),"ManutenÃ§Ã£o direta":money(r.directMaintenanceCents),"Custo total":money(r.totalCents)})));
        else if(name==="Contrato x despesas") setReportRows((payload.contractExpenses||[]).map((r:any)=>({Contrato:r.contractNumber,Objeto:r.contractObject,Locador:r.supplierName||"â€”",Obra:r.projectName||"â€”","Valor contratual no perÃ­odo":money(r.contractCents),Despesas:money(r.expenseCents),Saldo:money(r.balanceCents)})));
        else setReportRows([{Grupo:"LocaÃ§Ã£o",Valor:money(payload.summary?.rentCents||0)},{Grupo:"Abastecimento",Valor:money(payload.summary?.fuelCents||0)},{Grupo:"ServiÃ§os rÃ¡pidos",Valor:money(payload.summary?.quickCompanyCents||0)},{Grupo:"ManutenÃ§Ã£o direta",Valor:money(payload.summary?.directMaintenanceCents||0)}]);
      } else if(name==="ComposiÃ§Ã£o de Equipamento") { const response = await fetch(`/api/equipment?companyId=${encodeURIComponent(reportCompanyId)}`), payload = await response.json(); if(!response.ok) throw new Error(payload.error || "Erro ao carregar equipamentos."); setReportRows((payload.equipment || []).map((eq: any, idx: number) => { const isDemob = eq.status === "demobilized" || Boolean(eq.departureDate); const obsMap: Record<string, string> = {}; String(eq.observation || "").split("|").forEach((part: string) => { const [k, ...rest] = part.split(":"); if (k && rest.length) obsMap[k.trim()] = rest.join(":").trim(); }); return { "SituaÃ§Ã£o": isDemob ? "DESMOBILIZADO" : "ATIVO", "Item": obsMap["Item"] || String(idx + 1), "Centro de Custo / Canteiro (Local)": eq.costCenter || eq.projectName || "â€”", "Placa": eq.plate || "â€”", "ID / Frota": eq.fleetNumber || "â€”", "Tipo Equipamento": eq.equipmentType || "â€”", "Marca": eq.brand || "â€”", "Modelo": eq.model || "â€”", "Ano": eq.manufactureYear || "â€”", "Tipo Frota": eq.ownershipType === "leased" ? "LOCADA" : "PRÃ“PRIA", "Motorista / Operador": eq.operatorName || "â€”", "FunÃ§Ã£o": obsMap["FunÃ§Ã£o"] || "â€”", "MatrÃ­cula": obsMap["MatrÃ­cula"] || "â€”", "Encarregado": obsMap["Encarregado"] || eq.supervisorName || "â€”", "Supervisor": obsMap["Supervisor"] || "â€”", "Frente de ServiÃ§o": eq.workFront || "â€”", "Disciplina": obsMap["Disciplina"] || "â€”", "Locador": eq.lessorName || eq.ownerName || "â€”", "Data Chegada": eq.arrivalDate || "â€”", "Data InÃ­cio": obsMap["Data InÃ­cio"] || eq.arrivalDate || "â€”", "Data Final": obsMap["Data Final"] || eq.departureDate || "â€”", "MÃªs InÃ­cio": obsMap["MÃªs InÃ­cio"] || "â€”", "Vlr. LocaÃ§Ã£o": money(eq.monthlyRentCents || 0), "Vlr. Mob/Desmob.": obsMap["Vlr. Mob/Desmob."] || "â€”", "Limite Hora MÃªs": obsMap["Limite Hora MÃªs"] || "â€”", "Dt. Prev. Desmob.": obsMap["Dt. Prev. Desmob."] || "â€”", "Dt. Desmob.": eq.departureDate || "â€”", "Reg. CNH": obsMap["Reg. CNH"] || "â€”", "Val. CNH": obsMap["Val. CNH"] || "â€”", "NÂº Contrato": eq.contractNumber || "â€”", "Tipo Faturamento": obsMap["Tipo Faturamento"] || "â€”", "ObservaÃ§Ã£o": obsMap["Obs."] || eq.observation || "â€”" }; })); } else if(name==="Ãndice de eficiÃªncia" || name==="Partes diÃ¡rias") { const response=await fetch(`/api/daily-parts?companyId=${encodeURIComponent(reportCompanyId)}&from=${from}&to=${to}`), payload=await response.json(); if(!response.ok) throw new Error(payload.error); const entries=payload.entries||[]; if(name==="Partes diÃ¡rias") setReportRows(entries.map((r:any)=>({Data:r.entryDate,Frota:r.fleetNumber,Placa:r.plate,Equipamento:r.description,Status:r.status,"KM inicial":r.kilometerStart??"","KM final":r.kilometerEnd??""}))); else { const map=new Map<string,any>(); entries.forEach((r:any)=>{const x=map.get(r.equipmentId)||{Frota:r.fleetNumber,Placa:r.plate,Equipamento:r.description,T:0,D:0,M:0,AB:0};x[r.status]=(x[r.status]||0)+1;map.set(r.equipmentId,x)}); setReportRows([...map.values()].map((r:any)=>({...r,"EficiÃªncia":`${((r.T/Math.max(1,r.T+r.D+r.M))*100).toFixed(1)}%`}))); }
      } else if(name==="Estoque e consumo") {
  const [invRes, ordRes, prodRes] = await Promise.all([
    fetch(`/api/invoices?companyId=${encodeURIComponent(reportCompanyId)}`),
    fetch(`/api/maintenance?companyId=${encodeURIComponent(reportCompanyId)}`),
    fetch(`/api/products?companyId=${encodeURIComponent(reportCompanyId)}`)
  ]);
  const [invData, ordData, prodData] = await Promise.all([invRes.json(), ordRes.json(), prodRes.json()]);
  const invoicesList = invData.invoices || [];
  const ordersList = ordData.orders || [];
  const productsList = prodData.products || [];
  const invDetails = await Promise.all(invoicesList.filter((inv: any) => inv.stockUpdated).map(async (inv: any) => { const r = await fetch(`/api/invoices?companyId=${encodeURIComponent(reportCompanyId)}&invoiceId=${encodeURIComponent(inv.id)}`); const d = await r.json(); return { inv, items: d.items || [] }; }));
  const ordDetails = await Promise.all(ordersList.map(async (o: any) => { const r = await fetch(`/api/maintenance/items?companyId=${encodeURIComponent(reportCompanyId)}&orderId=${encodeURIComponent(o.id)}`); const d = await r.json(); return { o, items: d.items || [] }; }));
  const stockMap = new Map<string, any>();
  const normKey = (pid: any, desc: any) => pid ? `id:${pid}` : `desc:${String(desc || "").trim().toLowerCase()}`;
  productsList.forEach((pr: any) => { stockMap.set(`id:${pr.id}`, { Produto: pr.name, Categoria: pr.category || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }); });
  invDetails.forEach(({ items }: any) => { items.forEach((it: any) => { if (!it.stockEntry) return; const k = normKey(it.productId, it.description); const cur = stockMap.get(k) || { Produto: it.description, Categoria: it.category || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }; cur.Entradas += Number(it.quantity || 0); stockMap.set(k, cur); }); });
  ordDetails.forEach(({ o, items }: any) => { items.forEach((it: any) => { const k = normKey(it.productId, it.productService); const cur = stockMap.get(k); if (!cur && !it.productId) return; const row = cur || { Produto: it.productService, Categoria: it.serviceClass || "â€”", Entradas: 0, "SaÃ­das (O.S.)": 0, Saldo: 0, "Ãšltima O.S. / AplicaÃ§Ã£o": "â€”" }; row["SaÃ­das (O.S.)"] += Number(it.quantity || 0); row["Ãšltima O.S. / AplicaÃ§Ã£o"] = `O.S. ${o.orderNumber} (${o.fleetNumber || "Frota"})`; stockMap.set(k, row); }); });
  setReportRows([...stockMap.values()].filter((r) => r.Entradas > 0 || r["SaÃ­das (O.S.)"] > 0).map((r) => ({ ...r, Saldo: Number((r.Entradas - r["SaÃ­das (O.S.)"]).toFixed(2)), Entradas: Number(r.Entradas.toFixed(2)), "SaÃ­das (O.S.)": Number(r["SaÃ­das (O.S.)"].toFixed(2)) })));
} else if(name==="Controle de pneus" || name==="Controle de baterias" || name==="ManutenÃ§Ã£o corretiva" || name==="ManutenÃ§Ã£o preventiva" || name==="Fornecimento por perÃ­odo" || name==="Custo por equipamento" || name==="Descarte de pneus") { const response=await fetch(`/api/maintenance?companyId=${encodeURIComponent(reportCompanyId)}`), payload=await response.json(); if(!response.ok) throw new Error(payload.error); const orders=(payload.orders||[]).filter((o:any)=>o.startedAt>=from&&o.startedAt<=to); const groups=await Promise.all(orders.map(async(o:any)=>{const rr=await fetch(`/api/maintenance/items?companyId=${encodeURIComponent(reportCompanyId)}&orderId=${encodeURIComponent(o.id)}`),dd=await rr.json();return (dd.items||[]).map((i:any)=>({o,i}))})); const items=groups.flat();
        if(name==="Controle de pneus"||name==="Descarte de pneus") setReportRows(items.filter(({i}:any)=>i.tireCurrentIdentification||i.tirePreviousIdentification||i.tireDot).filter(({i}:any)=>name!=="Descarte de pneus"||i.tireRemovedDestination==="discard").map(({o,i}:any)=>({"O.S.":o.orderNumber,Data:o.closedAt||o.startedAt,Frota:o.fleetNumber,Placa:o.plate,"Pneu anterior":i.tirePreviousIdentification||"â€”","Pneu atual":i.tireCurrentIdentification||"â€”",DOT:i.tireDot||"â€”",CondiÃ§Ã£o:i.tireCondition||"â€”",Destino:i.tireRemovedDestination||"â€”",Fornecedor:i.supplierName||"â€”",Valor:money(i.totalCents)})));
        else if(name==="Controle de baterias") setReportRows(items.filter(({i}:any)=>i.batteryCertificateNumber||i.batteryInvoiceNumber).map(({o,i}:any)=>({"O.S.":o.orderNumber,Data:o.closedAt||o.startedAt,Frota:o.fleetNumber,Placa:o.plate,Certificado:i.batteryCertificateNumber||"â€”","Nota fiscal":i.batteryInvoiceNumber||i.invoiceNumber||"â€”",Fornecedor:i.supplierName||"â€”",Valor:money(i.totalCents),ObservaÃ§Ã£o:i.observation||"â€”"})));
        else setReportRows(items.filter(({o}:any)=>name!=="ManutenÃ§Ã£o preventiva"||String(o.maintenanceType).toLowerCase().includes("prevent")).filter(({o}:any)=>name!=="ManutenÃ§Ã£o corretiva"||!String(o.maintenanceType).toLowerCase().includes("prevent")).map(({o,i}:any)=>({"O.S.":o.orderNumber,Data:o.closedAt||o.startedAt,Frota:o.fleetNumber,Placa:o.plate,DescriÃ§Ã£o:i.productService,Fornecedor:i.supplierName||"ESTOQUE",Pagamento:i.paymentResponsibility==="company"?"SEPCO1":i.paymentResponsibility==="lessor"?"Reembolso ao locador":"Desconto do locador",Valor:money(i.totalCents)})));
      } else { setReportRows([{Grupo:"LocaÃ§Ã£o",Valor:money(Math.round(rent*100))},{Grupo:"Abastecimento",Valor:money(Math.round(fuel*100))},{Grupo:"Borracharia e lava-jato",Valor:money(Math.round(tireWash*100))},{Grupo:"ManutenÃ§Ã£o direta SEPCO1",Valor:money(Math.round(maintenanceSEPCO1*100))}]); }
    } catch(error:any) { setReportMessage(error?.message||"NÃ£o foi possÃ­vel gerar o relatÃ³rio."); } finally { setReportLoading(false); }
  }
  async function exportSelectedReport() { if(!reportRows.length) return setReportMessage("Gere o relatÃ³rio antes de exportar."); if (selectedReport === "ComposiÃ§Ã£o de Equipamento") { const XLSX = await import("xlsx"), wb = XLSX.utils.book_new(), ativos = reportRows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = reportRows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(ativos.length ? ativos : [{ Info: "Nenhum ativo" }]), "Ativos"); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(desmob.length ? desmob : [{ Info: "Nenhum desmobilizado" }]), "Desmobilizados"); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(reportRows), "Composicao_Geral"); XLSX.writeFile(wb, "Composicao_de_Equipamento.xlsx"); return; } const headers=Object.keys(reportRows[0]),csv=[headers.join(";"),...reportRows.map((row:any)=>headers.map((key)=>`"${String(row[key]??"").replace(/"/g,'""')}"`).join(";"))].join("\n"),blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`${selectedReport.replace(/\s+/g,"_")}.csv`;a.click();URL.revokeObjectURL(url); }
  const rent = (reportData?.summary?.rentCents||0)/100;
  const fuel = (reportData?.summary?.fuelCents||0)/100;
  const tireWash = (reportData?.summary?.quickCompanyCents||0)/100;
  const maintenanceSEPCO1 = (reportData?.summary?.directMaintenanceCents||0)/100;
  const maintenanceGeneral = (reportData?.summary?.directMaintenanceCents||0)/100 + (reportData?.summary?.lessorReimbursementCents||0)/100 + (reportData?.summary?.lessorDiscountCents||0)/100;
  const workCost = fuel + tireWash;
  const totalExpense = rent + workCost + maintenanceSEPCO1;
  function setModal() { const content = `RELATÃ“RIO;${selectedReport}\nOBRA;${project}\nPERÃODO;${period}\nLOCAÃ‡ÃƒO;${rent.toFixed(2)}\nCUSTOS DA OBRA;${workCost.toFixed(2)}\nMANUTENÃ‡ÃƒO SEPCO1;${maintenanceSEPCO1.toFixed(2)}\nDESPESA TOTAL;${totalExpense.toFixed(2)}`, blob = new Blob(["\ufeff" + content], { type: "text/csv;charset=utf-8" }), url = URL.createObjectURL(blob), anchor = document.createElement("a"); anchor.href = url; anchor.download = `${selectedReport.replace(/\s+/g, "_")}.csv`; anchor.click(); URL.revokeObjectURL(url); }
  const reports = [
    ["ComposiÃ§Ã£o de Equipamento", "Frota completa (Ativos e Desmobilizados separados) em Excel e PDF", "GestÃ£o"],
    ["Despesas da frota", "LocaÃ§Ã£o + custos da obra + manutenÃ§Ã£o", "Financeiro"],
    ["Gastos por fornecedor e notas pagas", "Notas fiscais, valores pagos, pendentes e fornecedor", "Financeiro"],
    ["Custo de veÃ­culos", "LocaÃ§Ã£o, combustÃ­vel, serviÃ§os e manutenÃ§Ã£o por veÃ­culo", "GestÃ£o"],
    ["Contrato x despesas", "Comparativo do valor contratual com as despesas vinculadas", "Contratos"],
    ["ApropriaÃ§Ã£o de equipamentos", "MediÃ§Ã£o mensal em uma pÃ¡gina A4", "MediÃ§Ã£o"],
    ["Ãndice de eficiÃªncia", "Disponibilidade e utilizaÃ§Ã£o por equipamento", "Operacional"],
    ["Partes diÃ¡rias", "HistÃ³rico de T, D, M e AB", "Operacional"],
    ["ManutenÃ§Ã£o preventiva", "Programadas por KM, horÃ­metro e data", "ManutenÃ§Ã£o"],
    ["ManutenÃ§Ã£o corretiva", "OcorrÃªncias, dias parados e valores", "ManutenÃ§Ã£o"],
    ["Fornecimento por perÃ­odo", "Fornecedor, categoria, O.S., NF e centro de custo", "Financeiro"],
    ["MediÃ§Ãµes por locadora", "Medido, desconto, reembolso e saldo", "Contratos"],
    ["Estoque e consumo", "Entradas, saÃ­das, saldo e aplicaÃ§Ã£o", "Suprimentos"],
    ["Controle de pneus", "Pneu anterior e atual, DOT, condiÃ§Ã£o, estoque e descarte", "Pneus"],
    ["Controle de baterias", "Certificado, nota fiscal, aplicaÃ§Ã£o e histÃ³rico por equipamento", "Baterias"],
    ["Descarte de pneus", "Data, identificaÃ§Ã£o, motivo, destino e responsÃ¡vel", "Ambiental"],
  ];
  return <div className="space-y-5">
    <section className="panel p-5">
      <div className="grid gap-3 md:grid-cols-4">
        <FuelField label="Empresa"><select className="input mt-1" value={reportCompanyId} onChange={(e)=>setReportCompanyId(e.target.value)}>{reportCompanies.map((row)=><option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>

        <FuelField label="Obra / canteiro"><select className="input mt-1" value={project} onChange={(e) => setProject(e.target.value)}><option>Todos os centros de custo</option><option>Canto do Buriti</option><option>ColÃ´nia do Gurgueia</option><option>UruÃ§uÃ­</option><option>Ribeiro GonÃ§alves</option></select></FuelField>

        <FuelField label="PerÃ­odo"><select className="input mt-1" value={period} onChange={(e) => setPeriod(e.target.value)}><option>21/08/2026 a 20/09/2026</option><option>21/07/2026 a 20/08/2026</option><option>21/06/2026 a 20/07/2026</option></select></FuelField>

        <div className="flex items-end gap-2"><button onClick={()=>generateSelectedReport()} className="btn-primary flex-1"><Search size={17}/>{reportLoading?"Gerando...":"Aplicar"}</button><button onClick={exportSelectedReport} className="btn-secondary" aria-label="Exportar"><FileSpreadsheet size={17}/></button><button onClick={()=>window.print()} className="btn-secondary" aria-label="Imprimir"><Printer size={17}/></button></div>
      </div>
    </section>

    <section className="panel overflow-hidden">
      <div className="panel-head"><div><h3>Despesas da frota</h3><p>{period} â€¢ {project}</p></div><Badge tone="blue">Regime de despesas</Badge></div>
      <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 p-4"><div className="text-sm font-medium text-slate-500">LocaÃ§Ã£o</div><div className="mt-2 text-2xl font-bold">{money(Math.round(rent * 100))}</div><div className="mt-1 text-xs text-slate-400">MediÃ§Ã£o dos equipamentos locados</div></div>
        <div className="rounded-xl border border-slate-200 p-4"><div className="text-sm font-medium text-slate-500">Custos da obra</div><div className="mt-2 text-2xl font-bold">{money(Math.round(workCost * 100))}</div><div className="mt-1 text-xs text-slate-400">Abastecimento + borracharia + lava-jato</div></div>
        <div className="rounded-xl border border-slate-200 p-4"><div className="text-sm font-medium text-slate-500">ManutenÃ§Ã£o SEPCO1</div><div className="mt-2 text-2xl font-bold">{money(Math.round(maintenanceSEPCO1 * 100))}</div><div className="mt-1 text-xs text-slate-400">Pagamento direto da empresa</div></div>
        <div className="rounded-xl bg-[#0b1930] p-4 text-white"><div className="text-sm font-medium text-slate-300">Despesa total</div><div className="mt-2 text-2xl font-bold">{money(Math.round(totalExpense * 100))}</div><div className="mt-1 text-xs text-slate-300">Sem duplicar reembolsos da mediÃ§Ã£o</div></div>
      </div>
      <div className="overflow-x-auto border-t border-slate-200"><table><thead><tr><th>Grupo</th><th>ComposiÃ§Ã£o</th><th className="text-right">Valor</th><th>Tratamento</th></tr></thead><tbody>
        <tr><td className="font-semibold">LocaÃ§Ã£o</td><td>MediÃ§Ã£o mensal dos contratos</td><td className="text-right font-semibold">{money(Math.round(rent * 100))}</td><td><Badge tone="blue">Despesa contratual</Badge></td></tr>
        <tr><td className="font-semibold">Custo da obra</td><td>Abastecimento {money(Math.round(fuel * 100))} + borracharia/lava-jato {money(Math.round(tireWash * 100))}</td><td className="text-right font-semibold">{money(Math.round(workCost * 100))}</td><td><Badge tone="amber">Despesa operacional</Badge></td></tr>
        <tr><td className="font-semibold">ManutenÃ§Ã£o SEPCO1</td><td>PeÃ§as e serviÃ§os pagos diretamente</td><td className="text-right font-semibold">{money(Math.round(maintenanceSEPCO1 * 100))}</td><td><Badge tone="red">Despesa direta</Badge></td></tr>
        <tr><td className="font-semibold">ManutenÃ§Ã£o geral</td><td>SEPCO1 + avarias + reembolsos</td><td className="text-right font-semibold">{money(Math.round(maintenanceGeneral * 100))}</td><td><Badge tone="green">Indicador gerencial</Badge></td></tr>
      </tbody></table></div>
      <div className="border-t border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900"><strong>Regra financeira:</strong> manutenÃ§Ã£o geral Ã© exibida para controle, mas nÃ£o Ã© somada novamente Ã  despesa total quando o reembolso jÃ¡ estiver dentro da mediÃ§Ã£o de locaÃ§Ã£o.</div>
    </section>

    <section className="panel overflow-hidden"><div className="panel-head"><div><h3>Central de relatÃ³rios</h3><p>RelatÃ³rios ativos para consulta, impressÃ£o e exportaÃ§Ã£o.</p></div></div><div className="grid gap-px bg-slate-200 md:grid-cols-2">{reports.map(([name, desc, group]) => <button key={name} onClick={() => { setSelectedReport(name); generateSelectedReport(name); }} className={`flex items-center gap-3 p-4 text-left ${selectedReport === name ? "bg-blue-50 ring-2 ring-inset ring-blue-500" : "bg-white hover:bg-slate-50"}`}><div className="iconbox blue"><FileText size={19}/></div><div className="min-w-0 flex-1"><div className="font-semibold">{name}</div><div className="text-sm text-slate-500">{desc}</div></div><Badge tone="blue">{group}</Badge><ChevronRight size={18} className="text-slate-400"/></button>)}</div><div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 p-5"><div><div className="text-xs font-bold uppercase text-slate-500">RelatÃ³rio selecionado</div><div className="text-lg font-black">{selectedReport}</div><div className="text-sm text-slate-500">{project} â€¢ {period}</div></div><div className="flex gap-2"><button onClick={() => { if (selectedReport === "ComposiÃ§Ã£o de Equipamento" && reportRows.length) { const ativos = reportRows.filter((r: any) => r["SituaÃ§Ã£o"] === "ATIVO"), desmob = reportRows.filter((r: any) => r["SituaÃ§Ã£o"] === "DESMOBILIZADO"), cols = ["Item","Centro de Custo / Canteiro (Local)","Placa","ID / Frota","Tipo Equipamento","Marca","Modelo","Ano","Tipo Frota","Motorista / Operador","FunÃ§Ã£o","Encarregado","Frente de ServiÃ§o","Locador","Data Chegada","Dt. Desmob.","Vlr. LocaÃ§Ã£o","NÂº Contrato"], mk = (t: string, rs: any[]) => `<h2>${t} (${rs.length})</h2><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rs.map(r=>`<tr>${cols.map(c=>`<td>${r[c]||"â€”"}</td>`).join("")}</tr>`).join("")}</tbody></table>`, w = window.open("", "_blank"); if (w) { w.document.write(`<html><head><title>COMPOSIÃ‡ÃƒO DE EQUIPAMENTO</title><style>body{font-family:Arial,sans-serif;font-size:10px;padding:14px}h1{font-size:17px;margin:0 0 4px}h2{font-size:13px;margin:16px 0 6px;color:#0b1930}table{width:100%;border-collapse:collapse}th,td{border:1px solid #cbd5e1;padding:4px 5px;text-align:left}th{background:#f1f5f9}@media print{@page{size:landscape;margin:8mm}}</style></head><body><h1>COMPOSIÃ‡ÃƒO DE EQUIPAMENTO</h1><div>EmissÃ£o: ${new Date().toLocaleDateString("pt-BR")} Â· Total: ${reportRows.length} (Ativos: ${ativos.length} | Desmobilizados: ${desmob.length})</div>${mk("1. EQUIPAMENTOS ATIVOS", ativos)}${mk("2. EQUIPAMENTOS DESMOBILIZADOS", desmob)}<script>window.onload=()=>window.print()</script></body></html>`); w.document.close(); return; } } window.print(); }} className="btn-secondary"><Printer size={17}/>Imprimir / PDF</button><button onClick={exportSelectedReport} className="btn-primary"><FileSpreadsheet size={17}/>Exportar Excel</button></div></div>{reportMessage&&<div className="border-t border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-900">{reportMessage}</div>}{reportRows.length>0&&<div className="overflow-x-auto border-t border-slate-200"><table className="min-w-[900px]"><thead><tr>{Object.keys(reportRows[0]).map((key)=><th key={key}>{key}</th>)}</tr></thead><tbody>{reportRows.map((row,index)=><tr key={index}>{Object.keys(reportRows[0]).map((key)=><td key={key}>{String(row[key]??"")}</td>)}</tr>)}</tbody></table></div>}</section>
  </div>;
}

function CentralAdminPage({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const actions: { title: string; text: string; screen: Screen; icon: any; tone: string }[] = [
    { title: "Empresas", text: "Cadastrar e selecionar empresas administradas.", screen: "Empresas", icon: Building2, tone: "blue" },
    { title: "UsuÃ¡rios e permissÃµes", text: "Definir mÃ³dulos e aÃ§Ãµes permitidas por usuÃ¡rio.", screen: "UsuÃ¡rios e permissÃµes", icon: ShieldCheck, tone: "red" },
    { title: "Produtos e cadastros", text: "Produtos, categorias, centros de custo, fornecedores e parÃ¢metros.", screen: "Cadastros", icon: Package, tone: "amber" },
    { title: "Backup e sincronizaÃ§Ã£o", text: "Criar cÃ³pias por empresa e acompanhar lanÃ§amentos offline.", screen: "Backup e sincronizaÃ§Ã£o", icon: DatabaseBackup, tone: "green" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {actions.map((item) => {
        const Icon = item.icon;
        return <button key={item.title} onClick={() => setScreen(item.screen)} className="panel p-5 text-left transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
          <div className={`iconbox ${item.tone}`}><Icon size={21} /></div>
          <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
          <p className="mt-1 min-h-12 text-sm text-slate-500">{item.text}</p>
          <div className="mt-4 flex items-center text-sm font-bold text-blue-700">Acessar <ChevronRight size={17} className="ml-auto" /></div>
        </button>;
      })}
    </div>
  );
}

const masterTypes = [
  ["produto", "Produtos"], ["categoria_produto", "Categorias de produtos"],
  ["centro_custo", "Centros de custos"], ["fornecedor", "Fornecedores"],
  ["cargo", "Cargos"], ["profissional", "Profissionais"], ["efetivo", "Efetivo / Colaboradores"],
  ["local_manutencao", "Locais de manutenÃ§Ã£o"], ["marca_equipamento", "Marcas de equipamentos"],
  ["modelo_equipamento", "Modelos de equipamentos"], ["tipo_equipamento", "Tipos de equipamentos"],
  ["tipo_manutencao", "Tipos de manutenÃ§Ã£o"], ["tipo_servico_manutencao", "Tipos de serviÃ§o de manutenÃ§Ã£o"], ["status_manutencao", "Status de manutenÃ§Ã£o"],
  ["tipo_contrato", "Tipos de contratos"], ["treinamento", "Treinamentos"],
  ["obra", "Obras/Projetos"], ["frente", "Frentes de trabalho"],
] as const;

function MasterDataPage() {
  const [openProfModal, setOpenProfModal] = useState(false);
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [type, setType] = useState("menu");
  const [records, setRecords] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [masterSortBy, setMasterSortBy] = useState<"code" | "name" | "description" | "status">("code");
  const [masterSortDirection, setMasterSortDirection] = useState<"asc" | "desc">("asc");
  const [masterStatusFilter, setMasterStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ code: "", name: "", description: "", active: true, contact: "", job: "", admission: "", exams: "", integration1: "", integration2: "", integration3: "", dismissal: "", cnh: "", cnhExpiry: "", professionalStatus: "Apto", observation: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const professionalFile = useRef<HTMLInputElement>(null);

  async function load(selectedCompany = companyId, selectedType = type) {
    if (!selectedCompany || !navigator.onLine || selectedType === "menu") return;
    const response = await fetch(`/api/master-data?companyId=${encodeURIComponent(selectedCompany)}&type=${encodeURIComponent(selectedType)}&_t=${Date.now()}`, { cache: "no-store" });
    const data = await response.json();
    if (response.ok) setRecords(data.records || []); else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os cadastros.");
  }
  useEffect(() => {
    fetch("/api/companies", { cache: "no-store" }).then(async (r) => { if (!r.ok) throw new Error(await r.text()); return r.json(); }).then((data) => {
      const rows = data.companies || []; setCompanies(rows);
      const savedCo = typeof window !== "undefined" ? localStorage.getItem("frota_master_co") : null; const sepco = rows.find((r: any) => /SEPCO/i.test(String(r.code || "") + " " + String(r.tradeName || ""))); const initCo = rows.find((r: any) => r.id === savedCo)?.id || sepco?.id || rows[0]?.id || "a9c9f0fc-237b-4bf0-b0ad-563bfd44c29e"; if (initCo) { setCompanyId(initCo); if (typeof window !== "undefined") localStorage.setItem("frota_master_co", initCo); load(initCo, type); }
    }).catch(() => setMessage("Conecte-se para carregar as empresas."));
  }, []);
  useEffect(() => { if (companyId) load(companyId, type); }, [type, companyId]); const nextMasterCode = String((Array.isArray(records) ? records : []).reduce((max, ri) => { const n1 = parseInt(String(ri.code || "").replace(/\D/g, ""), 10); return Number.isFinite(n1) && n1 > max ? n1 : max; }, 0) + 1).padStart(4, "0"); useEffect(() => { if (type !== "profissional" && !editingId) setForm((c: any) => c.code === nextMasterCode ? c : { ...c, code: nextMasterCode }); }, [type, editingId, nextMasterCode]);
  function reset() { setEditingId(null); setForm({ code: "", name: "", description: "", active: true, contact: "", job: "", admission: "", exams: "", integration1: "", integration2: "", integration3: "", dismissal: "", cnh: "", cnhExpiry: "", professionalStatus: "Apto", observation: "" }); }
  function edit(record: any) {
    let details: any = {}; try { details = JSON.parse(record.description || "{}"); } catch {}
    setEditingId(record.id); setForm({ code: record.code || "", name: record.name, description: (type === "profissional" || type === "efetivo") ? "" : record.description || "", active: record.active, contact: details.contact || "", job: details.job || "", admission: details.admission || "", exams: details.exams || "", integration1: details.integration1 || "", integration2: details.integration2 || "", integration3: details.integration3 || "", dismissal: details.dismissal || "", cnh: details.cnh || "", cnhExpiry: details.cnhExpiry || "", professionalStatus: details.professionalStatus || "Apto", observation: details.observation || "" });
  }
  async function save(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const description = (type === "profissional" || type === "efetivo") ? JSON.stringify({ contact: form.contact, job: form.job, admission: form.admission, exams: form.exams, integration1: form.integration1, integration2: form.integration2, integration3: form.integration3, dismissal: form.dismissal, cnh: form.cnh, cnhExpiry: form.cnhExpiry, professionalStatus: form.professionalStatus, observation: form.observation }) : form.description;
    const response = await offlineRequest("/api/master-data", { method: editingId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: form.code, name: form.name, description, active: form.active, id: editingId, companyId, type: type }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar.");
    setMessage(data.queued ? data.message : editingId ? "Cadastro atualizado." : "Cadastro incluÃ­do.");
    reset(); if (Array.isArray(data.records)) { setRecords(data.records); } else if (!data.queued) { await load(); }
  }
  async function remove(id: string) {
    if (!window.confirm("Confirma a exclusÃ£o deste cadastro?")) return;
    const response = await fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (response.ok) { setMessage("Cadastro excluÃ­do."); await load(); } else setMessage("NÃ£o foi possÃ­vel excluir. Verifique sua permissÃ£o.");
  }
  async function importProfessionals(file?: File) {
    if (!file || !companyId) return;
    setBusy(true); setMessage("Lendo a planilha de efetivo...");
    try {
      const XLSX = await import("xlsx");
      const workbook = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
      const targetSheets = workbook.SheetNames.includes("ATIVO") ? ["ATIVO"] : workbook.SheetNames; const sheet = workbook.Sheets[targetSheets[0]];
      const rows = targetSheets.flatMap((sName) => XLSX.utils.sheet_to_json<any[]>(workbook.Sheets[sName], { header: 1, defval: "", raw: false }));
      const normalize = (value: any) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toUpperCase();
      const headerIndex = rows.findIndex((row) => row.some((cell) => normalize(cell).startsWith("NOME")) );
      if (headerIndex < 0) throw new Error("NÃ£o encontrei as colunas NOME e FUNÃ‡ÃƒO.");
      const headers = rows[headerIndex].map(normalize);
      const col = (...names: string[]) => headers.findIndex((header) => names.some((name) => header === name || header.startsWith(name) || header.includes(name)));
      const indexes = { code: col("MATR", "RE"), name: col("NOME", "COLABORADOR", "FUNCIONARIO", "PROFISSIONAL"), job: col("FUNCAO"), admission: col("ADMISSAO"), integration1: col("INTEGRACAO 1"), integration2: col("INTEGRACAO 2"), integration3: col("INTEGRACAO 3"), observation: col("OBSERVACAO", "OBSERVACOES"), site: col("CANTEIRO"), cpf: col("CPF"), status: col("SITUACAO", "STATUS"), supervisor: col("SUPERVISOR"), laborType: col("MO DIR/IND"), sex: col("SEXO"), nationality: col("NACIONALIDADE"), city: col("CIDADE"), state: col("UF"), sector: col("SETOR"), team: col("EQUIPE") };
      const records = rows.slice(headerIndex + 1).map((row) => {
        const get = (index: number) => index >= 0 ? String(row[index] || "").trim() : "";
        const job = get(indexes.job), name = get(indexes.name);
        return { code: get(indexes.code), name, active: !/DEMITID/i.test(get(indexes.status)), description: JSON.stringify({ job, admission: get(indexes.admission), integration1: get(indexes.integration1), integration2: get(indexes.integration2), integration3: get(indexes.integration3), observation: get(indexes.observation), site: get(indexes.site), cpf: get(indexes.cpf), sourceStatus: get(indexes.status), supervisor: get(indexes.supervisor), laborType: get(indexes.laborType), sex: get(indexes.sex), nationality: get(indexes.nationality), city: get(indexes.city), state: get(indexes.state), sector: get(indexes.sector), team: get(indexes.team), professionalStatus: "Apto" }) };
       }).filter((row) => row.name);
      if (!records.length) throw new Error("Nenhum profissional vÃ¡lido foi encontrado.");
      let totalImported = 0; for (let offset = 0; offset < records.length; offset += 25) { const chunk = records.slice(offset, offset + 25); setMessage(`Importando profissionais: ${Math.min(offset + chunk.length, records.length)} de ${records.length}...`); const response = await fetch("/api/master-data", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, type: "profissional", records: chunk }) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || `Falha no lote ${Math.floor(offset / 25) + 1} (${response.status}).`); totalImported += Number(data.imported || chunk.length); }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "NÃ£o foi possÃ­vel importar.");
       setMessage(`${totalImported} profissionais do efetivo incluÃ­dos ou atualizados.`);
      await load(companyId, "profissional");
    } catch (error: any) {
      setMessage(error?.message || "NÃ£o foi possÃ­vel ler a planilha.");
    } finally {
      setBusy(false);
      if (professionalFile.current) professionalFile.current.value = "";
    }
  }
  const filtered = records
    .filter((record) => `${record.code || ""} ${record.name} ${record.description || ""}`.toLowerCase().includes(search.toLowerCase()))
    .filter((record) => masterStatusFilter === "all" || (masterStatusFilter === "active" ? record.active : !record.active))
    .sort((a, b) => {
      const value = (record: any) => masterSortBy === "status" ? (record.active ? "Ativo" : "Inativo") : String(record[masterSortBy] || "");
      const result = value(a).localeCompare(value(b), "pt-BR", { numeric: true, sensitivity: "base" });
      return masterSortDirection === "asc" ? result : -result;
    });
  const currentLabel = masterTypes.find(([value]) => value === type)?.[1] || "Cadastros";
  if (type === "menu") {
    const primary = [["obra", "Obras", "Contratos de obra, cliente, localizaÃ§Ã£o e vigÃªncia."], ["frente", "Frentes de serviÃ§o", "Frentes vinculadas Ã s obras."], ["centro_custo", "Centros de custo", "Centros de custo por obra."], ["fornecedor", "Fornecedores e locadores", "Pessoa fÃ­sica ou jurÃ­dica e dados de pagamento."], ["profissional", "Profissionais", "Condutores, operadores, admissÃµes, integraÃ§Ãµes e CNH."], ["produto", "Produtos e serviÃ§os", "PeÃ§as, pneus, filtros, lubrificantes e serviÃ§os."]] as const;
    const administrative = masterTypes.filter(([value]) => !["produto", "centro_custo", "fornecedor", "profissional", "obra", "frente"].includes(value));
    return <div className="space-y-6"><section><div className="mb-4"><h2 className="text-2xl font-black">Cadastros</h2><p className="text-slate-500">Base de dados utilizada por todos os mÃ³dulos do sistema.</p></div><h3 className="mb-3 font-bold">Cadastros principais</h3><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{primary.map(([value, label, description]) => <button key={value} onClick={() => setType(value)} className="panel min-h-28 p-6 text-left transition hover:border-blue-400 hover:shadow-md"><div className="font-bold">{label}</div><div className="mt-2 text-sm text-slate-500">{description}</div></button>)}</div></section><section><h3 className="mb-3 font-bold">Cadastros administrativos</h3><div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">{administrative.map(([value, label]) => <button key={value} onClick={() => setType(value)} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-left font-semibold hover:border-blue-400 hover:text-blue-800">{label}</button>)}</div></section></div>;
  }
  if (type === "produto") return <ProductCatalog companyId={companyId} companies={companies} onCompany={setCompanyId} onBack={() => setType("menu")}/>;
  if (type === "fornecedor") return <SupplierCatalog companyId={companyId} companies={companies} onCompany={setCompanyId} onBack={() => setType("menu")}/>;
  return (
    <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
      <aside className="panel h-fit overflow-hidden">
        <div className="border-b border-slate-200 p-4"><button onClick={() => setType("menu")} className="font-bold text-blue-800">â† Todos os cadastros</button><div className="mt-1 text-xs text-slate-500">Selecione para consultar ou incluir</div></div>
        <div className="max-h-[650px] overflow-y-auto p-2">{masterTypes.map(([value, label]) => <button key={value} onClick={() => { setType(value); reset(); setMessage(""); }} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${type === value ? "bg-blue-50 text-blue-800" : "text-slate-600 hover:bg-slate-50"}`}><Tags size={16} />{label}<ChevronRight size={15} className="ml-auto" /></button>)}</div>
      </aside>
      <div className="space-y-5">
        <section className="panel p-5">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-lg font-bold">{currentLabel}</h3><p className="text-sm text-slate-500">Os registros pertencem somente Ã  empresa selecionada.</p>{(type === "profissional" || type === "efetivo") && <div className="mt-3"><input ref={professionalFile} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={(e) => importProfessionals(e.target.files?.[0])}/><button type="button" disabled={busy || !companyId} onClick={() => professionalFile.current?.click()} className="btn-secondary"><Upload size={16}/> Importar Excel do efetivo</button><p className="mt-1 text-xs text-slate-500">Importa todos os profissionais que tenham nome na planilha do efetivo.</p></div>}</div><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); try { localStorage.setItem("frota_master_co", e.target.value); } catch {} }}>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select><span className="mt-1 block text-xs font-normal text-slate-500">Origem: Central administrativa â†’ Empresas</span></label></div>
          <form onSubmit={save} className="mt-5 border-t border-slate-100 pt-5">
            {(type === "profissional" || type === "efetivo") ? <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
              <label className="text-sm font-semibold">MatrÃ­cula<input className="input mt-1" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })}/></label><label className="text-sm font-semibold md:col-span-2">Nome do profissional<input required className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/></label><label className="text-sm font-semibold">Contato<input className="input mt-1" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })}/></label><label className="text-sm font-semibold">FunÃ§Ã£o<input className="input mt-1" value={form.job} onChange={(e) => setForm({ ...form, job: e.target.value })}/></label>
              <label className="text-sm font-semibold">AdmissÃ£o<input type="date" className="input mt-1" value={form.admission} onChange={(e) => setForm({ ...form, admission: e.target.value })}/></label><label className="text-sm font-semibold">Exames<input type="date" className="input mt-1" value={form.exams} onChange={(e) => setForm({ ...form, exams: e.target.value })}/></label><label className="text-sm font-semibold">IntegraÃ§Ã£o 1<input type="date" className="input mt-1" value={form.integration1} onChange={(e) => setForm({ ...form, integration1: e.target.value })}/></label><label className="text-sm font-semibold">IntegraÃ§Ã£o 2<input type="date" className="input mt-1" value={form.integration2} onChange={(e) => setForm({ ...form, integration2: e.target.value })}/></label><label className="text-sm font-semibold">IntegraÃ§Ã£o 3<input type="date" className="input mt-1" value={form.integration3} onChange={(e) => setForm({ ...form, integration3: e.target.value })}/></label><label className="text-sm font-semibold">DemissÃ£o<input type="date" className="input mt-1" value={form.dismissal} onChange={(e) => setForm({ ...form, dismissal: e.target.value })}/></label>
              <label className="text-sm font-semibold">NÃºmero da CNH<input className="input mt-1" value={form.cnh} onChange={(e) => setForm({ ...form, cnh: e.target.value })}/></label><label className="text-sm font-semibold">Validade da CNH<input type="date" className="input mt-1" value={form.cnhExpiry} onChange={(e) => setForm({ ...form, cnhExpiry: e.target.value })}/></label><label className="text-sm font-semibold">Status atual<select className="input mt-1" value={form.professionalStatus} onChange={(e) => setForm({ ...form, professionalStatus: e.target.value })}><option>Apto</option><option>Falta exame mÃ©dico</option><option>IntegraÃ§Ã£o pendente</option><option>CNH vencida</option><option>Demitido</option></select></label>
              <label className="text-sm font-semibold md:col-span-3 xl:col-span-5">ObservaÃ§Ãµes<textarea className="input mt-1 min-h-24" value={form.observation} onChange={(e) => setForm({ ...form, observation: e.target.value })} placeholder="RestriÃ§Ãµes, qualificaÃ§Ãµes, afastamentos ou informaÃ§Ãµes adicionais do profissional"/></label>
            </div> : <div className="grid gap-3 md:grid-cols-[180px_1fr_1.4fr]">
              <label className="text-sm font-semibold">{type === "checklist_item" ? "Tipo de equipamento" : "CÃ³digo"}<input required={type === "checklist_item"} className="input mt-1" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder={type === "checklist_item" ? "Ex.: CaminhÃ£o Munck" : "Opcional"}/></label><label className="text-sm font-semibold">{type === "checklist_item" ? "Item da inspeÃ§Ã£o" : "Nome"}<input required className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/></label><label className="text-sm font-semibold">{type === "checklist_item" ? "OrientaÃ§Ã£o / critÃ©rio" : type === "frente" ? "Disciplina" : "DescriÃ§Ã£o"}<input className="input mt-1" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder={type === "frente" ? "Ex.: Civil, Terraplenagem, MecÃ¢nica" : "Detalhes ou observaÃ§Ã£o"}/></label>
            </div>}
            {type === "checklist_item" && <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">Cadastre todos os itens pertencentes ao mesmo tipo de equipamento. Ao abrir o checklist de um equipamento, o sistema carregarÃ¡ somente os itens do tipo correspondente.</div>}
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">{(type === "profissional" || type === "efetivo") && <><button type="button" onClick={() => downloadCsvTemplate("modelo-profissionais.csv", "Matricula;Nome;Funcao;Situacao;Contato;CNH;Validade_CNH;Admissao\n001;JOAO DA SILVA;OPERADOR DE GUINDASTE;Apto;(63) 99999-0000;12345678900;2028-12-31;2026-01-10")} className="btn-secondary">Baixar modelo CSV</button><button type="button" onClick={() => setOpenProfModal(true)} className="btn-secondary"><FileSpreadsheet size={16}/> Importar Excel / CSV</button><SpreadsheetImportModal open={openProfModal} onClose={() => setOpenProfModal(false)} title="Atualizar Lista de Profissionais por Planilha" subtitle="Cadastra novos profissionais e atualiza os jÃ¡ existentes pela MatrÃ­cula ou Nome sem duplicar registros." confirmLabel="ATUALIZAR PROFISSIONAIS" fields={[{key:"code",label:"MATRÃCULA / CÃ“DIGO",aliases:["matricula","codigo"]},{key:"name",label:"NOME / PROFISSIONAL",aliases:["nome","profissional","colaborador","motorista","operador"],required:true},{key:"job",label:"FUNÃ‡ÃƒO / CARGO",aliases:["funcao","cargo"]},{key:"professionalStatus",label:"SITUAÃ‡ÃƒO",aliases:["situacao","status"]},{key:"contact",label:"CONTATO / TELEFONE",aliases:["contato","telefone","celular"]},{key:"cnh",label:"CNH",aliases:["cnh","reg cnh"]},{key:"cnhExpiry",label:"VALIDADE CNH",aliases:["validade cnh","val. cnh"]},{key:"admission",label:"ADMISSÃƒO",aliases:["admissao"]},{key:"observation",label:"OBSERVAÃ‡Ã•ES",aliases:["observacao","obs"]}]} onDownloadTemplate={() => downloadCsvTemplate("modelo-profissionais.csv", "Matricula;Nome;Funcao;Situacao;Contato;CNH;Validade_CNH;Admissao;Observacoes\n001;JOAO DA SILVA;OPERADOR DE GUINDASTE;Apto;(63) 99999-0000;12345678900;2028-12-31;2026-01-10;")} analyzeFile={async (file: File) => { const XLSX = await import("xlsx"); const wb = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true }); const norm = (v: any) => String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim(); let sn = wb.SheetNames[0], mx: any[][] = []; const ordered = wb.SheetNames.includes("ATIVO") ? ["ATIVO", ...wb.SheetNames.filter(n => n !== "ATIVO")] : wb.SheetNames; for (const name of ordered) { const rows = XLSX.utils.sheet_to_json<any[]>(wb.Sheets[name], { header: 1, defval: "", raw: true }); if (!/menu|dashboard/i.test(name) && rows.some((r) => r.some((c) => /\b(NOME|PROFISSIONAL|COLABORADOR|MOTORISTA|OPERADOR)\b/.test(norm(c))))) { sn = name; mx = rows; break; } } if (!mx.length) mx = XLSX.utils.sheet_to_json<any[]>(wb.Sheets[sn], { header: 1, defval: "", raw: true }); let hIdx = mx.findIndex((r) => r.some((c) => /\b(NOME|PROFISSIONAL|COLABORADOR|MOTORISTA|OPERADOR)\b/.test(norm(c)))); if (hIdx < 0) hIdx = 0; const hd = mx[hIdx].map((v) => String(v || "").trim()); const hN = hd.map(norm); const pick = (r: any[], ks: string[]) => { const i = hN.findIndex((h) => ks.some((k) => h === k || h.includes(k))); return i < 0 ? "" : r[i]; }; const toDt = (v: any) => !v ? "" : typeof v === "number" && v > 20000 ? new Date(Math.round((v - 25569) * 86400 * 1000)).toISOString().slice(0, 10) : v instanceof Date ? v.toISOString().slice(0, 10) : /^\d{2}\/\d{2}\/\d{4}/.test(String(v).trim()) ? String(v).trim().slice(0, 10).split("/").reverse().join("-") : /^\d{4}-\d{2}-\d{2}/.test(String(v).trim()) ? String(v).trim().slice(0, 10) : ""; const seen = new Set<string>(); const items = mx.slice(hIdx + 1).filter((r) => r.some(Boolean)).map((r, i) => { const code = String(pick(r, ["MATR", "RE", "MATRICULA", "MAT.", "MAT", "REGISTRO", "CHAPA", "CODIGO"]) || "").trim(), name = String(pick(r, ["NOME", "PROFISSIONAL", "COLABORADOR", "MOTORISTA", "OPERADOR"]) || "").trim().toUpperCase(), job = String(pick(r, ["FUNCAO", "CARGO", "ATIVIDADE"]) || "").trim(), professionalStatus = String(pick(r, ["SITUACAO", "STATUS"]) || "Apto").trim(), contact = String(pick(r, ["CONTATO", "TELEFONE", "CELULAR"]) || "").trim(), cnh = String(pick(r, ["CNH"]) || "").trim(), cnhExpiry = toDt(pick(r, ["VALIDADE CNH", "VAL. CNH", "VAL CNH"])), admission = toDt(pick(r, ["ADMISSAO"])), observation = String(pick(r, ["OBSERVAC", "OBS"]) || "").trim(); const cleanCode = code && code !== "-" && code !== "0" ? code : ""; const key = cleanCode ? `C:${cleanCode.toUpperCase()}|N:${name.toUpperCase()}` : `N:${name.toUpperCase()}`; const isDup = Boolean(name && seen.has(key)); if (name) seen.add(key); const existing = records.find((rec: any) => (code && String(rec.code || "").trim().toUpperCase() === code.toUpperCase()) || (name && String(rec.name || "").trim().toUpperCase() === name)); const changes: { field: string; before: string; after: string }[] = []; if (existing) { if (job && job !== (existing.job || "")) changes.push({ field: "FUNÃ‡ÃƒO", before: existing.job || "â€”", after: job }); if (cnh && cnh !== (existing.cnh || "")) changes.push({ field: "CNH", before: existing.cnh || "â€”", after: cnh }); if (contact && contact !== (existing.contact || "")) changes.push({ field: "CONTATO", before: existing.contact || "â€”", after: contact }); } else if (name) { if (job) changes.push({ field: "FUNÃ‡ÃƒO", before: "", after: job }); if (cnh) changes.push({ field: "CNH", before: "", after: cnh }); } const action = !name ? "error" as const : isDup ? "duplicate" as const : !existing ? "new" as const : changes.length > 0 ? "update" as const : "unchanged" as const; return { rowNumber: hIdx + i + 2, code: code || `L${hIdx + i + 2}`, title: name || "Sem nome", action, reason: !name ? "Nome obrigatÃ³rio" : isDup ? "Profissional repetido na planilha" : undefined, changes, summaryCols: { MatrÃ­cula: code || "â€”", Nome: name || "â€”", FunÃ§Ã£o: job || "â€”", CNH: cnh || "â€”" }, payload: { existingId: existing?.id || "", code, name, job, professionalStatus, contact, cnh, cnhExpiry, admission, observation } }; }); return { sheetName: sn, headerRow: hIdx + 1, mappedColumns: hd.filter(Boolean).map((h) => ({ source: h, target: h.toUpperCase() })), items }; }} onConfirmImport={async (validItems: any[]) => { const recs = validItems.map((it) => { const x = it.payload; return { code: x.code, name: x.name, active: !/DEMITID|DESLIG|INATIV/i.test(x.professionalStatus || ""), description: JSON.stringify({ contact: x.contact || "", job: x.job || "", admission: x.admission || "", exams: "", integration1: "", integration2: "", integration3: "", dismissal: "", cnh: x.cnh || "", cnhExpiry: x.cnhExpiry || "", professionalStatus: "Apto", sourceStatus: x.professionalStatus || "", observation: x.observation || "" }) }; }); let res: any = null; for (let off = 0; off < recs.length; off += 50) { res = await fetch("/api/master-data", { method: "POST", cache: "no-store", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, type: "profissional", records: recs.slice(off, off + 50) }) }); const partData = await res.json().catch(() => ({})); if (!res.ok) throw new Error(partData.error || `Falha no lote ${Math.floor(off / 50) + 1}`); } const d = await res.json().catch(() => ({})); await load(companyId, type === "efetivo" ? "profissional" : type); try { localStorage.setItem("frota_master_co", companyId); } catch {} if (Array.isArray(d.records)) { setRecords(d.records); } else { try { localStorage.setItem("frota_master_co", companyId); } catch {} if (Array.isArray(d.records)) { setRecords(d.records); setMessage(`Banco D1 confirmado: ${d.dbTotal ?? d.records.length} profissionais gravados.`); } else { await load(companyId, type === "efetivo" ? "profissional" : type); } } const upd = validItems.filter((v) => v.payload.existingId).length; return { total: validItems.length, inserted: Math.max(0, Number(d.imported || validItems.length) - upd), updated: upd, unchanged: 0, duplicates: 0, conflicts: 0, errors: Number(d.ignored || 0), details: validItems.slice(0, 100).map((v) => ({ code: v.payload.code || v.code, title: v.title, info: [v.payload.job, v.payload.professionalStatus].filter(Boolean).join(" Â· ") || "Importado" })) }; }} /></>}<button disabled={busy || !companyId} className="btn-primary">{editingId ? <Pencil size={16}/> : <Plus size={16}/>} {busy ? "Salvando..." : editingId ? "Atualizar" : "Incluir"}</button>{editingId && <button type="button" onClick={reset} className="btn-secondary">Cancelar</button>}</div>
          </form>
          {message && <div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">{message}</div>}
        </section>
        <section className="panel overflow-hidden">
          <div className="panel-head flex-wrap"><div><h3>Registros cadastrados</h3><p>{filtered.length} resultado(s)</p></div><div className="flex flex-wrap items-center gap-2"><label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2"><Search size={16} className="text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} className="w-44 bg-transparent text-sm outline-none" placeholder="Pesquisar" /></label><select aria-label="Filtrar status" className="input w-auto min-w-32" value={masterStatusFilter} onChange={(e) => setMasterStatusFilter(e.target.value as "all" | "active" | "inactive")}><option value="all">Todos</option><option value="active">Ativos</option><option value="waiting_mobilization">Aguardando mobilizaÃ§Ã£o</option><option value="inactive">Inativos</option></select><select aria-label="Ordenar registros" className="input w-auto min-w-40" value={masterSortBy} onChange={(e) => setMasterSortBy(e.target.value as "code" | "name" | "description" | "status")}><option value="code">Ordenar: CÃ³digo</option><option value="name">Ordenar: Nome</option>{type !== "profissional" && <option value="description">Ordenar: DescriÃ§Ã£o</option>}<option value="status">Ordenar: Status</option></select><button type="button" className="btn-secondary" onClick={() => setMasterSortDirection((direction) => direction === "asc" ? "desc" : "asc")} title="Alternar ordem">{masterSortDirection === "asc" ? "â†‘ Crescente" : "â†“ Decrescente"}</button></div></div>
          <div className="overflow-x-auto"><table><thead><tr><th>{(type === "profissional" || type === "efetivo") ? "MatrÃ­cula" : type === "checklist_item" ? "Tipo de equipamento" : "CÃ³digo"}</th><th>{(type === "profissional" || type === "efetivo") ? "Profissional" : type === "checklist_item" ? "Item da inspeÃ§Ã£o" : "Nome"}</th><th>{(type === "profissional" || type === "efetivo") ? "FunÃ§Ã£o / situaÃ§Ã£o" : "DescriÃ§Ã£o"}</th><th>Status</th><th>AÃ§Ãµes</th></tr></thead><tbody>{filtered.map((record) => { let details: any = {}; try { details = JSON.parse(record.description || "{}"); } catch {} return <tr key={record.id}><td>{record.code || "â€”"}</td><td className="font-semibold">{record.name}</td><td>{(type === "profissional" || type === "efetivo") ? `${details.job || "FunÃ§Ã£o nÃ£o informada"} â€¢ ${details.professionalStatus || "Sem status"}` : record.description || "â€”"}</td><td><Badge tone={record.active ? "green" : "slate"}>{record.active ? "Ativo" : "Inativo"}</Badge></td><td><div className="flex gap-2"><button onClick={() => edit(record)} className="row-action"><Pencil size={14}/></button><button onClick={() => remove(record.id)} className="row-action text-red-700"><Trash2 size={14}/></button></div></td></tr>; })}{!filtered.length && <tr><td colSpan={5} className="py-10 text-center text-slate-500">Nenhum registro cadastrado. Use o formulÃ¡rio acima para testar.</td></tr>}</tbody></table></div>
        </section>

        </div>
      </div>
    );
  }

function EfetivoDirectPanel({ companyId, onSaved }: { companyId: string; onSaved: () => void }) {
  const [rows, setRows] = useState<Array<{ code: string; name: string; job: string }>>([]);
  const [manualCode, setManualCode] = useState("");
  const [manualName, setManualName] = useState("");
  const [manualJob, setManualJob] = useState("");
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  async function persistRecords(items: Array<{ code: string; name: string; job: string }>) {
    if (!companyId) {
      setErrMsg("Selecione uma empresa ativa no topo da tela antes de salvar.");
      return false;
    }
    if (!items.length) {
      setErrMsg("Informe os dados do colaborador ou selecione uma planilha primeiro.");
      return false;
    }
    setBusy(true);
    setErrMsg("");
    try {
      const payload = items.map((r) => ({
        code: r.code,
        name: r.name,
        description: JSON.stringify({ job: r.job, professionalStatus: "Apto" }),
        active: true,
      }));
      let totalImported = 0;
      let dbTotal = 0;
      const chunkSize = 40;
      const totalBatches = Math.ceil(payload.length / chunkSize);
      for (let i = 0; i < payload.length; i += chunkSize) {
        const batchNum = Math.floor(i / chunkSize) + 1;
        setStatusMsg(`Gravando lote ${batchNum} de ${totalBatches} no banco...`);
        const chunk = payload.slice(i, i + chunkSize);
        const response = await fetch("/api/master-data", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ companyId, type: "profissional", records: chunk }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data?.error || "Falha ao gravar no banco.");
        totalImported += Number(data.imported ?? chunk.length);
        dbTotal = Number(data.dbTotal ?? totalImported);
      }
      setStatusMsg(`ConcluÃ­do! ${totalImported} colaborador(es) gravado(s) com sucesso. Total no banco: ${dbTotal}.`);
      onSaved();
      return true;
    } catch (err: any) {
      setErrMsg(err?.message || "Erro ao salvar no banco.");
      setStatusMsg("");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrMsg("");
    setStatusMsg("Lendo arquivo...");
    try {
      const norm = (v: any) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toUpperCase();
      let matrix: any[][] = [];
      if (file.name.toLowerCase().endsWith(".csv") || file.name.toLowerCase().endsWith(".txt")) {
        const rawText = await file.text();
        const lines = rawText.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim().length > 0);
        const firstLine = lines[0] || "";
        const sep = (firstLine.match(/;/g)?.length || 0) > (firstLine.match(/,/g)?.length || 0) ? ";" : ",";
        matrix = lines.map((line) => line.split(sep).map((cell) => cell.replace(/^"|"$/g, "").trim()));
      } else {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: "array", cellDates: false });
        const ws = wb.Sheets[wb.SheetNames[0]];
        matrix = XLSX.utils.sheet_to_json<any[]>(ws, { header: 1, defval: "" });
      }

      let hIdx = 0;
      for (let i = 0; i < Math.min(matrix.length, 15); i++) {
        const r = (matrix[i] || []).map(norm);
        if (r.some((x) => x.includes("NOME") || x.includes("COLABORADOR") || x.includes("FUNCIONARIO") || x.includes("PROFISSIONAL"))) {
          hIdx = i;
          break;
        }
      }
      const headers = (matrix[hIdx] || []).map(norm);
      const findCol = (keys: string[]) => headers.findIndex((h) => keys.some((k) => h === k || h.includes(k)));
      const idxMatr = findCol(["MATR", "CODIGO", "ID", "REGISTRO"]);
      const idxNome = findCol(["NOME", "COLABORADOR", "FUNCIONARIO", "PROFISSIONAL"]);
      const idxFunc = findCol(["FUNCAO", "CARGO", "ATIVIDADE", "ESPECIALIDADE"]);

      const seen = new Set<string>();
      const parsed: Array<{ code: string; name: string; job: string }> = [];
      for (let i = hIdx + 1; i < matrix.length; i++) {
        const r = matrix[i] || [];
        const code = String(idxMatr >= 0 ? r[idxMatr] : r[0] || "").trim();
        const name = String(idxNome >= 0 ? r[idxNome] : r[1] || "").trim();
        const job = String(idxFunc >= 0 ? r[idxFunc] : r[2] || "").trim();
        const nName = norm(name);
        const nCode = norm(code);
        if (!name || nName === "NOME" || nCode === "MATR" || nCode === "MATRICULA") continue;
        const key = nCode + "|" + nName;
        if (seen.has(key)) continue;
        seen.add(key);
        parsed.push({ code, name, job });
      }
      setRows(parsed);
      if (!parsed.length) {
        setStatusMsg("");
        setErrMsg("Nenhum colaborador vÃ¡lido encontrado. Verifique se o arquivo possui colunas MATR, NOME e FUNCAO.");
      } else {
        setStatusMsg(`${parsed.length} colaborador(es) lido(s) com sucesso. Clique em "Salvar Planilha no Banco" para gravar.`);
      }
    } catch (err: any) {
      setStatusMsg("");
      setErrMsg(err?.message || "Erro ao ler a planilha.");
    }
  }

  async function saveManualDirect() {
    if (!manualName.trim()) {
      setErrMsg("Informe o Nome do colaborador.");
      return;
    }
    const item = { code: manualCode.trim(), name: manualName.trim(), job: manualJob.trim() };
    const ok = await persistRecords([item]);
    if (ok) {
      setManualCode("");
      setManualName("");
      setManualJob("");
    }
  }

  async function saveAll() {
    const ok = await persistRecords(rows);
    if (ok) setRows([]);
  }

  function downloadTemplate() {
    const csv = "\uFEFFMATR,NOME,FUNCAO\n14956,TONY CHEN,TRADUTOR\n14979,GENEILSON ARAUJO DE SOUZA,MOTORISTA DE CAMINHÃƒO\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "modelo-efetivo-frota-one.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="panel mt-4 border-2 border-emerald-200 bg-emerald-50/30 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Cadastro &amp; ImportaÃ§Ã£o de Efetivo (MatrÃ­cula, Nome e FunÃ§Ã£o)</h3>
          <p className="text-sm text-slate-600">Salva diretamente no banco da empresa ativa e alimenta Condutor, Encarregado e Supervisor.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={downloadTemplate} className="btn-secondary">
            Baixar Modelo
          </button>
          <label className="btn-secondary cursor-pointer">
            Selecionar Planilha (.xlsx / .csv)
            <input type="file" accept=".xlsx,.xls,.csv,.txt" className="hidden" onChange={handleFile} />
          </label>
          <button
            type="button"
            disabled={busy || !rows.length}
            onClick={saveAll}
            className="btn-primary bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
          >
            {busy ? "Gravando..." : `Salvar Planilha no Banco (${rows.length})`}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        <input
          className="field"
          placeholder="MatrÃ­cula (ex: 14956 ou PJ)"
          value={manualCode}
          onChange={(e) => setManualCode(e.target.value)}
        />
        <input
          className="field"
          placeholder="Nome completo *"
          value={manualName}
          onChange={(e) => setManualName(e.target.value)}
        />
        <input
          className="field"
          placeholder="FunÃ§Ã£o / Cargo"
          value={manualJob}
          onChange={(e) => setManualJob(e.target.value)}
        />
        <button
          type="button"
          disabled={busy}
          onClick={saveManualDirect}
          className="btn-primary bg-slate-800 hover:bg-slate-900 disabled:opacity-50"
        >
          {busy ? "Salvando..." : "+ Salvar Colaborador"}
        </button>
      </div>

      {statusMsg && <div className="mt-3 rounded-lg bg-emerald-100 px-3 py-2 text-sm font-medium text-emerald-900">{statusMsg}</div>}
      {errMsg && <div className="mt-3 rounded-lg bg-rose-100 px-3 py-2 text-sm font-medium text-rose-900">{errMsg}</div>}

      {rows.length > 0 && (
        <div className="mt-4 max-h-64 overflow-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-100 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-3 py-2">MatrÃ­cula</th>
                <th className="px-3 py-2">Nome</th>
                <th className="px-3 py-2">FunÃ§Ã£o</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, idx) => (
                <tr key={idx}>
                  <td className="px-3 py-1.5 font-mono text-xs">{r.code || "-"}</td>
                  <td className="px-3 py-1.5 font-semibold">{r.name}</td>
                  <td className="px-3 py-1.5">{r.job || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ProductCatalog({ companyId, companies, onCompany, onBack }: { companyId: string; companies: any[]; onCompany: (id: string) => void; onBack: () => void }) {
  const empty = { code: "", name: "", unit: "UN", category: "", itemType: "product", application: "", manufacturerReference: "" };
  const formRef = useRef<HTMLElement | null>(null);
  const [rows, setRows] = useState<any[]>([]), [form, setForm] = useState<any>(empty), [editingId, setEditingId] = useState<string | null>(null), [selected, setSelected] = useState<any | null>(null), [history, setHistory] = useState<any[]>([]), [summary, setSummary] = useState<any>({}), [message, setMessage] = useState("");
  const [catalogSearch, setCatalogSearch] = useState(""), [catalogSortBy, setCatalogSortBy] = useState("code"), [catalogSortDirection, setCatalogSortDirection] = useState<"asc" | "desc">("asc"), [catalogStatus, setCatalogStatus] = useState("all");
  const categories = [...new Set([...rows.map((row) => row.category).filter(Boolean), "CombustÃ­veis", "Lubrificantes e fluidos", "Motor e alimentaÃ§Ã£o", "Arrefecimento", "EmissÃµes e escapamento", "TransmissÃ£o e embreagem", "Freios", "SuspensÃ£o e direÃ§Ã£o", "Pneus e rodas", "ElÃ©trica e eletrÃ´nica", "IluminaÃ§Ã£o e sinalizaÃ§Ã£o", "ClimatizaÃ§Ã£o", "Cabine e carroceria", "HidrÃ¡ulica de implementos", "Implementos e material rodante", "Materiais gerais de oficina", "Ferramentas e seguranÃ§a", "Lavagem e conservaÃ§Ã£o", "Transporte e locaÃ§Ã£o", "Seguros e regularizaÃ§Ã£o", "Despesas de viagem", "DocumentaÃ§Ã£o e regularizaÃ§Ã£o", "Despesas administrativas"])]
    .sort((a, b) => String(a).localeCompare(String(b), "pt-BR", { sensitivity: "base" }));
  async function load() { if (!companyId) return; const response = await fetch(`/api/products?companyId=${encodeURIComponent(companyId)}`), data = await response.json(); if (response.ok) setRows(data.products || []); else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os produtos."); }
  useEffect(() => { load(); }, [companyId]);
  async function save(event: React.FormEvent) { event.preventDefault(); const response = await offlineRequest("/api/products", { method: editingId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, id: editingId, ...form }) }); const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar o produto."); setMessage(editingId ? "Produto atualizado." : "Produto cadastrado."); setForm(empty); setEditingId(null); await load(); }
  async function remove(row: any) {
    if (!window.confirm(`Excluir â€œ${row.name}â€? Se houver movimentaÃ§Ã£o em Nota Fiscal, o cadastro serÃ¡ apenas inativado para preservar o histÃ³rico.`)) return;
    const response = await fetch(`/api/products?companyId=${encodeURIComponent(companyId)}&id=${encodeURIComponent(row.id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel excluir o produto ou serviÃ§o.");
    setMessage(data.message || (data.deactivated ? "Produto inativado." : "Produto excluÃ­do."));
    if (editingId === row.id) { setEditingId(null); setForm(empty); }
    if (selected?.id === row.id) { setSelected(null); setHistory([]); setSummary({}); }
    await load();
  }
  async function openHistory(row: any) { const response = await fetch(`/api/products?companyId=${encodeURIComponent(companyId)}&productId=${encodeURIComponent(row.id)}`), data = await response.json(); setSelected(row); setHistory(data.history || []); setSummary(data.summary || {}); }
  function editProduct(row: any) {
    setEditingId(row.id);
    setForm({
      code: row.code || "", name: row.name || "", unit: row.unit || "UN", category: row.category || "",
      itemType: row.itemType || "product", application: row.application || "", manufacturerReference: row.manufacturerReference || "",
    });
    setMessage(`Editando ${row.code} â€¢ ${row.name}. Altere os campos e clique em Atualizar.`);
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
  const money = (cents: any) => cents == null ? "Sem compras" : (Number(cents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const catalogRows = rows.filter((row) => `${row.code} ${row.name} ${row.category} ${row.application || ""}`.toLowerCase().includes(catalogSearch.toLowerCase())).filter((row) => catalogStatus === "all" || (catalogStatus === "active" ? row.active !== false : row.active === false)).sort((a, b) => { const result = String(a[catalogSortBy] || "").localeCompare(String(b[catalogSortBy] || ""), "pt-BR", { numeric: true, sensitivity: "base" }); return catalogSortDirection === "asc" ? result : -result; });
  return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><button onClick={onBack} className="text-sm font-bold text-blue-800">â† Todos os cadastros</button><h2 className="mt-2 text-2xl font-black">Produtos e serviÃ§os</h2><p className="text-slate-500">Categoria, unidade, aplicaÃ§Ã£o e histÃ³rico real das notas fiscais.</p></div><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => onCompany(e.target.value)}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></label></div>
    <section ref={formRef} className={`panel p-5 scroll-mt-5 ${editingId ? "ring-2 ring-blue-500" : ""}`}>{editingId && <div className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm font-bold text-blue-900">Modo de ediÃ§Ã£o ativo. Confira os dados abaixo e clique em Atualizar.</div>}<form onSubmit={save} className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"><FuelField label="CÃ³digo"><input required className="input mt-1" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })}/></FuelField>
<FuelField label="Produto / serviÃ§o"><input required className="input mt-1 uppercase" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value.toLocaleUpperCase("pt-BR") })}/></FuelField>
<FuelField label="Categoria"><select required className="input mt-1" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="">Selecione</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></FuelField>
<FuelField label="Tipo"><select className="input mt-1" value={form.itemType} onChange={(e) => setForm({ ...form, itemType: e.target.value })}><option value="product">Produto</option><option value="service">ServiÃ§o</option></select></FuelField>
<FuelField label="Unidade"><select className="input mt-1" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>{["UN","KIT","JG","PAR","MT","LT","KG","SV","DIA","H","KM"].map((value) => <option key={value}>{value}</option>)}</select></FuelField>
<FuelField label="AplicaÃ§Ã£o / equipamento compatÃ­vel"><input className="input mt-1" value={form.application} onChange={(e) => setForm({ ...form, application: e.target.value })}/></FuelField>
<FuelField label="ReferÃªncia do fabricante"><input className="input mt-1" value={form.manufacturerReference} onChange={(e) => setForm({ ...form, manufacturerReference: e.target.value })}/></FuelField>
<div className="flex items-end gap-2"><button className="btn-primary"><Plus size={16}/>{editingId ? "Atualizar" : "Cadastrar"}</button>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="btn-secondary">Cancelar</button>}</div></form>{message && <div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">{message}</div>}</section>
    {selected && <section className="panel overflow-hidden"><div className="panel-head"><div><h3>HistÃ³rico de compra â€¢ {selected.name}</h3><p>ComparaÃ§Ã£o somente da mesma aplicaÃ§Ã£o, especificaÃ§Ã£o e unidade.</p></div><button onClick={() => setSelected(null)} className="btn-secondary">Fechar</button></div><div className="grid gap-3 p-5 md:grid-cols-3"><Mini label="Menor preÃ§o" value={money(summary.minimumPriceCents)}/><Mini label={`Fornecedor do menor preÃ§o${summary.minimumSupplier ? ` â€¢ ${summary.minimumSupplier}` : ""}`} value={summary.minimumPurchaseDate ? summary.minimumPurchaseDate.split("-").reverse().join("/") : "Sem histÃ³rico"}/><Mini label={`Ãšltimo fornecedor${summary.lastSupplier ? ` â€¢ ${summary.lastSupplier}` : ""}`} value={summary.lastPurchaseDate ? `${summary.lastPurchaseDate.split("-").reverse().join("/")} â€¢ ${money(summary.lastPriceCents)}` : "Sem compras"}/></div><div className="overflow-x-auto"><table><thead><tr><th>Data</th><th>Fornecedor</th><th>NF</th><th>Quantidade</th><th>PreÃ§o unitÃ¡rio</th><th>Total</th></tr></thead><tbody>{history.map((row, index) => <tr key={index}><td>{row.purchaseDate.split("-").reverse().join("/")}</td><td className="font-semibold">{row.supplierName}</td><td>{row.invoiceNumber}</td><td>{row.quantityMilli / 1000}</td><td>{money(row.unitPriceCents)}</td><td>{money(Number(row.totalCents || 0))}</td></tr>)}{!history.length && <tr><td colSpan={6} className="py-8 text-center text-slate-500">O histÃ³rico serÃ¡ formado automaticamente pelas prÃ³ximas notas fiscais vinculadas a este produto.</td></tr>}</tbody></table></div></section>}
    <section className="panel overflow-hidden"><div className="panel-head flex-wrap"><div><h3>CatÃ¡logo cadastrado</h3><p>{catalogRows.length} produto(s) e serviÃ§o(s)</p></div><div className="flex flex-wrap gap-2"><input className="input w-48" value={catalogSearch} onChange={(e) => setCatalogSearch(e.target.value)} placeholder="Pesquisar"/><select className="input w-auto" value={catalogStatus} onChange={(e) => setCatalogStatus(e.target.value)}><option value="all">Todos</option><option value="active">Ativos</option><option value="waiting_mobilization">Aguardando mobilizaÃ§Ã£o</option><option value="inactive">Inativos</option></select><select className="input w-auto" value={catalogSortBy} onChange={(e) => setCatalogSortBy(e.target.value)}><option value="code">Ordenar: CÃ³digo</option><option value="name">Ordenar: Nome</option><option value="category">Ordenar: Categoria</option><option value="unit">Ordenar: Unidade</option><option value="itemType">Ordenar: Tipo</option></select><button className="btn-secondary" onClick={() => setCatalogSortDirection((value) => value === "asc" ? "desc" : "asc")}>{catalogSortDirection === "asc" ? "â†‘ Crescente" : "â†“ Decrescente"}</button></div></div><div className="overflow-x-auto"><table className="min-w-[900px]"><thead><tr><th>CÃ³digo</th><th>Produto / serviÃ§o</th><th>Categoria</th><th>Unidade</th><th>Tipo</th><th>AplicaÃ§Ã£o</th><th>AÃ§Ãµes</th></tr></thead><tbody>{catalogRows.map((row) => <tr key={row.id} className={editingId === row.id ? "bg-blue-50" : ""}><td>{row.code}</td><td className="font-semibold uppercase">{row.name}</td><td>{row.category}</td><td>{row.unit}</td><td>{row.itemType === "service" ? "ServiÃ§o" : "Produto"}</td><td>{row.application || "â€”"}</td><td><div className="flex flex-wrap gap-2"><button onClick={() => openHistory(row)} className="row-action">HistÃ³rico</button><button onClick={() => editProduct(row)} className="row-action"><Pencil size={14}/>Editar</button><button onClick={() => remove(row)} className="row-action text-red-700"><Trash2 size={14}/>Excluir</button></div></td></tr>)}{!catalogRows.length && <tr><td colSpan={7} className="py-10 text-center text-slate-500">Nenhum produto encontrado.</td></tr>}</tbody></table></div></section>
  </div>;
}

function SupplierCatalog({ companyId, companies, onCompany, onBack }: { companyId: string; companies: any[]; onCompany: (id: string) => void; onBack: () => void }) {
  const empty: any = { name: "", tradeName: "", taxId: "", stateRegistration: "", address: "", district: "", zipCode: "", city: "", state: "", contactName: "", phone: "", email: "", freightType: "Outro", simpleNational: "NÃ£o optante", paymentMethod: "CrÃ©dito em conta prÃ³pria", pixKey: "", accountHolder: "", accountType: "Conta Corrente", bank: "", bankAgency: "", bankAccount: "", financialContact: "", active: true };
  const states = [["AC","Acre"],["AL","Alagoas"],["AP","AmapÃ¡"],["AM","Amazonas"],["BA","Bahia"],["CE","CearÃ¡"],["DF","Distrito Federal"],["ES","EspÃ­rito Santo"],["GO","GoiÃ¡s"],["MA","MaranhÃ£o"],["MT","Mato Grosso"],["MS","Mato Grosso do Sul"],["MG","Minas Gerais"],["PA","ParÃ¡"],["PB","ParaÃ­ba"],["PR","ParanÃ¡"],["PE","Pernambuco"],["PI","PiauÃ­"],["RJ","Rio de Janeiro"],["RN","Rio Grande do Norte"],["RS","Rio Grande do Sul"],["RO","RondÃ´nia"],["RR","Roraima"],["SC","Santa Catarina"],["SP","SÃ£o Paulo"],["SE","Sergipe"],["TO","Tocantins"]];
  const [rows, setRows] = useState<any[]>([]), [form, setForm] = useState<any>(empty), [editingId, setEditingId] = useState<string | null>(null), [tab, setTab] = useState<"registration"|"financial">("registration"), [message, setMessage] = useState(""), [canDelete, setCanDelete] = useState(false);
  const [supplierSearch, setSupplierSearch] = useState(""), [supplierSortBy, setSupplierSortBy] = useState("name"), [supplierSortDirection, setSupplierSortDirection] = useState<"asc" | "desc">("asc"), [supplierStatus, setSupplierStatus] = useState("all");
  async function load() { if (!companyId) return; const response = await fetch(`/api/suppliers?companyId=${encodeURIComponent(companyId)}`), data = await response.json(); if (response.ok) { setRows(data.suppliers || []); setCanDelete(Boolean(data.canDelete)); } else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os fornecedores."); }
  useEffect(() => { load(); }, [companyId]); const nextProductCode = String((Array.isArray(rows) ? rows : []).reduce((max, ri) => { const n1 = parseInt(String(ri.code || "").replace(/\D/g, ""), 10); return Number.isFinite(n1) && n1 > max ? n1 : max; }, 0) + 1).padStart(4, "0"); useEffect(() => { if (!editingId) setForm((c: any) => c.code === nextProductCode ? c : { ...c, code: nextProductCode }); }, [editingId, nextProductCode]);
  async function save(event: React.FormEvent) { event.preventDefault(); const response = await offlineRequest("/api/suppliers", { method: editingId ? "PATCH" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, id: editingId, ...form }) }); const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar."); setMessage(editingId ? "Fornecedor atualizado." : "Fornecedor cadastrado."); setEditingId(null); setForm(empty); await load(); }
  async function remove(row: any) { if (!window.confirm(`Excluir o fornecedor â€œ${row.name}â€? Esta aÃ§Ã£o nÃ£o poderÃ¡ ser desfeita.`)) return; const response = await fetch(`/api/suppliers?companyId=${encodeURIComponent(companyId)}&id=${encodeURIComponent(row.id)}`, { method: "DELETE" }); const data = await response.json(); if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel excluir o fornecedor."); setMessage("Fornecedor excluÃ­do pelo administrador master."); if (editingId === row.id) { setEditingId(null); setForm(empty); } await load(); }
  const field = (label: string, key: string, type = "text") => <FuelField label={label}><input type={type} className="input mt-1" value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })}/></FuelField>; const normTax = String(form.taxId || "").replace(/\D/g, ""); const normName = String(form.name || "").trim().toLowerCase(); const duplicateSupplier = (normTax || normName) ? rows.find((ri) => ri.id !== editingId && (((normTax && String(ri.taxId || "").replace(/\D/g, "") === normTax) || (normName && String(ri.name || "").trim().toLowerCase() === normName)))) : null
;
  const supplierRows = rows.filter((row) => `${row.code || ""} ${row.name} ${row.tradeName || ""} ${row.taxId || ""} ${row.city || ""}`.toLowerCase().includes(supplierSearch.toLowerCase())).filter((row) => supplierStatus === "all" || (supplierStatus === "active" ? row.active !== false : row.active === false)).sort((a, b) => { const result = String(a[supplierSortBy] || "").localeCompare(String(b[supplierSortBy] || ""), "pt-BR", { numeric: true, sensitivity: "base" }); return supplierSortDirection === "asc" ? result : -result; });
  return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><button onClick={onBack} className="text-sm font-bold text-blue-800">â† Todos os cadastros</button><h2 className="mt-2 text-2xl font-black">Fornecedores e locadores</h2><p className="text-slate-500">Dados cadastrais, contatos e informaÃ§Ãµes financeiras.</p></div><label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => onCompany(e.target.value)}>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></label></div><section className="panel overflow-hidden"><div className="flex gap-2 border-b border-slate-200 p-4"><button onClick={() => setTab("registration")} className={tab === "registration" ? "btn-primary" : "btn-secondary"}>Dados do fornecedor</button><button onClick={() => setTab("financial")} className={tab === "financial" ? "btn-primary" : "btn-secondary"}>Dados financeiros</button></div><form onSubmit={save} className="p-5">{tab === "registration" ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{field("RazÃ£o social", "name")}{field("Nome fantasia", "tradeName")}{field("CNPJ / CPF", "taxId")}{field("InscriÃ§Ã£o estadual", "stateRegistration")}{field("EndereÃ§o", "address")}{field("Bairro", "district")}{field("CEP", "zipCode")}{field("Cidade", "city")}<FuelField label="UF"><select className="input mt-1" value={form.state || ""} onChange={(e) => setForm({ ...form, state: e.target.value })}><option value="">Selecione</option>{states.map(([uf, name]) => <option key={uf} value={uf}>{uf} â€¢ {name}</option>)}</select></FuelField>
{field("Nome do contato", "contactName")}{field("Telefone", "phone")}{field("E-mail", "email", "email")}<FuelField label="Tipo de frete"><select className="input mt-1" value={form.freightType} onChange={(e) => setForm({ ...form, freightType: e.target.value })}><option>Outro</option><option>CIF</option><option>FOB</option><option>Sem frete</option></select></FuelField>
</div> : <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"><FuelField label="Simples Nacional"><select className="input mt-1" value={form.simpleNational} onChange={(e) => setForm({ ...form, simpleNational: e.target.value })}><option>NÃ£o optante</option><option>Optante</option></select></FuelField>
<FuelField label="Forma de pagamento"><select className="input mt-1" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}><option>CrÃ©dito em conta prÃ³pria</option><option>PIX</option><option>Boleto</option><option>TransferÃªncia / TED</option></select></FuelField>
{field("Chave PIX", "pixKey")}{field("Titular da conta", "accountHolder")}<FuelField label="Tipo de conta"><select className="input mt-1" value={form.accountType} onChange={(e) => setForm({ ...form, accountType: e.target.value })}><option>Conta Corrente</option><option>Conta PoupanÃ§a</option><option>Conta Pagamento</option></select></FuelField>
{field("Banco", "bank")}{field("AgÃªncia", "bankAgency")}{field("NÃºmero da conta", "bankAccount")}{field("Contato financeiro", "financialContact")}</div>}{duplicateSupplier && <div className="mt-3 rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-semibold text-red-800">âš ï¸ AtenÃ§Ã£o / è­¦å‘Šï¼šFornecedor jÃ¡ cadastrado ({duplicateSupplier.name}{duplicateSupplier.taxId ? ` Â· ${duplicateSupplier.taxId}` : ""}). Cadastro duplicado bloqueado.</div>}<div className="mt-4 flex justify-end gap-2"><button disabled={Boolean(duplicateSupplier)} className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"><CheckCircle2 size={16}/>{editingId ? "Atualizar fornecedor" : "Cadastrar fornecedor"}</button>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="btn-secondary">Cancelar</button>}</div></form>{message && <div className="border-t border-slate-200 bg-blue-50 p-3 text-sm text-blue-800">{message}</div>}</section><section className="panel overflow-hidden"><div className="panel-head flex-wrap"><div><h3>Fornecedores cadastrados</h3><p>{supplierRows.length} registro(s){canDelete ? " â€¢ exclusÃ£o disponÃ­vel somente para administrador master" : ""}</p></div><div className="flex flex-wrap gap-2"><input className="input w-48" value={supplierSearch} onChange={(e) => setSupplierSearch(e.target.value)} placeholder="Pesquisar"/><select className="input w-auto" value={supplierStatus} onChange={(e) => setSupplierStatus(e.target.value)}><option value="all">Todos</option><option value="active">Ativos</option><option value="waiting_mobilization">Aguardando mobilizaÃ§Ã£o</option><option value="inactive">Inativos</option></select><select className="input w-auto" value={supplierSortBy} onChange={(e) => setSupplierSortBy(e.target.value)}><option value="name">Ordenar: RazÃ£o social</option><option value="tradeName">Ordenar: Nome fantasia</option><option value="taxId">Ordenar: CNPJ/CPF</option><option value="city">Ordenar: Cidade</option><option value="paymentMethod">Ordenar: Pagamento</option></select><button className="btn-secondary" onClick={() => setSupplierSortDirection((value) => value === "asc" ? "desc" : "asc")}>{supplierSortDirection === "asc" ? "â†‘ Crescente" : "â†“ Decrescente"}</button></div></div><div className="overflow-x-auto"><table className="min-w-[900px]"><thead><tr><th>RazÃ£o social</th><th>Nome fantasia</th><th>CNPJ / CPF</th><th>Contato</th><th>Telefone</th><th>Pagamento</th><th>AÃ§Ãµes</th></tr></thead><tbody>{supplierRows.map((row) => <tr key={row.id}><td className="font-semibold">{row.name}</td><td>{row.tradeName || "â€”"}</td><td>{row.taxId || "â€”"}</td><td>{row.contactName || row.email || "â€”"}</td><td>{row.phone || "â€”"}</td><td>{row.paymentMethod || "â€”"}</td><td><div className="flex gap-2"><button onClick={() => { setEditingId(row.id); setForm({ ...empty, ...row }); setTab("registration"); }} className="row-action"><Pencil size={14}/>Editar</button>{canDelete && <button onClick={() => remove(row)} className="row-action text-red-700"><Trash2 size={14}/>Excluir</button>}</div></td></tr>)}{!supplierRows.length && <tr><td colSpan={7} className="py-10 text-center text-slate-500">Nenhum fornecedor encontrado.</td></tr>}</tbody></table></div></section></div>;
}

function BackupSyncPage() {
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [backups, setBackups] = useState<{ id: string; fileName: string; recordCount: number; sizeBytes: number; createdAt: string }[]>([]);
  const [online, setOnline] = useState(true);
  const [pending, setPending] = useState(0);
  const [message, setMessage] = useState("");
  const [working, setWorking] = useState(false);
  const [syncFailures, setSyncFailures] = useState<{ id: string; url: string; createdAt: string; status: number | null; error: string }[]>([]);

  async function refreshQueue() {
    setOnline(navigator.onLine);
    setPending(await offlineQueueCount().catch(() => 0));
  }
  async function loadBackups(id: string) {
    if (!id || !navigator.onLine) return setBackups([]);
    const response = await fetch(`/api/backups?companyId=${encodeURIComponent(id)}`);
    const data = await response.json();
    if (response.ok) setBackups(data.backups || []);
    else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os backups.");
  }
  useEffect(() => {
    setOnline(navigator.onLine);
    refreshQueue();
    fetch("/api/companies").then((r) => r.json()).then((data) => {
      const rows = data.companies || [];
      setCompanies(rows);
      if (rows[0]) { setCompanyId(rows[0].id); loadEquipment(rows[0].id); }
    }).catch(() => setMessage("As empresas serÃ£o carregadas quando a conexÃ£o voltar."));
    const update = () => refreshQueue();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    window.addEventListener("frota-sync-change", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      window.removeEventListener("frota-sync-change", update);
    };
  }, []);
  useEffect(() => { loadBackups(companyId); }, [companyId]);

  async function syncNow() {
    setWorking(true); setMessage("");
    const result = await flushOfflineQueue();
    setSyncFailures(result.failures || []);
    await refreshQueue();
    setWorking(false);
    setMessage(result.pending
      ? `${result.synced} sincronizado(s); ${result.pending} ainda pendente(s)${result.conflicts ? `; ${result.conflicts} duplicado(s) descartado(s)` : ""}.`
      : result.conflicts
        ? `${result.synced} sincronizado(s). ${result.conflicts} lanÃ§amento(s) duplicado(s) nÃ£o foram reenviados.`
        : "Todos os lanÃ§amentos foram sincronizados.");
  }
  async function createBackup() {
    if (!companyId) return;
    setWorking(true); setMessage("");
    const response = await fetch("/api/backups", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId }) });
    const data = await response.json();
    setWorking(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel gerar o backup.");
    setMessage("Backup criado e guardado com seguranÃ§a.");
    await loadBackups(companyId);
  }
  async function downloadBackup(id: string, fileName: string) {
    const response = await fetch(`/api/backups?companyId=${encodeURIComponent(companyId)}&id=${encodeURIComponent(id)}`);
    if (!response.ok) return setMessage("NÃ£o foi possÃ­vel baixar o backup.");
    const url = URL.createObjectURL(await response.blob());
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = fileName; anchor.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
      <section className="panel p-5">
        <div className="flex items-center gap-3">
          <div className={`iconbox ${online ? "green" : "red"}`}>{online ? <Wifi size={20} /> : <WifiOff size={20} />}</div>
          <div><h3 className="font-bold">SituaÃ§Ã£o da sincronizaÃ§Ã£o</h3><p className="text-sm text-slate-500">{online ? "Conectado Ã  base online" : "Trabalhando sem internet"}</p></div>
        </div>
        <div className="mt-5 rounded-xl border border-slate-200 p-4">
          <div className="text-3xl font-bold">{pending}</div>
          <div className="text-sm text-slate-500">lanÃ§amento(s) salvo(s) neste aparelho e ainda nÃ£o confirmado(s) na base</div>
        </div>
        <button disabled={!online || working || !pending} onClick={syncNow} className="btn-primary mt-4 w-full justify-center disabled:cursor-not-allowed disabled:opacity-50">
          <RefreshCw size={17} className={working ? "animate-spin" : ""} />Sincronizar agora
        </button>
        <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          Sem internet, os lanÃ§amentos compatÃ­veis ficam protegidos neste aparelho. NÃ£o limpe os dados do navegador antes da confirmaÃ§Ã£o da sincronizaÃ§Ã£o.
        </div>
        {syncFailures.length > 0 && <div className="mt-4 space-y-2 rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="text-sm font-bold text-red-900">Motivo dos lanÃ§amentos ainda pendentes</div>
          {syncFailures.map((failure, index) => <div key={failure.id} className="rounded-lg bg-white px-3 py-2 text-xs text-red-800">
            <div className="font-bold">LanÃ§amento {index + 1} â€¢ {failure.url.replace("/api/", "")}</div>
            <div>{failure.error}</div>
            <div className="mt-1 text-red-600">Salvo em {new Date(failure.createdAt).toLocaleString("pt-BR")}{failure.status ? ` â€¢ HTTP ${failure.status}` : ""}</div>
          </div>)}
          <div className="text-xs text-red-700">Os dados continuam protegidos neste aparelho e nÃ£o foram apagados.</div>
        </div>}
      </section>
      <section className="panel overflow-hidden">
        <div className="panel-head"><div><h3>Backups por empresa</h3><p>CÃ³pias completas separadas e disponÃ­veis para download</p></div></div>
        <div className="space-y-4 p-5">
          <label className="block text-sm font-semibold">Empresa
            <select className="input mt-2" value={companyId} onChange={(e) => { setCompanyId(e.target.value); try { localStorage.setItem("frota_master_co", e.target.value); } catch {} }}>
              <option value="">Selecione</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.tradeName}</option>)}
            </select>
          </label>
          <button disabled={!online || working || !companyId} onClick={createBackup} className="btn-primary disabled:cursor-not-allowed disabled:opacity-50">
            <DatabaseBackup size={17} />{working ? "Processando..." : "Criar backup agora"}
          </button>
          {message && <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{message}</div>}
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
            {backups.length ? backups.map((backup) => (
              <div key={backup.id} className="flex flex-wrap items-center gap-3 p-3">
                <DatabaseBackup size={18} className="text-blue-700" />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{backup.fileName}</div><div className="text-xs text-slate-500">{new Date(backup.createdAt).toLocaleString("pt-BR")} â€¢ {backup.recordCount} registros â€¢ {(backup.sizeBytes / 1024).toFixed(1)} KB</div></div>
                <button onClick={() => downloadBackup(backup.id, backup.fileName)} className="btn-secondary"><Download size={16} />Baixar</button>
              </div>
            )) : <div className="p-5 text-sm text-slate-500">Nenhum backup encontrado para esta empresa.</div>}
          </div>
        </div>
      </section>
    </div>
  );
}

function PermissionsPage() {
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [showUserForm, setShowUserForm] = useState(false);
  const [userForm, setUserForm] = useState({ name: "", email: "", role: "operator" });
  const [userMessage, setUserMessage] = useState("");
  const [userBusy, setUserBusy] = useState(false);
  const [invitationLink, setInvitationLink] = useState("");
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [invitationBusy, setInvitationBusy] = useState(false);
  const roleLabel: Record<string, string> = { super_admin: "Administrador geral", company_admin: "Administrador", manager: "Gestor", supervisor: "Supervisor", encarregado: "Encarregado", assistente: "Assistente", operator: "Operador", viewer: "Consulta" };
  async function loadUsers(id = companyId) {
    if (!id) return;
    const response = await fetch(`/api/users?companyId=${encodeURIComponent(id)}`);
    const data = await response.json();
    if (response.ok) { const nextUsers = Array.isArray(data.users) ? data.users : []; setUsers(nextUsers); setUser((current) => nextUsers.some((item: any) => item.id === current) ? current : nextUsers[0]?.id || ""); if (!user && nextUsers[0]) setProfile(roleLabel[nextUsers[0].role] || "Consulta"); } else setUserMessage(data.error || "NÃ£o foi possÃ­vel carregar os usuÃ¡rios.");
  }
  useEffect(() => {
    fetch("/api/companies").then((r) => r.json()).then((data) => {
      const rows = data.companies || []; setCompanies(rows);
      if (rows[0]) { setCompanyId(rows[0].id); loadUsers(rows[0].id); }
    }).catch(() => setUserMessage("NÃ£o foi possÃ­vel carregar as empresas."));
  }, []);
  async function createUser(event: React.FormEvent) {
    event.preventDefault(); setUserBusy(true); setUserMessage("");
    const response = await offlineRequest("/api/users", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...userForm, companyId }) });
    const data = await response.json(); setUserBusy(false);
    if (!response.ok) return setUserMessage(data.error || "NÃ£o foi possÃ­vel cadastrar o usuÃ¡rio.");
    setUserMessage(data.queued ? data.message : "UsuÃ¡rio cadastrado. Selecione-o, aprove os mÃ³dulos e gere o convite para criar a senha.");
    setUserForm({ name: "", email: "", role: "operator" }); setShowUserForm(false); if (!data.queued) await loadUsers();
  }
  const modules = [
    "Empresas (administrador)",
    "UsuÃ¡rios (administrador)",
    "Cadastros e fornecedores",
    "Contratos",
    "Equipamentos",
    "ManutenÃ§Ã£o",
    "Partes diÃ¡rias",
    "Abastecimento",
    "ApropriaÃ§Ã£o",
    "RelatÃ³rios",
  ];
  const permissionModuleKeys = ["companies", "users", "master_data", "contracts", "equipment", "maintenance", "daily_parts", "fuel", "appropriation", "reports"];
  const [user, setUser] = useState("");
  const [profile, setProfile] = useState("Gestor");
  const [rules, setRules] = useState<Record<string, boolean[]>>(() =>
    Object.fromEntries(modules.map((m, i) => [m, [true, i < 10, i < 9, false, i < 6, false, false, true]])),
  );
  const [saved, setSaved] = useState(false);
  const [permissionsBusy, setPermissionsBusy] = useState(false);
  useEffect(() => {
    if (!companyId || !user) { setSaved(false); return; }
    let cancelled = false;
    setPermissionsBusy(true);
    fetch(`/api/permissions?companyId=${encodeURIComponent(companyId)}&companyUserId=${encodeURIComponent(user)}`)
      .then(async (response) => ({ response, data: await response.json() }))
      .then(({ response, data }) => {
        if (cancelled) return;
        if (!response.ok) { setUserMessage(data.error || "NÃ£o foi possÃ­vel carregar as permissÃµes."); return; }
        const next = Object.fromEntries(modules.map((module) => [module, [false, false, false, false, false, false, false, false]])) as Record<string, boolean[]>;
        for (const permission of data.permissions || []) {
          const indexes = permissionModuleKeys.map((key, index) => key === permission.module ? index : -1).filter((index) => index >= 0);
          for (const index of indexes) next[modules[index]] = [permission.canView, permission.canCreate, permission.canUpdate, permission.canDelete, permission.canApprove, permission.canCancel, permission.canReopen, permission.canReport];
        }
        setRules(next); setSaved(true);
      })
      .catch(() => { if (!cancelled) setUserMessage("NÃ£o foi possÃ­vel carregar as permissÃµes."); })
      .finally(() => { if (!cancelled) setPermissionsBusy(false); });
    return () => { cancelled = true; };
  }, [companyId, user]);
  async function savePermissions() {
    if (!companyId || !user) { setUserMessage("Selecione um usuÃ¡rio antes de salvar as permissÃµes."); return; }
    setPermissionsBusy(true);
    const permissionsByModule = new Map<string, boolean[]>();
    modules.forEach((module, index) => permissionsByModule.set(permissionModuleKeys[index], rules[module] || [false, false, false, false, false, false, false, false]));
    const response = await fetch("/api/permissions", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, companyUserId: user, permissions: [...permissionsByModule].map(([module, values]) => ({ module, canView: !!values?.[0], canCreate: !!values?.[1], canUpdate: !!values?.[2], canDelete: !!values?.[3], canApprove: !!values?.[4], canCancel: !!values?.[5], canReopen: !!values?.[6], canReport: !!values?.[7] })) }) });
    const data = await response.json().catch(() => ({})); setPermissionsBusy(false); setSaved(response.ok);
    setUserMessage(response.ok ? "MÃ³dulos autorizados salvos no sistema." : data.error || "NÃ£o foi possÃ­vel salvar as permissÃµes.");
  }
  async function generateInvitation() {
    if (!companyId || !user) { setUserMessage("Selecione o usu\u00e1rio que receber\u00e1 o convite."); return; }
    setInvitationBusy(true); setUserMessage("");
    try {
      const response = await fetch("/api/auth/invitation", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, companyUserId: user }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) { setInvitationLink(""); setUserMessage(data.error || "N\u00e3o foi poss\u00edvel gerar o convite."); return; }
      const link = `${window.location.origin}${data.invitationUrl}`;
      setInvitationLink(link);
      setUserMessage(`Convite criado para ${data.email}. Ele expira em 48 horas; copie o link e envie ao funcion\u00e1rio.`);
    } catch {
      setUserMessage("Falha de conex\u00e3o ao gerar o convite. Verifique a conexï¿½o e tente novamente.");
    } finally { setInvitationBusy(false); }
  }
  function toggle(module: string, index: number) {
    if (profile === "Administrador geral") return;
    setRules((r) => ({
      ...r,
      [module]: r[module].map((v, i) => (i === index ? !v : v)),
    }));
    setSaved(false);
    setInvitationLink("");
  }
  return (
    <div className="space-y-4">
    <section className="panel p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="min-w-64 text-sm font-semibold text-slate-700">Empresa<select className="input mt-1 text-slate-900" value={companyId} onChange={(e) => { setCompanyId(e.target.value); loadUsers(e.target.value); }}><option value="">Selecione</option>{companies.map((company) => <option key={company.id} value={company.id}>{company.tradeName}</option>)}</select></label>
        <button onClick={() => setShowUserForm(!showUserForm)} className="btn-primary"><Plus size={17} />{showUserForm ? "Fechar" : "Novo usuÃ¡rio"}</button>
      </div>
      {showUserForm && <form onSubmit={createUser} className="mt-5 grid gap-3 border-t border-slate-100 pt-5 md:grid-cols-3">
        <label className="text-sm font-semibold">Nome completo<input required className="input mt-1" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} placeholder="Nome do usuÃ¡rio" /></label>
        <label className="text-sm font-semibold">E-mail<input required type="email" className="input mt-1" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} placeholder="usuario@empresa.com" /></label>
        <label className="text-sm font-semibold">Perfil do usuÃ¡rio<select className="input mt-1" value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}><option value="company_admin">Administrador</option><option value="manager">Gestor</option>
            <option value="supervisor">Supervisor</option>
            <option value="encarregado">Encarregado</option>
            <option value="assistente">Assistente</option><option value="operator">Operador</option><option value="viewer">Consulta</option><option value="super_admin">Administrador Master</option></select></label>
        <div className="md:col-span-3 flex justify-end"><button disabled={userBusy || !companyId} className="btn-primary"><ShieldCheck size={17} />{userBusy ? "Salvando..." : "Cadastrar usuÃ¡rio"}</button></div>
      </form>}
      <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">Cadastre o funcionÃ¡rio, selecione os mÃ³dulos que ele poderÃ¡ acessar e salve a aprovaÃ§Ã£o. Depois gere o convite e envie o link ao funcionÃ¡rio para que ele crie a prÃ³pria senha.</div>
      {userMessage && <div className="mt-3 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{userMessage}</div>}
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>SituaÃ§Ã£o</th><th>AÃ§Ãµes</th></tr></thead><tbody>{(Array.isArray(users) ? users : []).map((item) => <tr key={item.id}><td className="font-semibold">{item.displayName || "UsuÃ¡rio jÃ¡ vinculado"}</td><td>{item.email || "Conta vinculada anteriormente"}</td><td>{roleLabel[item.role] || item.role}</td><td><Badge tone={item.active ? "green" : "slate"}>{item.active ? "Ativo" : "Inativo"}</Badge></td><td><button type="button" className="row-action" onClick={() => { setUser(item.id); setProfile(roleLabel[item.role] || "Consulta"); setSaved(false); document.getElementById("user-permissions")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Editar perfil</button></td></tr>)}{!users.length && <tr><td colSpan={5} className="py-8 text-center text-slate-500">Nenhum usuÃ¡rio cadastrado nesta empresa.</td></tr>}</tbody></table></div>
    </section>
    <DeletionApprovalPanel companyId={companyId}/>
    <section id="user-permissions" className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-5">
        <div className="flex-1">
          <h3 className="font-bold">PermissÃµes por usuÃ¡rio e mÃ³dulo</h3>
          <p className="text-sm text-slate-500">
            Administrador / ç®¡ç†å‘˜ possui acesso total. Os demais perfis seguem esta matriz.
          </p>
        </div>
        <select
          className="input w-auto"
          value={user}
          onChange={(e) => { const selected = users.find((item) => item.id === e.target.value); setUser(e.target.value); if (selected) setProfile(roleLabel[selected.role] || "Consulta"); setSaved(false); }}
        >
          <option value="">Selecione o usuÃ¡rio</option>
          {(Array.isArray(users) ? users : []).map((item) => <option key={item.id} value={item.id}>{item.displayName || item.email || "UsuÃ¡rio"} â€¢ {roleLabel[item.role] || item.role}</option>)}
        </select>
        <select className="input w-auto" value={(Array.isArray(users) ? users : []).find((item) => item.id === user)?.role || ""} onChange={async (e) => { const role = e.target.value; const selected = users.find((item) => item.id === user); if (!selected) return; const response = await fetch("/api/users", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, companyUserId: user, role }) }); const data = await response.json().catch(() => ({})); if (!response.ok) { setUserMessage(data.error || "NÃ£o foi possÃ­vel alterar o perfil."); return; } setProfile(roleLabel[role] || role); setUserMessage("Perfil do usuÃ¡rio atualizado."); await loadUsers(); }} disabled={!user}>
          <option value="">Perfil do usuÃ¡rio</option>
          <option value="company_admin">Administrador</option>
          <option value="manager">Gestor</option>
            <option value="supervisor">Supervisor</option>
            <option value="encarregado">Encarregado</option>
            <option value="assistente">Assistente</option>
          <option value="operator">Operador</option>
          <option value="viewer">Consulta</option>
          <option value="super_admin">Administrador Master</option>
        </select>
      </div>
      {profile === "Administrador" && <div className="border-b border-blue-200 bg-blue-50 px-5 py-4"><div className="font-bold text-blue-900">Administrador / ç®¡ç†å‘˜ â€” acesso total</div><p className="mt-1 text-sm text-blue-800">Pode cadastrar e alterar usuÃ¡rios, empresas, fornecedores, obras, centros de custo e equipamentos; consultar e alterar todos os registros; aprovar, cancelar, reabrir e gerar todos os relatÃ³rios.</p></div>}
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>MÃ³dulo</th>
              <th className="text-center">Visualizar</th>
              <th className="text-center">Incluir</th>
              <th className="text-center">Alterar</th>
              <th className="text-center">Excluir</th>
              <th className="text-center">Aprovar</th>
              <th className="text-center">Cancelar</th>
              <th className="text-center">Reabrir</th>
              <th className="text-center">RelatÃ³rios</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => (
              <tr key={m}>
                <td className="font-semibold">{m}</td>
                {(rules?.[m] || [false, false, false, false, false, false, false, false]).map((checked, i) => (
                  <td key={i} className="text-center">
                    <input
                      aria-label={`${["Visualizar", "Incluir", "Alterar", "Excluir", "Aprovar", "Cancelar", "Reabrir", "RelatÃ³rios"][i]} ${m}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(m, i)}
                      disabled={!user || permissionsBusy}
                      className="h-5 w-5 accent-blue-700"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 p-4">
        <span className="text-sm text-emerald-700">
          {userMessage || (saved ? "PermissÃµes carregadas/salvas no sistema." : "AlteraÃ§Ãµes ainda nÃ£o salvas.")}
        </span>
        <div className="flex flex-wrap gap-2"><button onClick={savePermissions} disabled={!user || permissionsBusy} className="btn-primary">
          <ShieldCheck size={17} />{permissionsBusy ? "Salvando..." : "Aprovar mÃ³dulos e salvar"}
        </button><button onClick={generateInvitation} disabled={!user || invitationBusy || permissionsBusy} className="btn-secondary">{invitationBusy ? "Gerando convite..." : "Gerar convite para criar senha"}</button></div>
      </div>
      {invitationLink && <div className="border-t border-emerald-200 bg-emerald-50 p-4"><label className="block text-sm font-bold text-emerald-900">Link de primeiro acesso (vÃ¡lido por 48 horas)<input readOnly className="input mt-2 bg-white" value={invitationLink} onFocus={(event) => event.currentTarget.select()} /></label><button className="mt-2 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm font-bold text-emerald-800" onClick={async () => { try { await navigator.clipboard.writeText(invitationLink); } catch { const el = document.createElement("textarea"); el.value = invitationLink; document.body.appendChild(el); el.select(); document.execCommand("copy"); el.remove(); } setCopiedInvite(true); setTimeout(() => setCopiedInvite(false), 3000); }}>{copiedInvite ? "âœ“ Link copiado!" : "Copiar link do convite"}</button><a href={"https://wa.me/?text=" + encodeURIComponent("OlÃ¡! Segue seu link de primeiro acesso ao Frota One GestÃ£o (vÃ¡lido por 48h): " + invitationLink)} target="_blank" rel="noopener noreferrer" className="ml-2 mt-2 inline-flex items-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-700">Enviar no WhatsApp</a></div>}
    </section>
    <section className="grid gap-3 md:grid-cols-3">
      <div className="panel p-4"><div className="text-sm font-bold">Cadastros / ç™»è®°</div><p className="mt-1 text-sm text-slate-500">UsuÃ¡rios, empresas, fornecedores, obras, centros de custo, equipamentos, marcas e modelos.</p></div>
      <div className="panel p-4"><div className="text-sm font-bold">Controle / ç®¡æŽ§</div><p className="mt-1 text-sm text-slate-500">Consulta e alteraÃ§Ã£o total, incluindo aprovaÃ§Ã£o, cancelamento e reabertura com auditoria.</p></div>
      <div className="panel p-4"><div className="text-sm font-bold">RelatÃ³rios / æŠ¥å‘Š</div><p className="mt-1 text-sm text-slate-500">EmissÃ£o de todos os relatÃ³rios operacionais, financeiros e gerenciais.</p></div>
    </section>
    </div>
  );
}

function RealAlerts() {
  const [alerts, setAlerts] = useState<{ contracts: any[]; tachographs: any[]; orders: any[] }>({ contracts: [], tachographs: [], orders: [] });
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    try {
      const companyResponse = await fetch("/api/companies"), companyData = await companyResponse.json(), companyId = companyData.companies?.[0]?.id;
      if (!companyId) return;
      const [contractResponse, equipmentResponse, orderResponse] = await Promise.all([fetch(`/api/contracts?companyId=${encodeURIComponent(companyId)}`), fetch(`/api/equipment?companyId=${encodeURIComponent(companyId)}`), fetch(`/api/maintenance?companyId=${encodeURIComponent(companyId)}`)]);
      const [contractData, equipmentData, orderData] = await Promise.all([contractResponse.json(), equipmentResponse.json(), orderResponse.json()]);
      const now = new Date(), inThirtyDays = new Date(now.getTime() + 30 * 86400000);
      const contracts = (contractData.contracts || []).filter((row: any) => { const date = new Date(`${row.endsAt}T23:59:59`); return date >= now && date <= inThirtyDays; });
      const tachographs = (equipmentData.equipment || []).filter((row: any) => { if (!row.tachographExpiryDate) return false; const date = new Date(`${row.tachographExpiryDate}T23:59:59`); return date >= now && date <= inThirtyDays; });
      const orders = (orderData.orders || []).filter((row: any) => {
        const status = String(row.status || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const maintenanceStatus = String(row.maintenanceStatus || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        return !row.closedAt && !["closed", "concluido", "concluida"].includes(status) && !maintenanceStatus.includes("concluid");
      });
      setAlerts({ contracts, tachographs, orders });
    } finally { setLoading(false); }
  })(); }, []);
  if (loading) return <div className="rounded-xl bg-blue-50 p-4 text-sm font-semibold text-blue-800">Consultando alertas reais...</div>;
  const total = alerts.contracts.length + alerts.tachographs.length + alerts.orders.length;
  if (!total) return <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">Nenhum alerta real identificado para a SEPCO1.</div>;
  return <div className="space-y-3">
    {alerts.contracts.map((row: any) => <AlertItem key={`contract-${row.id}`} icon={CalendarClock} color="red" title={`${row.number} vence em ${Math.max(0, Math.ceil((new Date(`${row.endsAt}T23:59:59`).getTime() - Date.now()) / 86400000))} dias`} text={`${row.supplierName || "Locador nÃ£o informado"} â€¢ ${row.object || "Contrato"}`}/>)}
    {alerts.tachographs.map((row: any) => <AlertItem key={`tachograph-${row.id}`} icon={ShieldCheck} color="amber" title="TacÃ³grafo prÃ³ximo do vencimento" text={`Frota ${row.fleetNumber} â€¢ ${row.plate || "sem placa"} â€¢ vencimento em ${String(row.tachographExpiryDate).split("-").reverse().join("/")}.`}/>)}
    {alerts.orders.length > 0 && <AlertItem icon={Wrench} color="amber" title={`${alerts.orders.length} O.S. em andamento`} text="Consulte Ordens de ServiÃ§o para acompanhar os registros reais."/>}
  </div>;
}

function Modal({ kind, close }: { kind: string; close: () => void }) {
  const standalone =
    kind === "nova empresa" || kind === "novo contrato" || kind === "nova o.s.";
  const wide = kind === "novo contrato" || kind === "nova o.s.";
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-2 sm:p-4">
      <div className={`flex max-h-[96dvh] w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ${wide ? "max-w-[96vw] xl:max-w-7xl" : "max-w-lg"}`}>
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 p-4 sm:p-5">
          <div>
            <h3 className="text-lg font-bold capitalize">{kind}</h3>
            <p className="text-sm text-slate-500">
              Preencha ou revise as informaÃ§Ãµes abaixo.
            </p>
          </div>
          <button onClick={close} className="rounded-lg p-2 hover:bg-slate-100">
            <X />
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden p-4 sm:p-5">
          {kind === "nova empresa" ? (
            <CompanyForm close={close} />
          ) : kind === "novo contrato" ? (
            <ContractForm close={close} />
          ) : kind === "nova o.s." ? (
            <MaintenanceForm close={close} />
          ) : kind === "alertas" ? (
            <RealAlerts />
          ) : kind.includes("importar") ? (
            <>
              <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center">
                <Upload className="mx-auto text-blue-700" />
                <div className="mt-3 font-semibold">
                  Arraste a planilha ou escolha o arquivo
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  XLSX ou CSV â€¢ identificaÃ§Ã£o por frota e/ou placa
                </div>
                <button className="btn-secondary mt-4">Escolher arquivo</button>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
                O sistema validarÃ¡ duplicidades e divergÃªncias entre nÃºmero de
                frota e placa antes de importar.
              </div>
            </>
          ) : kind === "contrato" ? (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm font-semibold text-blue-900">Consulte o mÃ³dulo Contratos para abrir os dados reais do contrato selecionado.</div>
          ) : (
            <>
              <label className="block text-sm font-semibold">
                IdentificaÃ§Ã£o
                <input
                  className="input mt-2"
                  placeholder="Informe o nÃºmero, placa ou descriÃ§Ã£o"
                />
              </label>
              <label className="block text-sm font-semibold">
                ObservaÃ§Ã£o
                <textarea
                  className="input mt-2 min-h-24"
                  placeholder="InformaÃ§Ãµes adicionais"
                />
              </label>
            </>
          )}
        </div>
        {!standalone && (
          <div className="flex justify-end gap-2 border-t border-slate-200 p-4">
            <button onClick={close} className="btn-secondary">
              Cancelar
            </button>
            <button onClick={close} className="btn-primary">
              Confirmar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CompanyForm({ close }: { close: () => void }) {
  const [form, setForm] = useState({ legalName: "", tradeName: "", taxId: "" });
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const response = await offlineRequest("/api/companies", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    setSaving(false);
    if (!response.ok)
      return setMessage(data.error || "NÃ£o foi possÃ­vel cadastrar.");
    if (data.queued) {
      setMessage(data.message);
      setTimeout(close, 1200);
    } else {
      close();
      window.location.reload();
    }
  }
  return (
    <form onSubmit={save} className="space-y-4">
      <label className="block text-sm font-semibold">
        RazÃ£o social
        <input
          required
          className="input mt-2"
          value={form.legalName}
          onChange={(e) => setForm({ ...form, legalName: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">
        Nome fantasia
        <input
          required
          className="input mt-2"
          value={form.tradeName}
          onChange={(e) => setForm({ ...form, tradeName: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">
        CNPJ
        <input
          required
          className="input mt-2"
          value={form.taxId}
          onChange={(e) => setForm({ ...form, taxId: e.target.value })}
          placeholder="00.000.000/0000-00"
        />
      </label>
      {message && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {message}
        </div>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={close} className="btn-secondary">
          Cancelar
        </button>
        <button disabled={saving} className="btn-primary">
          {saving ? "Salvando..." : "Cadastrar empresa"}
        </button>
      </div>
    </form>
  );
}

function CompaniesPage({ setModal }: { setModal: (value: string) => void }) {
  const [companies, setCompanies] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [query, setQuery] = useState("");
  const [companySortBy, setCompanySortBy] = useState("legalName");
  const [companySortDirection, setCompanySortDirection] = useState<"asc" | "desc">("asc");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({ legalName: "", tradeName: "", taxId: "" });

  async function load() {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/companies");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "NÃ£o foi possÃ­vel carregar as empresas.");
      setCompanies(data.companies || []);
      setSelected((current: any) => current ? (data.companies || []).find((row: any) => row.id === current.id) || null : null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "NÃ£o foi possÃ­vel carregar as empresas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);
  const filtered = companies.filter((row) => `${row.legalName} ${row.tradeName} ${row.taxId}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => { const result = String(a[companySortBy] || "").localeCompare(String(b[companySortBy] || ""), "pt-BR", { numeric: true, sensitivity: "base" }); return companySortDirection === "asc" ? result : -result; });
  const roleLabel: Record<string, string> = { super_admin: "Administrador geral", company_admin: "Administrador da empresa", manager: "Gestor", operator: "Operador", viewer: "Consulta" };
  const formatTaxId = (value = "") => value.replace(/\D/g, "").replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2}).*/, "$1.$2.$3/$4-$5");

  function startEditing(company: any) {
    setSelected(company);
    setEditForm({ legalName: company.legalName || "", tradeName: company.tradeName || "", taxId: formatTaxId(company.taxId || "") });
    setMessage("");
    setEditing(true);
  }

  async function saveCompany(event: React.FormEvent) {
    event.preventDefault(); if (!selected) return; setSaving(true); setMessage("");
    const response = await fetch("/api/companies", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: selected.id, ...editForm }) });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel alterar a empresa.");
    setSelected(data.company); setEditing(false); setMessage("InformaÃ§Ãµes da empresa alteradas e registradas no histÃ³rico."); await load();
  }

  async function deleteCompany(company: any) {
    const reason = window.prompt(`Informe o motivo para excluir â€œ${company.tradeName}â€.\n\nA empresa serÃ¡ retirada das listas, mas seus registros serÃ£o preservados para auditoria.`);
    if (reason === null) return;
    if (reason.trim().length < 10) return setMessage("Informe uma justificativa com pelo menos 10 caracteres.");
    if (!window.confirm(`Confirma a exclusÃ£o de â€œ${company.tradeName}â€?`)) return;
    const response = await fetch("/api/companies", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: company.id, reason }) });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel excluir a empresa.");
    setSelected(null); setEditing(false); setMessage(data.message); await load();
  }

  if (selected) return (
    <section className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
        <div><h3 className="text-xl font-black">Dados da empresa</h3><p className="text-sm text-slate-500">IdentificaÃ§Ã£o da empresa administrada e seu vÃ­nculo de acesso.</p></div>
        <div className="flex flex-wrap gap-2"><button className="btn-secondary" onClick={() => startEditing(selected)}><Pencil size={17}/>Alterar informaÃ§Ãµes</button><button className="row-action text-red-700" onClick={() => deleteCompany(selected)}><Trash2 size={15}/>Excluir empresa</button><button className="btn-secondary" onClick={() => { setSelected(null); setEditing(false); }}><X size={17}/>Fechar detalhes</button></div>
      </div>
      {message && <div className={`border-b p-3 text-sm font-semibold ${message.includes("alteradas") ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}
      {editing ? <form onSubmit={saveCompany} className="space-y-4 p-5"><div className="grid gap-4 md:grid-cols-3"><label className="text-sm font-semibold">RazÃ£o social<input required className="input mt-2" value={editForm.legalName} onChange={(e) => setEditForm({ ...editForm, legalName: e.target.value })}/></label><label className="text-sm font-semibold">Nome fantasia<input required className="input mt-2" value={editForm.tradeName} onChange={(e) => setEditForm({ ...editForm, tradeName: e.target.value })}/></label><label className="text-sm font-semibold">CNPJ<input required className="input mt-2" value={editForm.taxId} onChange={(e) => setEditForm({ ...editForm, taxId: e.target.value })}/></label></div><div className="flex justify-end gap-2"><button type="button" className="btn-secondary" onClick={() => setEditing(false)}>Cancelar</button><button disabled={saving} className="btn-primary">{saving ? "Salvando..." : "Salvar alteraÃ§Ãµes"}</button></div></form> : <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
        <CompanyDetail label="RazÃ£o social" value={selected.legalName}/>
        <CompanyDetail label="Nome fantasia" value={selected.tradeName}/>
        <CompanyDetail label="CNPJ" value={formatTaxId(selected.taxId)}/>
        <CompanyDetail label="Seu perfil nesta empresa" value={roleLabel[selected.role] || selected.role}/>
        <CompanyDetail label="SituaÃ§Ã£o" value="Ativa" tone="green"/>
        <CompanyDetail label="SeparaÃ§Ã£o de dados" value="Contratos, mediÃ§Ãµes e operaÃ§Ã£o prÃ³prios"/>
      </div>}
      <div className="border-t border-slate-200 bg-blue-50 p-4 text-sm text-blue-900">Os registros desta empresa permanecem isolados das demais empresas administradas. O acesso aos mÃ³dulos Ã© definido em <strong>UsuÃ¡rios e permissÃµes</strong>.</div>
    </section>
  );

  return (
    <div className="space-y-4">
      {message && <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</div>}
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
          <div className="relative min-w-[260px] flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={18}/><input className="input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por razÃ£o social, nome fantasia ou CNPJ..."/></div>
          <select className="input w-auto" value={companySortBy} onChange={(e) => setCompanySortBy(e.target.value)}><option value="legalName">Ordenar: RazÃ£o social</option><option value="tradeName">Ordenar: Nome fantasia</option><option value="taxId">Ordenar: CNPJ</option><option value="role">Ordenar: Perfil</option></select><button className="btn-secondary" onClick={() => setCompanySortDirection((value) => value === "asc" ? "desc" : "asc")}>{companySortDirection === "asc" ? "â†‘ Crescente" : "â†“ Decrescente"}</button>
          <button className="btn-secondary" onClick={load}><RefreshCw size={17}/>Atualizar</button>
          <button className="btn-primary" onClick={() => setModal("nova empresa")}><Plus size={17}/>Nova empresa</button>
        </div>
        <div className="overflow-x-auto"><table className="min-w-[820px]"><thead><tr><th>RazÃ£o social</th><th>Nome fantasia</th><th>CNPJ</th><th>Perfil</th><th>SituaÃ§Ã£o</th><th></th></tr></thead><tbody>
          {filtered.map((row) => <tr key={row.id}><td className="font-semibold">{row.legalName}</td><td>{row.tradeName}</td><td>{formatTaxId(row.taxId)}</td><td>{roleLabel[row.role] || row.role}</td><td><Badge tone="green">Ativa</Badge></td><td><div className="flex flex-wrap gap-2"><button className="row-action" onClick={() => setSelected(row)}>Abrir</button><button className="row-action text-blue-700" onClick={() => startEditing(row)}><Pencil size={14}/>Alterar</button><button className="row-action text-red-700" onClick={() => deleteCompany(row)}><Trash2 size={14}/>Excluir</button></div></td></tr>)}
          {!loading && !filtered.length && <tr><td colSpan={6} className="py-10 text-center text-slate-500">Nenhuma empresa encontrada.</td></tr>}
          {loading && <tr><td colSpan={6} className="py-10 text-center text-slate-500">Carregando empresas...</td></tr>}
        </tbody></table></div>
      </section>
    </div>
  );
}

function CompanyDetail({ label, value, tone }: { label: string; value: string; tone?: "green" }) {
  return <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</div><div className={`mt-2 font-semibold ${tone === "green" ? "text-emerald-700" : "text-slate-900"}`}>{value || "â€”"}</div></div>;
}

function ContractForm({ close }: { close: () => void }) {
  const [companies, setCompanies] = useState<{ id: string; tradeName: string }[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [equipmentOptions, setEquipmentOptions] = useState<any[]>([]); 
  const [initialContracts, setInitialContracts] = useState<any[]>([]);
  const [contractProjects, setContractProjects] = useState<any[]>([]);
  const [form, setForm] = useState({ companyId: "", number: "", object: "", contractType: "LocaÃ§Ã£o de equipamento sem operador", documentKind: "initial", parentContractId: "", amendmentNumber: "1", supplierName: "", projectName: "", startsAt: "", endsAt: "" });
  const newItem = () => ({ id: crypto.randomUUID(), equipmentId: "", startsAt: "", endsAt: "", billingMode: "Mensal", monthlyEquipment: 0, monthlyOperator: 0, mobilization: 0, demobilization: 0, quantity: Math.max(0.001, parseNum(getVal("QUANTIDADE", "Quantidade", "QTD", "Qtd")) || 1), status: "mobilized" });
  const [items, setItems] = useState<any[]>([newItem()]);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({ code: "", name: "", description: "" });
  async function loadOptions(companyId: string) {
    if (!companyId) return;
    const [response, projectsResponse] = await Promise.all([fetch(`/api/contracts?companyId=${encodeURIComponent(companyId)}&options=1`), fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=obra`)]), data = await response.json(), projectsData = await projectsResponse.json();
    if (response.ok) { setSuppliers(data.suppliers || []); setEquipmentOptions(data.equipment || []); setInitialContracts(data.initialContracts || []); } else setMessage(data.error || "NÃ£o foi possÃ­vel carregar os dados do contrato.");
    if (projectsResponse.ok) setContractProjects((projectsData.records || []).filter((row: any) => row.active));
  }
  useEffect(() => { fetch("/api/companies").then((r) => r.json()).then((data) => { const rows = data.companies || []; setCompanies(rows); if (rows[0]) { setForm((current) => ({ ...current, companyId: rows[0].id })); loadOptions(rows[0].id); } }).catch(() => setMessage("NÃ£o foi possÃ­vel carregar as empresas.")); }, []);
  function updateItem(id: string, key: string, value: string | number) { setItems((rows) => rows.map((row) => row.id === id ? { ...row, [key]: value } : row)); }
  async function saveSupplier(event: React.SyntheticEvent) {
    event.preventDefault(); setMessage("");
    const response = await offlineRequest("/api/suppliers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId: form.companyId, name: newSupplier.name, taxId: newSupplier.code, contactName: newSupplier.description }) });
    const data = await response.json();
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel cadastrar o locador/fornecedor.");
    setForm((current) => ({ ...current, supplierName: data.supplier.name })); setNewSupplier({ code: "", name: "", description: "" }); setShowSupplierForm(false); await loadOptions(form.companyId); setMessage("Locador/fornecedor cadastrado e selecionado no contrato.");
  }
  function monthsBetween(start: string, end: string) { if (!start || !end) return 0; try { return countContractMonthsInclusive(start, end); } catch { return 0; } }
  const includesOperator = form.contractType.toLowerCase().includes("operador") || form.contractType.toLowerCase().includes("mÃ£o de obra");
  const total = items.reduce((sum, row) => sum + ((Number(row.monthlyEquipment) + Number(row.monthlyOperator)) * monthsBetween(row.startsAt, row.endsAt) + Number(row.mobilization) + Number(row.demobilization)) * Number(row.quantity || 1), 0);
  async function save(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    const starts = items.map((row) => row.startsAt).filter(Boolean).sort(), ends = items.map((row) => row.endsAt).filter(Boolean).sort();
    const response = await offlineRequest("/api/contracts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...form, startsAt: starts[0] || form.startsAt, endsAt: ends.at(-1) || form.endsAt, totalCents: Math.round(total * 100), monthlyAmountCents: Math.round(items.reduce((sum, row) => sum + Number(row.monthlyEquipment) + Number(row.monthlyOperator), 0) * 100), monthlyRentCents: Math.round(items.reduce((sum, row) => sum + Number(row.monthlyEquipment), 0) * 100), monthlyLaborCents: Math.round(items.reduce((sum, row) => sum + Number(row.monthlyOperator), 0) * 100), amendmentNumber: Number(form.amendmentNumber), items }) });
    const data = await response.json(); setSaving(false);
    if (!response.ok) return setMessage(data.error || "NÃ£o foi possÃ­vel salvar o contrato.");
    if (data.queued) setMessage(data.message); else { setMessage(form.documentKind === "amendment" ? "Aditivo cadastrado e pronto para gerar o Anexo I." : "Contrato inicial cadastrado e pronto para gerar o Anexo I."); setTimeout(close, 1400); }
  }
  return <form onSubmit={save} className="space-y-5">
    <div className="grid gap-3 md:grid-cols-3"><FuelField label="Empresa"><select required className="input mt-1" value={form.companyId} onChange={(e) => { setForm({ ...form, companyId: e.target.value }); loadOptions(e.target.value); }}><option value="">Selecione</option>{companies.map((row) => <option key={row.id} value={row.id}>{row.tradeName}</option>)}</select></FuelField>
<FuelField label="Documento"><select className="input mt-1" value={form.documentKind} onChange={(e) => setForm({ ...form, documentKind: e.target.value, parentContractId: "" })}><option value="initial">Primeiro contrato</option><option value="amendment">Aditivo</option></select></FuelField>
{form.documentKind === "amendment" ? <FuelField label="Contrato inicial"><select required className="input mt-1" value={form.parentContractId} onChange={(e) => setForm({ ...form, parentContractId: e.target.value })}><option value="">Selecione</option>{initialContracts.map((row) => <option key={row.id} value={row.id}>{row.number} â€¢ {row.supplierName || row.object}</option>)}</select></FuelField>
 : <FuelField label="NÃºmero do contrato"><input required className="input mt-1" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })}/></FuelField>
}</div>
    {form.documentKind === "amendment" && <div className="grid gap-3 md:grid-cols-2"><FuelField label="NÃºmero do aditivo"><input required type="number" min="1" className="input mt-1" value={form.amendmentNumber} onChange={(e) => setForm({ ...form, amendmentNumber: e.target.value })}/></FuelField>
<FuelField label="IdentificaÃ§Ã£o do documento"><input required className="input mt-1" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="Ex.: CT-2025 - Aditivo I"/></FuelField>
</div>}
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"><FuelField label="Locador / fornecedor"><select required className="input mt-1" value={form.supplierName} onChange={(e) => setForm({ ...form, supplierName: e.target.value })}><option value="">Selecione um cadastro</option>{suppliers.map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}</select><button type="button" onClick={() => setShowSupplierForm(!showSupplierForm)} className="mt-2 text-sm font-bold text-blue-700 hover:underline"><Plus className="mr-1 inline" size={14}/>{showSupplierForm ? "Fechar cadastro" : "Cadastrar novo locador/fornecedor"}</button></FuelField>
<FuelField label="Tipo de contrato"><select className="input mt-1" value={form.contractType} onChange={(e) => { const next = e.target.value; setForm({ ...form, contractType: next }); if (!next.toLowerCase().includes("operador") && !next.toLowerCase().includes("mÃ£o de obra")) setItems((rows) => rows.map((row) => ({ ...row, monthlyOperator: 0 }))); }}><option>LocaÃ§Ã£o de equipamento sem operador</option><option>LocaÃ§Ã£o de equipamento com operador</option><option>LocaÃ§Ã£o + MÃ£o de obra</option><option>PrestaÃ§Ã£o de serviÃ§os</option></select></FuelField>
<FuelField label="Obra / projeto"><select required className="input mt-1" value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })}><option value="">Selecione uma obra cadastrada</option>{contractProjects.map((row) => <option key={row.id} value={row.name}>{row.code ? `${row.code} â€¢ ` : ""}{row.name}</option>)}</select></FuelField>
<FuelField label="Objeto do contrato"><input required className="input mt-1" value={form.object} onChange={(e) => setForm({ ...form, object: e.target.value })}/></FuelField>
</div>
    {showSupplierForm && <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="mb-3"><h4 className="font-bold text-blue-950">Cadastro rÃ¡pido de locador/fornecedor</h4><p className="text-sm text-blue-800">O cadastro ficarÃ¡ disponÃ­vel tambÃ©m para contratos, notas fiscais, cotaÃ§Ãµes e ordens de serviÃ§o.</p></div><div className="grid gap-3 md:grid-cols-[180px_1fr_1fr_auto]"><FuelField label="CPF / CNPJ ou cÃ³digo"><input className="input mt-1 bg-white" value={newSupplier.code} onChange={(e) => setNewSupplier({ ...newSupplier, code: e.target.value })}/></FuelField>
<FuelField label="Nome / razÃ£o social"><input className="input mt-1 bg-white" value={newSupplier.name} onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}/></FuelField>
<FuelField label="ObservaÃ§Ã£o / contato"><input className="input mt-1 bg-white" value={newSupplier.description} onChange={(e) => setNewSupplier({ ...newSupplier, description: e.target.value })}/></FuelField>
<div className="flex items-end"><button type="button" onClick={saveSupplier} className="btn-primary"><CheckCircle2 size={16}/>Salvar cadastro</button></div></div></div>}
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900"><strong>Regra:</strong> um contrato ou aditivo pode possuir vÃ¡rios equipamentos. Cada equipamento terÃ¡ sua prÃ³pria data de entrada, data final e valores para alimentar o Anexo I. <strong>Com operador</strong> e <strong>com mÃ£o de obra</strong> usam o mesmo critÃ©rio: valor do equipamento + valor do operador/mÃ£o de obra.</div>
    <div className="space-y-3"><div className="flex items-center justify-between"><h4 className="font-bold">Equipamentos do contrato / aditivo</h4><button type="button" onClick={() => setItems((rows) => [...rows, newItem()])} className="btn-secondary"><Plus size={16}/>Adicionar equipamento</button></div>{items.map((row, index) => { const asset = equipmentOptions.find((item) => item.id === row.equipmentId); return <div key={row.id} className="rounded-xl border border-slate-200 p-4"><div className="mb-3 flex justify-between"><div className="font-bold">Item {index + 1}{asset ? ` â€¢ ${asset.fleetNumber} â€¢ ${asset.plate || "Sem placa"}` : ""}</div>{items.length > 1 && <button type="button" onClick={() => setItems((current) => current.filter((item) => item.id !== row.id))} className="row-action text-red-700"><Trash2 size={15}/>Remover</button>}</div><div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5"><FuelField label="Equipamento"><select required className="input mt-1" value={row.equipmentId} onChange={(e) => updateItem(row.id, "equipmentId", e.target.value)}><option value="">Selecione</option>{equipmentOptions.map((item) => <option key={item.id} value={item.id}>{item.fleetNumber} â€¢ {item.plate || "Sem placa"} â€¢ {item.description}</option>)}</select></FuelField>
<FuelField label="Data de entrada"><input type="date" className="input mt-1" value={row.startsAt} onChange={(e) => updateItem(row.id, "startsAt", e.target.value)}/></FuelField>
<FuelField label="Data final"><input type="date" className="input mt-1" value={row.endsAt} onChange={(e) => updateItem(row.id, "endsAt", e.target.value)}/></FuelField>
<FuelField label="Modalidade"><select className="input mt-1" value={row.billingMode} onChange={(e) => updateItem(row.id, "billingMode", e.target.value)}><option>Mensal</option><option>DiÃ¡ria</option><option>HorÃ­metro</option><option>QuilÃ´metro</option></select></FuelField>
<FuelField label="Quantidade"><input type="number" min="1" className="input mt-1" value={row.quantity} onChange={(e) => updateItem(row.id, "quantity", Number(e.target.value))}/></FuelField>
<FuelField label="Valor equipamento"><input type="number" min="0" step="0.01" className="input mt-1" value={row.monthlyEquipment} onChange={(e) => updateItem(row.id, "monthlyEquipment", Number(e.target.value))}/></FuelField>
<FuelField label="Valor operador"><input type="number" min="0" step="0.01" className="input mt-1" value={row.monthlyOperator} onChange={(e) => updateItem(row.id, "monthlyOperator", Number(e.target.value))}/></FuelField>
<FuelField label="MobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1" value={row.mobilization} onChange={(e) => updateItem(row.id, "mobilization", Number(e.target.value))}/></FuelField>
<FuelField label="DesmobilizaÃ§Ã£o"><input type="number" min="0" step="0.01" className="input mt-1" value={row.demobilization} onChange={(e) => updateItem(row.id, "demobilization", Number(e.target.value))}/></FuelField>
<FuelField label="SituaÃ§Ã£o"><select className="input mt-1" value={row.status} onChange={(e) => updateItem(row.id, "status", e.target.value)}><option value="mobilized">Mobilizado</option><option value="demobilized">Desmobilizado</option></select></FuelField>
</div>{asset && <div className="mt-3 grid gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600 md:grid-cols-4"><span>Tipo: <strong>{asset.equipmentType || "â€”"}</strong></span><span>Marca/modelo: <strong>{[asset.brand, asset.model].filter(Boolean).join(" / ") || "â€”"}</strong></span><span>Chassi: <strong>{asset.chassis || "â€”"}</strong></span><span>Renavam: <strong>{asset.renavam || "â€”"}</strong></span></div>}</div>; })}</div>
    <div className="flex flex-wrap items-center justify-between rounded-xl bg-slate-900 p-4 text-white"><div><div className="text-xs text-slate-300">Valor total calculado para o Anexo I</div><div className="text-xl font-black">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div><div className="flex gap-2"><button type="button" onClick={close} className="btn-secondary">Cancelar</button><button disabled={saving || !form.companyId} className="btn-primary"><CheckCircle2 size={17}/>{saving ? "Salvando..." : form.documentKind === "amendment" ? "Salvar aditivo" : "Salvar contrato"}</button></div></div>
    {message && <div className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-900">{message}</div>}
  </form>;
}

function ContractFormLegacy({ close }: { close: () => void }) {
  const [companies, setCompanies] = useState<
    { id: string; tradeName: string }[]
  >([]);
  const [form, setForm] = useState({
    companyId: "",
    number: "",
    object: "",
    startsAt: "",
    endsAt: "",
    total: "",
    contractType: "LocaÃ§Ã£o de equipamento",
    monthlyRent: "",
    monthlyLabor: "",
    monthlyAmount: "",
  });
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    fetch("/api/companies")
      .then((r) => r.json())
      .then((d) => {
        const rows = d.companies || [];
        setCompanies(rows);
        if (rows[0]) setForm((f) => ({ ...f, companyId: rows[0].id }));
      })
      .catch(() => setMessage("NÃ£o foi possÃ­vel carregar as empresas."));
  }, []);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const totalCents =
      Math.round(
        Number(form.total.replace(/\./g, "").replace(",", ".")) * 100,
      ) || 0;
    const parseMoney = (value: string) => Math.round((Number(value.replace(/\./g, "").replace(",", ".")) || 0) * 100);
    const monthlyRentCents = parseMoney(form.monthlyRent), monthlyLaborCents = parseMoney(form.monthlyLabor);
    const monthlyAmountCents = form.contractType.toLowerCase().includes("mÃ£o de obra") ? monthlyRentCents + monthlyLaborCents : parseMoney(form.monthlyAmount);
    const response = await offlineRequest("/api/contracts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...form, totalCents, monthlyRentCents, monthlyLaborCents, monthlyAmountCents }),
    });
    const data = await response.json();
    setSaving(false);
    if (!response.ok)
      return setMessage(data.error || "NÃ£o foi possÃ­vel salvar.");
    if (data.queued) {
      setMessage(data.message);
      setTimeout(close, 1200);
    } else {
      close();
      window.location.reload();
    }
  }
  return (
    <form onSubmit={save} className="space-y-4">
      <label className="block text-sm font-semibold">
        Empresa
        <select
          required
          className="input mt-2"
          value={form.companyId}
          onChange={(e) => setForm({ ...form, companyId: e.target.value })}
        >
          <option value="">Selecione</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.tradeName}
            </option>
          ))}
        </select>
        <span className="mt-1 block text-xs font-normal text-slate-500">Origem: Central administrativa â†’ Empresas</span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          NÃºmero
          <input
            required
            className="input mt-2"
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Valor total
          <input
            required
            className="input mt-2"
            value={form.total}
            onChange={(e) => setForm({ ...form, total: e.target.value })}
            placeholder="0,00"
          />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Objeto do contrato
        <input
          required
          className="input mt-2"
          value={form.object}
          onChange={(e) => setForm({ ...form, object: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">Tipo de contrato<select required className="input mt-2" value={form.contractType} onChange={(e) => setForm({ ...form, contractType: e.target.value, ...(e.target.value.toLowerCase().includes("mÃ£o de obra") ? {} : { monthlyRent: "", monthlyLabor: "" }) })}><option>LocaÃ§Ã£o de equipamento</option><option>LocaÃ§Ã£o + MÃ£o de obra</option><option>PrestaÃ§Ã£o de serviÃ§os</option><option>Comodato</option></select></label>
      {form.contractType.toLowerCase().includes("mÃ£o de obra") && <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="mb-3 font-bold text-blue-900">ComposiÃ§Ã£o do valor mensal</div><div className="grid grid-cols-2 gap-3"><label className="text-sm font-semibold">Valor mensal da locaÃ§Ã£o<input required className="input mt-2 bg-white" value={form.monthlyRent} onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })} placeholder="0,00"/></label><label className="text-sm font-semibold">Valor mensal da mÃ£o de obra<input required className="input mt-2 bg-white" value={form.monthlyLabor} onChange={(e) => setForm({ ...form, monthlyLabor: e.target.value })} placeholder="0,00"/></label></div><div className="mt-3 text-sm font-semibold text-blue-900">Valor mensal calculado: {((Number(form.monthlyRent.replace(/\./g, "").replace(",", ".")) || 0) + (Number(form.monthlyLabor.replace(/\./g, "").replace(",", ".")) || 0)).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div></div>}
      {!form.contractType.toLowerCase().includes("mÃ£o de obra") && <label className="block text-sm font-semibold">Valor mensal<input className="input mt-2" value={form.monthlyAmount} onChange={(e) => setForm({ ...form, monthlyAmount: e.target.value })} placeholder="0,00"/></label>}
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          InÃ­cio
          <input type="date"
            className="input mt-2"
            value={form.startsAt}
            onChange={(e) => setForm({ ...form, startsAt: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          TÃ©rmino
          <input type="date"
            className="input mt-2"
            value={form.endsAt}
            onChange={(e) => setForm({ ...form, endsAt: e.target.value })}
          />
        </label>
      </div>
      {message && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {message}
        </div>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={close} className="btn-secondary">
          Cancelar
        </button>
        <button disabled={saving || !companies.length} className="btn-primary">
          {saving ? "Salvando..." : "Salvar contrato"}
        </button>
      </div>
    </form>
  );
}

function MaintenanceForm({ close }: { close: () => void }) {
  const [form, setForm] = useState({
    fleet: "",
    plate: "",
    order: "",
    type: "Corretiva",
    date: new Date().toISOString().slice(0, 10),
    description: "",
    lessor: "",
    email: "",
    notify: true,
  });
  const [message, setMessage] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Ordem de serviÃ§o aberta e aviso preparado para o locador.");
    if (form.notify && form.email) {
      const subject = `Aviso de manutenÃ§Ã£o - Frota ${form.fleet}${form.plate ? ` - ${form.plate}` : ""}`;
      const body = `Prezado(a) ${form.lessor || "locador"},\n\nInformamos que o equipamento da frota ${form.fleet}${form.plate ? `, placa ${form.plate}` : ""}, entrou em manutenÃ§Ã£o em ${form.date}.\n\nOrdem de serviÃ§o: ${form.order}\nTipo: ${form.type}\nDescriÃ§Ã£o: ${form.description}\n\nAtenciosamente,\nSetor de Transporte`;
      window.location.href = `mailto:${encodeURIComponent(form.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          NÃºmero da frota
          <input
            required
            className="input mt-2"
            value={form.fleet}
            onChange={(e) => setForm({ ...form, fleet: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Placa
          <input
            className="input mt-2 uppercase"
            value={form.plate}
            onChange={(e) =>
              setForm({ ...form, plate: e.target.value.toUpperCase() })
            }
          />
        </label>
        <label className="block text-sm font-semibold">
          NÃºmero da O.S.
          <input
            required
            className="input mt-2"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Entrada
          <input type="date"
            className="input mt-2"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Tipo de manutenÃ§Ã£o
        <select
          className="input mt-2"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option>Corretiva</option>
          <option>Preventiva</option>
          <option>Acidente</option>
          <option>Borracharia</option>
          <option>Lava-jato</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        DescriÃ§Ã£o
        <textarea
          required
          className="input mt-2 min-h-20"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          Locador/fornecedor
          <input
            className="input mt-2"
            value={form.lessor}
            onChange={(e) => setForm({ ...form, lessor: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          E-mail do locador
          <input
            type="email"
            className="input mt-2"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
      </div>
      <label className="flex items-center gap-3 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-900">
        <input
          type="checkbox"
          checked={form.notify}
          onChange={(e) => setForm({ ...form, notify: e.target.checked })}
          className="h-5 w-5 accent-blue-700"
        />
        Preparar e-mail ao locador ao abrir a manutenÃ§Ã£o
      </label>
      {message && (
        <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          {message}
        </div>
      )}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={close} className="btn-secondary">
          Cancelar
        </button>
        <button className="btn-primary">
          <Mail size={17} />
          Abrir O.S. e preparar e-mail
        </button>
      </div>
    </form>
  );
}
function AlertItem({
  icon: Icon,
  color,
  title,
  text,
}: {
  icon: any;
  color: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div className={`iconbox ${color} shrink-0`}>
        <Icon size={18} />
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-0.5 text-xs text-slate-500">{text}</div>
      </div>
    </div>
  );
}
function Legend({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
        <strong className="text-lg">{value}</strong>
      </div>
      <div className="mt-1 text-xs text-slate-500">{label}</div>
    </div>
  );
}
function Quick({
  icon: Icon,
  label,
  onClick,
}: {
  icon: any;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left text-sm font-semibold transition hover:border-blue-300 hover:bg-blue-50/50"
    >
      <div className="iconbox blue">
        <Icon size={18} />
      </div>
      {label}
      <ChevronRight className="ml-auto text-slate-400" size={16} />
    </button>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5">
      <span className="text-xs text-slate-500">{label}</span>
      <strong className="text-sm">{value}</strong>
    </div>
  );
}
function Mini({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3">
      <div className="font-bold">{value}</div>
      <div className="mt-1 text-[11px] text-slate-500">{label}</div>
    </div>
  );
}
function Source({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="iconbox blue">
        <Icon size={18} />
      </div>
      <div className="flex-1">
        <div className="text-sm font-semibold">{label}</div>
        <div className="text-xs text-slate-500">{value}</div>
      </div>
      <CheckCircle2 className="text-emerald-500" size={19} />
    </div>
  );
}
function Progress({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
      <span className="text-sm">{label}</span>
      <Badge tone={value === "Pendente" ? "amber" : "green"}>{value}</Badge>
    </div>
  );
}

function ConvoyStockManager({ companyId, suppliers }: { companyId: string; suppliers: { id: string; name: string }[] }) {
  const [convoys, setConvoys] = useState<any[]>([]), [history, setHistory] = useState<any[]>([]), [equipments, setEquipments] = useState<any[]>([]), [locations, setLocations] = useState<any[]>([]);
  const [mode, setMode] = useState<null | "config" | "receipt" | "dist">(null), [notice, setNotice] = useState(""), [busy, setBusy] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const [cfg, setCfg] = useState({ equipmentId: "", maintenanceLocationId: "", capacity: "6000", openingBalance: "0" });
  const [rec, setRec] = useState({ convoyId: "", movementDate: today, quantity: "", couponNumber: "", invoiceNumber: "", totalAmount: "", supplierId: "", observation: "" });
  const [dist, setDist] = useState({ convoyId: "", destinationEquipmentId: "", movementDate: today, quantity: "", meterValue: "", observation: "" });
  async function loadAll() {
    if (!companyId) return;
    const [stR, eqR, lcR] = await Promise.all([fetch(`/api/fuel/stock?companyId=${encodeURIComponent(companyId)}`), fetch(`/api/equipment?companyId=${encodeURIComponent(companyId)}&dailyList=1`), fetch(`/api/master-data?companyId=${encodeURIComponent(companyId)}&type=local_manutencao`)]);
    const [stD, eqD, lcD] = await Promise.all([stR.json(), eqR.json(), lcR.json()]);
    if (stR.ok) { const list = stD.convoys || []; setConvoys(list); setHistory(stD.history || []); if (list[0]?.id) { setRec((c) => c.convoyId ? c : { ...c, convoyId: list[0].id }); setDist((c) => c.convoyId ? c : { ...c, convoyId: list[0].id }); } }
    if (eqR.ok) setEquipments(eqD.equipment || []);
    if (lcR.ok) setLocations((lcD.records || []).filter((r: any) => r.active !== false));
  }
  useEffect(() => { loadAll(); }, [companyId]);
  async function submit(e: React.FormEvent, action: string, body: any, reset?: () => void) {
    e.preventDefault(); setBusy(true); setNotice("");
    const res = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, action, ...body }) });
    const d = await res.json(); setBusy(false);
    if (!res.ok) return setNotice(d.error || "NÃ£o foi possÃ­vel salvar.");
    if (reset) reset(); setMode(null); loadAll();
  }
  async function attachNf(mov: any) {
    const nf = window.prompt("Informe o nÃºmero da Nota Fiscal:"); if (!nf?.trim()) return;
    const val = window.prompt("Valor total da Nota Fiscal (R$) â€” deixe em branco para manter:", mov.totalCents ? String((mov.totalCents / 100).toFixed(2)) : "");
    const res = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyId, action: "attach-invoice", movementId: mov.id, invoiceNumber: nf.trim(), totalAmount: val ? Number(val.replace(",", ".")) : 0 }) });
    const d = await res.json(); if (!res.ok) return setNotice(d.error || "Erro ao vincular NF.");
    setNotice(`Nota Fiscal ${nf.trim()} vinculada!`); loadAll();
  }
  const convoyEqs = equipments.filter((eq) => /COMBOIO|COMB/i.test(`${eq.fleetNumber || ""} ${eq.equipmentType || ""} ${eq.description || ""}`));
  return <section className="panel p-4 space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="font-bold">Controle de Saldo e DistribuiÃ§Ã£o dos Comboios</h3><p className="text-sm text-slate-500">Entradas por Cupom Fiscal (com NF posterior) e abate automÃ¡tico na distribuiÃ§Ã£o para a frota.</p></div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-secondary" onClick={() => setMode(mode === "config" ? null : "config")}><Plus size={16}/>Configurar comboio</button>
        <button type="button" className="btn-secondary" onClick={() => setMode(mode === "receipt" ? null : "receipt")}><Plus size={16}/>Entrada no comboio (Cupom/NF)</button>
        <button type="button" className="btn-primary" onClick={() => setMode(mode === "dist" ? null : "dist")}><Fuel size={16}/>Distribuir para equipamento</button>
      </div>
    </div>
    {notice && <p className="rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-900">{notice}</p>}
    <div className="grid gap-3 md:grid-cols-3">{convoys.map((c) => <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="flex items-center justify-between"><span className="font-bold text-slate-900">Comboio {c.fleetNumber || c.convoyNumber}{c.productType ? ` Â· ${c.productType}` : ""}</span><Badge tone={(c.balanceMilli || 0) > 0 ? "green" : (c.balanceMilli || 0) < 0 ? "red" : "amber"}>{((c.balanceMilli || 0) / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1 })} L</Badge></div><div className="mt-1 text-xs text-slate-500">{c.maintenanceLocation || "Sem local"} Â· Cap.: {((c.capacityMilli || 0) / 1000).toLocaleString("pt-BR")} L</div></div>)}{!convoys.length && <div className="md:col-span-3 rounded-lg border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500">Clique em <strong>Configurar comboio</strong> para habilitar o COMB-160 e demais comboios.</div>}</div>
    {mode === "config" && <form onSubmit={(e) => submit(e, "configure-convoy", { equipmentId: cfg.equipmentId, maintenanceLocationId: cfg.maintenanceLocationId, capacity: Number(cfg.capacity), openingBalance: Number(cfg.openingBalance || 0), productType: cfg.productType || "" }, () => setNotice("Comboio configurado!"))} className="grid gap-3 rounded-lg bg-slate-50 p-3 md:grid-cols-6">
      <label className="text-sm font-semibold">Comboio<select required className="input mt-1" value={cfg.equipmentId} onChange={(e) => setCfg({ ...cfg, equipmentId: e.target.value })}><option value="">Selecione</option>{(convoyEqs.length ? convoyEqs : equipments).map((eq) => <option key={eq.id} value={eq.id}>{eq.fleetNumber}</option>)}</select></label>
      <label className="text-sm font-semibold">Local<select required className="input mt-1" value={cfg.maintenanceLocationId} onChange={(e) => setCfg({ ...cfg, maintenanceLocationId: e.target.value })}><option value="">Selecione</option>{locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Capacidade (L)<input required type="number" min="1" className="input mt-1" value={cfg.capacity} onChange={(e) => setCfg({ ...cfg, capacity: e.target.value })}/></label>
      <label className="text-sm font-semibold">Tipo de Produto<select className="input mt-1" value={cfg.productType || ""} onChange={(e) => setCfg({ ...cfg, productType: e.target.value })}><option value="">Selecione</option><option value="Diesel S10">Diesel S10</option><option value="Diesel S500">Diesel S500</option><option value="Arla 32">Arla 32</option><option value="Gasolina">Gasolina</option><option value="Ã“leo Lubrificante">Ã“leo Lubrificante</option><option value="Graxa">Graxa</option></select></label><label className="text-sm font-semibold">Saldo inicial (L)<input type="number" step="0.01" className="input mt-1" value={cfg.openingBalance} onChange={(e) => setCfg({ ...cfg, openingBalance: e.target.value })}/></label>
      <div className="flex items-end"><button disabled={busy} className="btn-primary w-full">{busy ? "Salvando..." : "Salvar"}</button></div>
    </form>}
    {mode === "receipt" && <form onSubmit={(e) => submit(e, "receipt", { ...rec, quantity: Number(rec.quantity), totalAmount: Number(rec.totalAmount || 0) }, () => { setNotice(`Entrada de ${rec.quantity} L registrada!`); setRec((c) => ({ ...c, quantity: "", couponNumber: "", invoiceNumber: "", totalAmount: "" })); })} className="grid gap-3 rounded-lg bg-slate-50 p-3 md:grid-cols-4">
      <label className="text-sm font-semibold">Comboio<select required className="input mt-1" value={rec.convoyId} onChange={(e) => { const found = convoys.find((x) => x.id === e.target.value); setRec({ ...rec, convoyId: e.target.value, productType: found?.productType || rec.productType || "" }); }}><option value="">Selecione</option>{convoys.map((c) => <option key={c.id} value={c.id}>Comboio {c.fleetNumber || c.convoyNumber}{c.productType ? ` (${c.productType})` : ""}</option>)}</select></label><label className="text-sm font-semibold">Tipo de Produto<select className="input mt-1" value={rec.productType || ""} onChange={(e) => setRec({ ...rec, productType: e.target.value })}><option value="">Selecione</option><option value="Diesel S10">Diesel S10</option><option value="Diesel S500">Diesel S500</option><option value="Arla 32">Arla 32</option><option value="Gasolina">Gasolina</option><option value="Ã“leo Lubrificante">Ã“leo Lubrificante</option><option value="Graxa">Graxa</option></select></label>
      <label className="text-sm font-semibold">Data<input required type="date" className="input mt-1" value={rec.movementDate} onChange={(e) => setRec({ ...rec, movementDate: e.target.value })}/></label>
      <label className="text-sm font-semibold">Litros<input required type="number" min="0.01" step="0.01" placeholder="2000" className="input mt-1" value={rec.quantity} onChange={(e) => setRec({ ...rec, quantity: e.target.value })}/></label>
      <label className="text-sm font-semibold">Cupom Fiscal<input placeholder="339320" className="input mt-1" value={rec.couponNumber} onChange={(e) => setRec({ ...rec, couponNumber: e.target.value })}/></label>
      <label className="text-sm font-semibold">Fornecedor<select className="input mt-1" value={rec.supplierId} onChange={(e) => setRec({ ...rec, supplierId: e.target.value })}><option value="">Opcional</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Nota Fiscal<input placeholder="Vazio se vier depois" className="input mt-1" value={rec.invoiceNumber} onChange={(e) => setRec({ ...rec, invoiceNumber: e.target.value })}/></label>
      <label className="text-sm font-semibold">Valor R$<input type="number" min="0" step="0.01" placeholder="5000.00" className="input mt-1" value={rec.totalAmount} onChange={(e) => setRec({ ...rec, totalAmount: e.target.value })}/></label>
      <div className="flex items-end"><button disabled={busy} className="btn-primary w-full">{busy ? "Salvando..." : "Registrar entrada"}</button></div>
    </form>}
    {mode === "dist" && <form onSubmit={(e) => submit(e, "distribution", { ...dist, quantity: Number(String(dist.quantity).replace(",", ".")) }, () => { setNotice(`DistribuiÃ§Ã£o de ${dist.quantity} L registrada!`); setDist((c) => ({ ...c, destinationEquipmentId: "", externalIdentifier: "", externalDescription: "", externalCompanyName: "", quantity: "", meterValue: "" })); })} className="grid gap-3 rounded-lg bg-slate-50 p-3 md:grid-cols-6">
        <label className="text-sm font-semibold">Comboio<select required className="input mt-1" value={dist.convoyId} onChange={(e) => setDist({ ...dist, convoyId: e.target.value })}><option value="">Selecione</option>{convoys.map((c) => <option key={c.id} value={c.id}>Comboio {c.fleetNumber || c.convoyNumber}{c.productType ? ` Â· ${c.productType}` : ""} ({((c.balanceMilli || 0) / 1000).toLocaleString("pt-BR")} L)</option>)}</select></label>
        <label className="text-sm font-semibold">Tipo Destino<select className="input mt-1" value={dist.assetKind || "fleet"} onChange={(e) => setDist({ ...dist, assetKind: e.target.value })}><option value="fleet">Frota PrÃ³pria</option><option value="external">Terceiro / Equip. Menor</option></select></label>
        {(dist.assetKind || "fleet") === "fleet" ? (
          <label className="text-sm font-semibold">Equipamento<select required className="input mt-1" value={dist.destinationEquipmentId} onChange={(e) => setDist({ ...dist, destinationEquipmentId: e.target.value })}><option value="">Selecione</option>{equipments.map((eq) => <option key={eq.id} value={eq.id}>{eq.fleetNumber}</option>)}</select></label>
        ) : (<>
          <label className="text-sm font-semibold">Categoria<select required className="input mt-1" value={dist.externalAssetType || "Terceiro"} onChange={(e) => setDist({ ...dist, externalAssetType: e.target.value })}><option value="Terceiro">Terceiro</option><option value="Motosserra">Motosserra</option><option value="Gerador">Gerador</option><option value="RoÃ§adeira">RoÃ§adeira</option><option value="Compactador / Bomba">Compactador / Bomba</option><option value="Outro Equipamento Menor">Outro Equipamento Menor</option></select></label>
          <label className="text-sm font-semibold">ID / Placa / DescriÃ§Ã£o<input required type="text" placeholder="Ex: Motosserra 01 ou Placa" className="input mt-1" value={dist.externalIdentifier || ""} onChange={(e) => setDist({ ...dist, externalIdentifier: e.target.value, externalDescription: e.target.value })}/></label>
          <label className="text-sm font-semibold">Empresa Terceira<input type="text" placeholder="Opcional" className="input mt-1" value={dist.externalCompanyName || ""} onChange={(e) => setDist({ ...dist, externalCompanyName: e.target.value })}/></label>
        </>)}
        <label className="text-sm font-semibold">Data<input required type="date" className="input mt-1" value={dist.movementDate} onChange={(e) => setDist({ ...dist, movementDate: e.target.value })}/></label>
        <label className="text-sm font-semibold">Litros<input required type="text" inputMode="decimal" placeholder="0,00" className="input mt-1" value={dist.quantity} onChange={(e) => setDist({ ...dist, quantity: e.target.value })}/></label>
        <label className="text-sm font-semibold">HO / KM<input type="text" inputMode="decimal" placeholder="Ex: 1250,5" className="input mt-1" value={dist.meterValue} onChange={(e) => setDist({ ...dist, meterValue: e.target.value })}/></label>
        <div className="flex items-end"><button disabled={busy} className="btn-primary w-full">{busy ? "Salvando..." : "Distribuir"}</button></div>
      </form>}
    <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th>Data</th><th>Comboio</th><th>Tipo</th><th>Litros</th><th>Destino / Documento</th><th>AÃ§Ãµes</th></tr></thead><tbody>{history.slice(0, 25).map((h) => <tr key={h.id}><td>{h.movementDate}</td><td className="font-semibold">Comboio {h.convoyNumber}</td><td><Badge tone={h.movementType === "receipt" ? "green" : "amber"}>{h.movementType === "receipt" ? "Entrada (+)" : "DistribuiÃ§Ã£o (-)"}</Badge></td><td className="font-semibold">{(Math.abs(h.deltaMilli || h.quantityMilli || 0) / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1 })} L</td><td>{h.destinationEquipment ? `Equip.: ${h.destinationEquipment}` : (h.observation || "-")}</td><td>{h.movementType === "receipt" && String(h.observation || "").includes("NF PENDENTE") && <button type="button" className="row-action" onClick={() => attachNf(h)}>Informar NF</button>}</td></tr>)}{!history.length && <tr><td colSpan={6} className="py-4 text-center text-slate-500">Nenhuma movimentaÃ§Ã£o registrada.</td></tr>}</tbody></table></div>
  </section>;
}

function FuelCreditNotesManager({ companyId, suppliers, activeTab, onTabChange }: { companyId: string; suppliers: { id: string; name: string }[]; activeTab?: "notas" | "credito" | "comboio"; onTabChange?: (t: "notas" | "credito" | "comboio") => void }) {
  const [localTab, setLocalTab] = useState<"notas" | "credito" | "comboio">("notas");
  const nfSubTab = activeTab ?? localTab;
  const setNfSubTab = (t: "notas" | "credito" | "comboio") => { setLocalTab(t); if (onTabChange) onTabChange(t); };
  const [rows, setRows] = useState<any[]>([]);
  const [invoicesList, setInvoicesList] = useState<any[]>([]);
  const [invoiceDetailsMap, setInvoiceDetailsMap] = useState<Record<string, any>>({});
  const [open, setOpen] = useState(false);
  const [editingCreditId, setEditingCreditId] = useState("");
  const [fiscalInvoiceId, setFiscalInvoiceId] = useState("");
  const [supplierId, setSupplierId] = useState("");
  const [number, setNumber] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState("");
  const [productInfo, setProductInfo] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function load() {
    if (!companyId) return;
    const [credRes, invRes] = await Promise.all([fetch(`/api/fuel/stock?companyId=${encodeURIComponent(companyId)}&mode=credits`), fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}`)]);
    const [credData, invData] = await Promise.all([credRes.json(), invRes.json()]);
    const credits = credRes.ok ? (credData.credits || []) : [];
    setInvoicesList(invRes.ok ? (invData.invoices || []) : []);
    const detailsMap: Record<string, any> = {};
    await Promise.all(credits.filter((c: any) => c.fiscalInvoiceId).map(async (c: any) => { try { const r = await fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(c.fiscalInvoiceId)}`); if (r.ok) detailsMap[c.fiscalInvoiceId] = await r.json(); } catch {} }));
    setInvoiceDetailsMap(detailsMap);
    if (credRes.ok) setRows(credits); else setNotice(credData.error || "NÃ£o foi possÃ­vel consultar os crÃ©ditos.");
  }
  useEffect(() => { load(); }, [companyId]);
  async function handleSelectInvoice(invId: string) {
    setFiscalInvoiceId(invId); if (!invId) { setProductInfo(""); return; }
    const inv = invoicesList.find((i: any) => i.id === invId);
    if (inv) {
      if (inv.supplierId) setSupplierId(inv.supplierId);
      else { const sup = suppliers.find((s) => String(s.name || "").trim().toUpperCase() === String(inv.supplierName || "").trim().toUpperCase()); if (sup) setSupplierId(sup.id); }
      if (inv.invoiceNumber) setNumber(String(inv.invoiceNumber));
      if (inv.issueDate) setDate(String(inv.issueDate).slice(0, 10));
      if (inv.totalCents) setAmount((Number(inv.totalCents) / 100).toFixed(2));
    }
    try { const res = await fetch(`/api/invoices?companyId=${encodeURIComponent(companyId)}&invoiceId=${encodeURIComponent(invId)}`); if (res.ok) { const detail = await res.json(); setInvoiceDetailsMap((prev) => ({ ...prev, [invId]: detail })); setProductInfo((detail.items || []).map((it: any) => `${it.description} (${it.quantity})`).join(" / ") || detail.invoice?.observation || ""); } } catch {}
  }
  async function generateCreditInvoiceForm(credit: any, automatic = false, explicitProducts = "") {
    setBusy(true); setNotice(automatic ? "Nota de crÃ©dito salva. Gerando a FATURA..." : "Gerando a FATURA bilÃ­ngue...");
    try {
      const templateResponse = await fetch("/templates/modelo-fatura-nota-fiscal.xlsx");
      if (!templateResponse.ok) throw new Error("O modelo padrÃ£o da ficha nÃ£o foi encontrado.");
      const workbook = new ExcelJS.Workbook(); await workbook.xlsx.load(await templateResponse.arrayBuffer());
      const sheet = workbook.worksheets[0], totalCents = Number(credit.originalCents || 0), now = new Date();
      const tY = now.getFullYear(), tM = String(now.getMonth() + 1).padStart(2, "0"), tD = String(now.getDate()).padStart(2, "0");
      sheet.getCell("N3").value = `${tY}å¹´ ${tM}æœˆ ${tD}æ—¥\n${tD} de ${tM} de ${tY}`; sheet.getCell("N3").alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      const supName = credit.supplierName || suppliers.find((s) => s.id === credit.supplierId)?.name || "";
      const supObj = (Array.isArray(suppliers) ? suppliers : []).find((s: any) => s.id === credit.supplierId || String(s.name || "").trim().toUpperCase() === String(supName).trim().toUpperCase());
      let parsedCnpj = ""; try { if (supObj?.description && String(supObj.description).startsWith("{")) { const dObj = JSON.parse(supObj.description); parsedCnpj = dObj.cnpj || dObj.taxId || dObj.document || ""; } } catch {}
      const cnpjVal = supObj?.taxId || supObj?.cnpj || parsedCnpj || "";
      const linkedItems = Array.isArray((credit.fiscalInvoiceId ? invoiceDetailsMap[credit.fiscalInvoiceId] : null)?.items) ? invoiceDetailsMap[credit.fiscalInvoiceId].items : [];
      const itemsText = explicitProducts || linkedItems.map((it: any) => `${it.description} (${it.quantity})`).join(" / ") || "CrÃ©dito Antecipado de CombustÃ­vel";
      sheet.getCell("D4").value = [String(supName).trim(), cnpjVal ? `CNPJ: ${cnpjVal}` : "", itemsText].filter(Boolean).join(" â€” "); sheet.getCell("D4").alignment = { horizontal: "left", vertical: "middle", wrapText: true };
      const issueFormatted = credit.issueDate ? String(credit.issueDate).split("-").reverse().join("/") : "";
      sheet.getCell("B7").value = `NC ${credit.creditNumber || ""}${issueFormatted ? ` â€¢ EmissÃ£o: ${issueFormatted}` : ""} â€¢ ${itemsText}`; sheet.getCell("B7").alignment = { horizontal: "left", vertical: "middle", wrapText: true };
      sheet.getCell("E7").value = 1; sheet.getCell("F7").value = totalCents / 100; sheet.getCell("N7").value = totalCents / 100; sheet.getCell("F13").value = totalCents / 100; sheet.getCell("N13").value = totalCents / 100;
      ["F7", "N7", "F13", "N13"].forEach((addr) => { sheet.getCell(addr).numFmt = "#,##0.00"; });
      sheet.getCell("D14").value = chineseUppercaseMoney(totalCents); sheet.getCell("D14").alignment = { horizontal: "left", vertical: "middle", wrapText: true };
      const output = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(output)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob), link = document.createElement("a"); link.href = url; link.download = `FATURA_NC_${credit.creditNumber || "CREDITO"}.xlsx`; link.click(); URL.revokeObjectURL(url);
      setNotice(`FATURA da Nota de CrÃ©dito ${credit.creditNumber} gerada automaticamente!`);
    } catch (error) { setNotice(error instanceof Error ? error.message : "Erro ao gerar FATURA."); } finally { setBusy(false); }
  }
  function startEdit(r: any) { setEditingCreditId(r.id); setFiscalInvoiceId(r.fiscalInvoiceId || ""); setSupplierId(r.supplierId || ""); setNumber(r.creditNumber || ""); setDate(r.issueDate || new Date().toISOString().slice(0, 10)); setAmount((Number(r.originalCents || 0) / 100).toFixed(2)); const linked = r.fiscalInvoiceId ? invoiceDetailsMap[r.fiscalInvoiceId] : null; setProductInfo(linked?.items?.map((it: any) => `${it.description} (${it.quantity})`).join(" / ") || ""); setOpen(true); }
  function resetForm() { setEditingCreditId(""); setFiscalInvoiceId(""); setSupplierId(""); setNumber(""); setDate(new Date().toISOString().slice(0, 10)); setAmount(""); setProductInfo(""); setOpen(false); }
  async function save(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setNotice("");
    const payload = editingCreditId ? { companyId, action: "update-credit", creditId: editingCreditId, supplierId, fiscalInvoiceId: fiscalInvoiceId || null, creditNumber: number, issueDate: date, originalAmount: Number(amount) } : { companyId, action: "register-credit", supplierId, fiscalInvoiceId: fiscalInvoiceId || null, creditNumber: number, issueDate: date, originalAmount: Number(amount) };
    const response = await fetch("/api/fuel/stock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setNotice(data.error || "NÃ£o foi possÃ­vel salvar.");
    const saved = data.credit || { id: editingCreditId, supplierId, supplierName: suppliers.find((s) => s.id === supplierId)?.name || "", fiscalInvoiceId: fiscalInvoiceId || null, creditNumber: number, issueDate: date, originalCents: Math.round(Number(amount) * 100) };
    const prods = productInfo; resetForm(); await load(); await generateCreditInvoiceForm(saved, true, prods);
  }
  return <div className="space-y-4"><div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"><button type="button" onClick={() => setNfSubTab("notas")} className={nfSubTab === "notas" ? "btn-primary" : "btn-secondary"}>Notas Fiscais de Entrada</button><button type="button" onClick={() => setNfSubTab("credito")} className={nfSubTab === "credito" ? "btn-primary" : "btn-secondary"}>Notas de CrÃ©dito (Posto Antecipado)</button><button type="button" onClick={() => setNfSubTab("comboio")} className={nfSubTab === "comboio" ? "btn-primary" : "btn-secondary"}>Controle de Comboios</button></div>{nfSubTab === "comboio" && <ConvoyStockManager companyId={companyId} suppliers={suppliers} />}{nfSubTab === "credito" && <section className="panel p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-bold">Notas de crÃ©dito de combustÃ­vel (Posto Antecipado)</h3><p className="text-sm text-slate-500">Importe de uma NF jÃ¡ lanÃ§ada para puxar os produtos sem redigitar. Toda nota salva gera a FATURA automaticamente.</p></div><button type="button" className="btn-secondary" onClick={() => { if (open) resetForm(); else setOpen(true); }}><Plus size={16}/>{open ? "Fechar" : "Cadastrar nota de crÃ©dito"}</button></div>
    {notice && <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-900">{notice}</p>}
    {open && <form onSubmit={save} className="mt-3 space-y-3 rounded-lg bg-slate-50 p-4 border border-slate-200"><div className="grid gap-3 md:grid-cols-2"><label className="text-sm font-semibold">Importar da Nota Fiscal jÃ¡ registrada (opcional)<select className="input mt-1 bg-white" value={fiscalInvoiceId} onChange={(e) => handleSelectInvoice(e.target.value)}><option value="">â€” Selecione uma NF lanÃ§ada â€”</option>{invoicesList.map((inv: any) => <option key={inv.id} value={inv.id}>NF {inv.invoiceNumber} â€¢ {inv.supplierName} â€¢ {(Number(inv.totalCents || 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</option>)}</select></label><label className="text-sm font-semibold">Produtos / CombustÃ­vel vinculados<input readOnly className="input mt-1 bg-slate-100 text-slate-700" value={productInfo || "Preenchido ao selecionar a NF"} /></label></div><div className="grid gap-3 md:grid-cols-5"><label className="text-sm font-semibold">Fornecedor<select required className="input mt-1" value={supplierId} onChange={(e) => setSupplierId(e.target.value)}><option value="">Selecione</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label className="text-sm font-semibold">NÃºmero da nota<input required className="input mt-1" value={number} onChange={(e) => setNumber(e.target.value)}/></label><label className="text-sm font-semibold">Data<input required type="date" className="input mt-1" value={date} onChange={(e) => setDate(e.target.value)}/></label><label className="text-sm font-semibold">Valor original (R$)<input required min="0.01" step="0.01" type="number" className="input mt-1" value={amount} onChange={(e) => setAmount(e.target.value)}/></label><div className="flex items-end"><button type="submit" disabled={busy} className="btn-primary w-full">{busy ? "Salvando..." : "Salvar e gerar FATURA"}</button></div></div></form>}
    <div className="mt-3 overflow-x-auto"><table className="w-full text-sm"><thead><tr><th>Fornecedor</th><th>Nota</th><th>Produto(s)</th><th>Original</th><th>Utilizado</th><th>Saldo</th><th>Status</th><th>AÃ§Ãµes</th></tr></thead><tbody>{rows.map((r) => { const linked = r.fiscalInvoiceId ? invoiceDetailsMap[r.fiscalInvoiceId] : null; const prods = linked?.items?.map((it: any) => `${it.description} (${it.quantity})`).join(", ") || "CombustÃ­vel (CrÃ©dito)"; return <tr key={r.id}><td>{r.supplierName}</td><td className="font-bold">{r.creditNumber}</td><td className="text-xs text-slate-600">{prods}</td><td>{(r.originalCents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td>{((r.originalCents - r.remainingCents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td className="font-semibold">{(r.remainingCents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td><td>{r.remainingCents > 0 ? "DisponÃ­vel" : "Utilizado"}</td><td><div className="flex flex-wrap gap-2"><button type="button" onClick={() => generateCreditInvoiceForm(r)} disabled={busy} className="row-action"><FileSpreadsheet size={14}/>Imprimir FATURA</button><button type="button" onClick={() => startEdit(r)} disabled={busy} className="row-action"><Pencil size={14}/>Editar</button></div></td></tr>; })}{!rows.length && <tr><td colSpan={8} className="py-4 text-center text-slate-500">Nenhuma nota de crÃ©dito cadastrada.</td></tr>}</tbody></table></div>
  </section>}</div>;
}




