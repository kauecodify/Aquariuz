/**
 * AI-CROSS — captura imediata e cruzamento água × energia.
 * Motor determinístico + camada de IA plugável. Zero dependências externas (Node ESM).
 *
 * Uso rápido:  node ai-cross/water-energy-cross.js --demo
 */
import { createHash } from "node:crypto";

/* ------------------------------------------------------------------ */
/* Geodesia                                                            */
/* ------------------------------------------------------------------ */
const EARTH_R_M = 6371008.8;

export function haversineM(aLat, aLon, bLat, bLon) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_R_M * Math.asin(Math.sqrt(s));
}

/* ------------------------------------------------------------------ */
/* Regras de afastamento (NBR 15975 + normas das concessionárias)      */
/* ------------------------------------------------------------------ */
export const CLEARANCES = {
  gas: { horizontalM: 0.3, verticalM: 0.2, severity: "blocker", norma: "NBR 15975 / NBR 12712" },
  agua: { horizontalM: 0.25, verticalM: 0.25, severity: "critical", norma: "NBR 15975 / NBR 12218" },
  energia_distribuicao: { horizontalM: 0.3, verticalM: 0.3, severity: "blocker", norma: "NBR 15975 + NT distribuidora (barreira mecânica em cruzamento)" },
  energia_transmissao_faixa: { horizontalM: null, verticalM: null, severity: "blocker", norma: "Faixa de servidão (LT-XXXX) — proibida vala sem autorização" },
  poco_cfo: { horizontalM: 50, verticalM: null, severity: "critical", norma: "Portaria DAEE 1.631/2017 — raio sanitário de poço" },
  galeria_drenagem: { horizontalM: 0.25, verticalM: 0.25, severity: "warning", norma: "Manual de vias DAEE (docs/03 + daee-sp-aguas)" },
};

/* ------------------------------------------------------------------ */
/* Cálculos de engenharia                                              */
/* ------------------------------------------------------------------ */

/** Pressão hidrostática no fundo da vala: p = rho * g * h [Pa] */
export function pressaoHidrostaticaPa(profundidadeM) {
  const rho = 1000; // kg/m³
  const g = 9.80665;
  return rho * g * profundidadeM;
}

/** Margem do recobrimento: mínimo 0,30 m sobre o topo do duto (docs/03) */
export function recobrimentoOk(profundidadeValaM, dutoDiametroM) {
  return profundidadeValaM - dutoDiametroM >= 0.3;
}

/** Orçamento óptico até a PTO (docs/06): total ≤ 22 dB */
export function linkBudgetDb({ kmFibra = 1.9, atenuacaoDbKm = 0.35, emendas = 24, conectores = 18, splitterDb = 10.5 }) {
  const total = kmFibra * atenuacaoDbKm + emendas * 0.05 + conectores * 0.25 + splitterDb;
  return { totalDb: Number(total.toFixed(2)), limiteDb: 22, ok: total <= 22 };
}

/** Concreto Alchemy: liberação exige >= 22 MPa em 3 h (docs/04) */
export function liberaTrafego(mpa3h) {
  return mpa3h >= 22;
}

/* ------------------------------------------------------------------ */
/* Cruzamento                                                          */
/* ------------------------------------------------------------------ */
const SEV_RANK = { ok: 0, warning: 1, critical: 2, blocker: 3 };

function finding(trechoId, feature, kind, severity, detail, norma, medidaM) {
  return { trechoId, kind, severity, detail, norma, medidaM: medidaM == null ? null : Number(medidaM.toFixed(2)), asset: feature.assetCode || feature.tipo || null, lat: feature.lat, lon: feature.lon };
}

/**
 * Valida todas as interferências de um trecho (ponto central da vala).
 * @param {object} trecho  { trechoId, lat, lon, profundidadeValaM, dutoDiametroM }
 * @param {Array} water    camada hídrica normalizada (adapter DAEE)
 * @param {Array} energy   camada elétrica normalizada (adapters de energia)
 */
