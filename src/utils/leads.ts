/**
 * Utilitário central de captação de leads para a planilha externa.
 * - Captura e preserva UTMs (utm_source, utm_medium, utm_campaign) na sessão.
 * - Gera event_id (UUID) e codigo_atendimento (CR-XXXXXX).
 * - Deduplica cliques repetidos no mesmo botão em menos de 3 segundos.
 * - Envia em segundo plano via fetch POST (no-cors, keepalive) apenas quando LEADS_ENDPOINT_URL estiver preenchido.
 */

import { LEADS_ENDPOINT_URL, LEADS_TOKEN } from "../config/leads";

export type LeadOrigem = "orcamento_rapido" | "calculadora";

export interface RegistrarLeadDados {
  origem: LeadOrigem;
  nome?: string;
  whatsapp?: string;
  cidade?: string;
  bairro_detalhes?: string;
  tipo_servico?: string;
  resumo?: string;
  consentimento_lgpd: boolean;
  /** Campo honeypot oculto; se preenchido, o registro é ignorado. */
  empresa_site?: string;
  /** Opcional: permite reutilizar event_id / codigo_atendimento já gerados no clique. */
  event_id?: string;
  codigo_atendimento?: string;
}

export interface LeadPayload {
  event_id: string;
  codigo_atendimento: string;
  recebido_em: string;
  origem: LeadOrigem;
  nome: string;
  whatsapp: string;
  cidade: string;
  bairro_detalhes: string;
  tipo_servico: string;
  resumo: string;
  pagina_origem: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  consentimento_lgpd: boolean;
  token: string;
}

const UTM_STORAGE_KEYS = {
  utm_source: "cr_utm_source",
  utm_medium: "cr_utm_medium",
  utm_campaign: "cr_utm_campaign",
} as const;

const DEDUP_WINDOW_MS = 3000;
const lastActionByKey = new Map<
  string,
  { timestamp: number; eventId: string; codigoAtendimento: string }
>();

/**
 * Lê utm_source, utm_medium e utm_campaign da URL e guarda na sessão (sessionStorage).
 */
export function capturarUtmsDaSessao(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    (Object.keys(UTM_STORAGE_KEYS) as Array<keyof typeof UTM_STORAGE_KEYS>).forEach((param) => {
      const value = params.get(param);
      if (value && value.trim()) {
        window.sessionStorage.setItem(UTM_STORAGE_KEYS[param], value.trim());
      }
    });
  } catch {
    // Ignora caso sessionStorage esteja indisponível
  }
}

