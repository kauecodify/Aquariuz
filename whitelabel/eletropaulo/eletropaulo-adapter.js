/**
 * Adaptador Eletropaulo (legado) — camada histórica de as-builts.
 * Herda a porta hexagonal; tudo que entra aqui tem confiança baixa até confirmação GPR.
 */
export const slug = "eletropaulo";
export const status = "sandbox";

export function describeCapabilities() {
  return {
    domain: "energy-legacy",
    systems: ["as-builts-digitizados", "plantas-papel", "GPR-campo"],
    codes: ["E-XXXXX (legado)", "SED-XXXXX (legado)"],
    ingestFrequency: "on-demand (pré-obras)",
    georef: "SIRGAS 2000",
  };
}

export function authenticate(creds) {
  if (!creds || !creds.apiKeyEnv) {
    return { ok: false, reason: "credential ausente (sandbox: 'ELETROPAULO_SANDBOX_KEY')" };
  }
  return { ok: true, mode: "sandbox" };
}

export function validateRecord(rec) {
  const errors = [];
  if (!rec.lat || !rec.lon) errors.push("geolocalização ausente");
  if (rec.confianca !== "baixa" && rec.confianca !== "confirmada-gpr") {
    errors.push("registro legado exige confianca 'baixa' ou 'confirmada-gpr'");
  }
  if (rec.confianca === "baixa" && !rec.gprPrevisto) errors.push("registro de baixa confiança exige janela GPR prevista");
  return { ok: errors.length === 0, errors };
}

export function normalize(rawFeatures) {
  return (rawFeatures || []).map((f) => ({
    domain: "energy",
    concessionaria: "eletropaulo-legado",
    tipo: f.tipo || f.properties?.tipo || "rede_legada",
    assetCode: f.assetCode || f.properties?.assetCode || null,
    confianca: f.confianca || f.properties?.confianca || "baixa",
    profundidadeM: Number(f.profundidade_m ?? f.properties?.profundidade_m ?? 0) || null,
    lat: Number(f.lat ?? f.geometry?.coordinates?.[1]),
    lon: Number(f.lon ?? f.geometry?.coordinates?.[0]),
    fonte: "as-built-legado",
  }));
}

export function toEscrow(rec) {
  return {
    domain: "energy",
    assetCode: rec.assetCode || "rede-legada-sem-codigo",
    concessionaria: rec.concessionaria,
    lat: rec.lat,
    lon: rec.lon,
    metadata: { confianca: rec.confianca, profundidadeM: rec.profundidadeM, fonte: rec.fonte },
  };
}