export function crossValidate(trecho, water = [], energy = []) {
  const findings = [];

  for (const f of water) {
    const d = haversineM(trecho.lat, trecho.lon, f.lat, f.lon);
    if (f.tipo === "captação_subterranea" && d < CLEARANCES.poco_cfo.horizontalM) {
      findings.push(finding(trecho.trechoId, f, "poco_cfo", "critical",
        `Poço ${f.cfo || "PENAPENDENTE"} a ${d.toFixed(1)} m (< 50 m). Barreira dupla + notificação ao outorgado + registro CFO no escrow.`,
        CLEARANCES.poco_cfo.norma, d));
    }
    if (f.tipo === "galeria" && d < 10) {
      findings.push(finding(trecho.trechoId, f, "galeria_drenagem", "warning",
        `Galeria de drenagem a ${d.toFixed(1)} m: cruzamento perpendicular, afastamento vertical >= 0,25 m e placa de proteção.`,
        CLEARANCES.galeria_drenagem.norma, d));
    }
    if (f.tipo === "lençol" || f.tipo === "lencol") {
      if (trecho.profundidadeValaM > f.profundidadeM - 0.0) {
        findings.push(finding(trecho.trechoId, f, "lencol_freatico", "warning",
          `Vala a ${trecho.profundidadeValaM.toFixed(2)} m atinge lençol a ${f.profundidadeM} m: rotina V-2 (Portaria DAEE 1.634/2017) — bombeamento com medidor e lançamento autorizado.`,
          "Portaria DAEE 1.634/2017", d));
      }
    }
  }

  for (const f of energy) {
    const d = haversineM(trecho.lat, trecho.lon, f.lat, f.lon);
    if (f.tipo === "faixa-servidao" || f.tipo === "faixa_servidao") {
      findings.push(finding(trecho.trechoId, f, "energia_transmissao_faixa", "blocker",
        `Traçado dentro/adjacente à faixa de servidão (${f.assetCode || "LT"}${f.tensaoKV ? ", " + f.tensaoKV + " kV" : ""}). Autorização do agente exigida antes do corte.`,
        CLEARANCES.energia_transmissao_faixa.norma, d));
      continue;
    }
    const regra = CLEARANCES.energia_distribuicao;
    if (d < regra.horizontalM) {
      findings.push(finding(trecho.trechoId, f, "energia_distribuicao", "blocker",
        `${f.assetCode || "rede " + (f.concessionaria || "")} a ${(d * 100).toFixed(0)} cm (< 30 cm) sem barreira: realinhar trecho ou inserir placa polimérica como barreira mecânica no cruzamento.`,
        regra.norma, d));
    }
  }

  const pressaoPa = pressaoHidrostaticaPa(trecho.profundidadeValaM);
  const calc = {
    pressaoHidrostaticaPa,
    pressaoHidrostaticaBar: Number((pressaoPa / 1e5).toFixed(3)),
    caboSuporta5Bar: pressaoPa / 1e5 < 5,
    recobrimentoOk: recobrimentoOk(trecho.profundidadeValaM, trecho.dutoDiametroM),
    linkBudget: linkBudgetDb({}),
  };

  const maxSev = findings.reduce((m, f) => Math.max(m, SEV_RANK[f.severity] || 0), 0);
  const sevName = Object.keys(SEV_RANK).find((k) => SEV_RANK[k] === maxSev) || "ok";
  const libera = sevName !== "blocker";

  return { trechoId: trecho.trechoId, findings, calculations: calc, worstSeverity: sevName, liberaParaCorte: libera };
}

/* ------------------------------------------------------------------ */
/* Camada IA plugável (determinística por padrão)                      */
/* ------------------------------------------------------------------ */
export function createAIAdvisor(options = {}) {
  const provider = options.provider || null;
  return {
    async advise(findings, context) {
      if (provider && typeof provider.advise === "function") {
        const advice = await provider.advise(findings, context);
        return { source: "llm", provider: provider.name || "custom", advice };
      }
      return { source: "heuristic", advice: heuristicAdvice(findings, context) };
    },
  };
}

function heuristicAdvice(findings, context) {
  if (!findings.length) return "Trecho limpo: prosseguir com rotina padrão (docs/03) e registrar hash de fechamento no escrow.";
  const blocker = findings.find((f) => f.severity === "blocker");
  if (blocker) return `BLOQUEIO (${blocker.kind}): ${blocker.detail} Ação: rebater traçado/realinhar antes do corte; nada de serra ligada.`;
  const crit = findings.filter((f) => f.severity === "critical");
  if (crit.length) return `CRÍTICO (${crit.map((f) => f.kind).join(", ")}): ${crit[0].detail} Ação: barreira mecânica + notificação formal + hash do achado no escrow antes de prosseguir.`;
  return `ATENÇÃO (${findings.map((f) => f.kind).join(", ")}): aplicar proteção prevista no manual (${context?.trechoId || "trecho"}) e seguir com registro no escrow.`;
}

/* ------------------------------------------------------------------ */
/* Captura imediata → snapshot com hash (acoplado ao escrow TCU)       */
/* ------------------------------------------------------------------ */
export function hashSnapshot(snapshot) {
  return createHash("sha256").update(JSON.stringify(snapshot)).digest("hex");
}

export function captureTrecho(trecho, water, energy, previousHash = null) {
  const result = crossValidate(trecho, water, energy);
  const snapshot = {
    trechoId: result.trechoId,
    capturedAt: new Date().toISOString(),
    worstSeverity: result.worstSeverity,
    liberaParaCorte: result.liberaParaCorte,
    findings: result.findings,
    calculations: result.calculations,
    previousHash,
  };
  snapshot.hash = hashSnapshot(snapshot);
  return snapshot;
}

/* ------------------------------------------------------------------ */
/* Demo determinística (dados sintéticos do cenário piloto)            */
/* ------------------------------------------------------------------ */
export function demo() {
  const trecho = { trechoId: "T-0003", lat: -23.5505, lon: -46.6333, profundidadeValaM: 0.4, dutoDiametroM: 0.05 };
  const water = [
    { tipo: "captação_subterranea", cfo: "CFO-01847", ugrhi: "UGRHI-06", lat: -23.5509, lon: -46.6331, fonte: "DAEE/SP-Águas" },
    { tipo: "galeria", lat: -23.5506, lon: -46.6334, fonte: "drenagem-municipal" },
    { tipo: "lencol", profundidadeM: 1.2, fonte: "sondagem SPT" },
  ];
  const energy = [
    { tipo: "poste", assetCode: "E-4421", concessionaria: "enel-sp", lat: -23.5504, lon: -46.6336, fonte: "BDGD/PRODIST" },
    { tipo: "duct_bank", assetCode: "SED-12345-MT", concessionaria: "enel-sp", lat: -23.55052, lon: -46.63332, fonte: "BDGD/PRODIST" },
  ];

  const result = captureTrecho(trecho, water, energy);
  const advisor = createAIAdvisor({});
  return advisor.advise(result.findings, { trechoId: trecho.trechoId }).then((adv) => ({
    ...result,
    advice: adv,
  }));
}

/* CLI: node water-energy-cross.js --demo */
if (process.argv[1] && process.argv[1].endsWith("water-energy-cross.js") && process.argv.includes("--demo")) {
  demo().then((r) => {
    console.log(JSON.stringify(r, null, 2));
    process.exit(r.liberaParaCorte ? 0 : 2);
  });
}