function obterUtmsDaSessao(): {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
} {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
  try {
    return {
      utm_source: window.sessionStorage.getItem(UTM_STORAGE_KEYS.utm_source) || "",
      utm_medium: window.sessionStorage.getItem(UTM_STORAGE_KEYS.utm_medium) || "",
      utm_campaign: window.sessionStorage.getItem(UTM_STORAGE_KEYS.utm_campaign) || "",
    };
  } catch {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
}

/**
 * Gera um UUID v4 único para identificar o evento.
 */
export function gerarEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Deriva o código de atendimento CR-XXXXXX (6 caracteres alfanuméricos maiúsculos) a partir do event_id.
 */
export function derivarCodigoAtendimento(eventId: string): string {
  const clean = eventId.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return `CR-${clean.slice(0, 6).padEnd(6, "0")}`;
}

/**
 * Controla deduplicação de cliques repetidos em menos de 3 segundos para o mesmo botão/origem.
 * Retorna o eventId e codigoAtendimento ativos, e indica se este clique é duplicado.
 */
export function obterOuCriarIdentificadorClique(dedupKey: string): {
  eventId: string;
  codigoAtendimento: string;
  isDuplicate: boolean;
} {
  const now = Date.now();
  const prev = lastActionByKey.get(dedupKey);
  if (prev && now - prev.timestamp < DEDUP_WINDOW_MS) {
    return {
      eventId: prev.eventId,
      codigoAtendimento: prev.codigoAtendimento,
      isDuplicate: true,
    };
  }
  const eventId = gerarEventId();
  const codigoAtendimento = derivarCodigoAtendimento(eventId);
  lastActionByKey.set(dedupKey, { timestamp: now, eventId, codigoAtendimento });
  return { eventId, codigoAtendimento, isDuplicate: false };
}

/**
 * Normaliza o nome da cidade para os valores canônicos da planilha, sem alterar rótulos na tela.
 */
export function normalizarCidadePlanilha(cidade: string): string {
  const trimmed = (cidade || "").trim();
  const map: Record<string, string> = {
    "São Pedro da Aldeia (Base Principal)": "São Pedro da Aldeia",
    "Outra localidade vizinha": "Outra cidade",
    "Outra localidade": "Outra cidade",
  };
  return map[trimmed] || trimmed;
}

/**
 * Normaliza o tipo de projeto da calculadora para os valores canônicos da planilha, sem alterar rótulos na tela.
 */
export function normalizarTipoServicoCalculadora(projeto: string): string {
  const trimmed = (projeto || "").trim();
  const map: Record<string, string> = {
    "Reforma Geral e Ampliação Residencial": "Reforma Residencial Completa",
    "Reforma de Telhado, Madeiramento e Calhas": "Telhados, Coberturas e Calhas",
    "Pisos, Porcelanatos e Revestimentos": "Assentamento de Pisos e Porcelanatos",
    "Elétrica e Hidráulica Geral": "Instalações Elétricas e Hidráulicas",
    "Muros de Fechamento e Alvenaria Estrutural": "Muros de Fechamento e Alvenaria",
    // Na calculadora o rótulo atual usa vírgula; alinha ao valor canônico da planilha
    "Área Gourmet, Churrasqueira e Piscina": "Área Gourmet com Churrasqueira e Piscina",
  };
  return map[trimmed] || trimmed;
}

/**
 * Registra o lead na planilha configurada em segundo plano.
 * - Se o honeypot `empresa_site` vier preenchido, ignora o registro silenciosamente.
 * - Se `LEADS_ENDPOINT_URL` estiver vazio, retorna imediatamente sem tentar fetch e sem erros no console.
 * - Cliques repetidos na mesma origem em menos de 3 segundos não geram segundo envio.
 * - Nunca lança erro nem bloqueia a abertura do WhatsApp.
 */
export function registrarLead(dados: RegistrarLeadDados): void {
  if (dados.empresa_site && dados.empresa_site.trim().length > 0) {
    return;
  }

  const endpoint = (LEADS_ENDPOINT_URL || "").trim();
  if (!endpoint) {
    return;
  }

  const eventId = dados.event_id || gerarEventId();
  const codigoAtendimento = dados.codigo_atendimento || derivarCodigoAtendimento(eventId);
  const utms = obterUtmsDaSessao();

  const payload: LeadPayload = {
    event_id: eventId,
    codigo_atendimento: codigoAtendimento,
    recebido_em: new Date().toISOString(),
    origem: dados.origem,
    nome: (dados.nome || "").trim(),
    whatsapp: (dados.whatsapp || "").trim(),
    cidade: (dados.cidade || "").trim(),
    bairro_detalhes: (dados.bairro_detalhes || "").trim(),
    tipo_servico: (dados.tipo_servico || "").trim(),
    resumo: (dados.resumo || "").trim(),
    pagina_origem: typeof window !== "undefined" ? window.location.href : "",
    referrer: typeof document !== "undefined" ? document.referrer || "" : "",
    utm_source: utms.utm_source,
    utm_medium: utms.utm_medium,
    utm_campaign: utms.utm_campaign,
    consentimento_lgpd: Boolean(dados.consentimento_lgpd),
    token: LEADS_TOKEN,
  };

  try {
    void fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      mode: "no-cors",
      keepalive: true,
      body: JSON.stringify(payload),
    }).catch(() => {
      // Falha silenciosa em segundo plano: nunca impede ou atrasa a abertura do WhatsApp
    });
  } catch {
    // Falha silenciosa em segundo plano
  }
}
