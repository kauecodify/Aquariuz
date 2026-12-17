/**
 * Adaptador Axia Energia (ex-EDP São Paulo) — porta hexagonal IUtilityAdapter.
 */
export const slug = "axia";
export const status = "sandbox";

export function describeCapabilities() {
  return {
    domain: "energy",
    systems: ["BDGD", "SIG-R", "sistema-normativo-corporativo", "agencias-atendimento"],
    codes: ["PT.DT.PDN.00068", "poste/câmara Axia", "ramal subterrâneo BT"],
    regulations: ["REN ANEEL 1000/2021"],
    ingestFrequency: "anual (BDGD) + on-demand (as-built)",
    georef: "SIRGAS 2000",
  };
}

export function authenticate(creds) {
  if (!creds || !creds.apiKeyEnv) {
    return { ok: false, reason: "credential ausente (sandbox: 'AXIA_SANDBOX_KEY')" };
  }
  return { ok: true, mode: "sandbox" };
}

export function validateRecord(rec) {
  const errors = [];
  if (!rec.lat || !rec.lon) errors.push("geolocalização ausente");
  if (rec.tipo === "padrao-tecnico" && !/^PT\.DT\.[A-Z]{2,4}\.\d{5}$/.test(rec.assetCode || "")) {
    errors.push("padrão técnico exige código PT.DT.AAA.00000");
  }
  return { ok: errors.length === 0, errors };
}

export function normalize(rawFeatures) {
  return (rawFeatures || []).map((f) => ({
    domain: "energy",
    concessionaria: "axia",
    tipo: f.tipo || f.properties?.tipo || "rede_distribuicao",
    assetCode: f.assetCode || f.properties?.assetCode || null,
    tensao: f.tensao || f.properties?.tensao || null,
    lat: Number(f.lat ?? f.geometry?.coordinates?.[1]),
    lon: Number(f.lon ?? f.geometry?.coordinates?.[0]),
    fonte: "BDGD/PRODIST",
  }));
}

export function toEscrow(rec) {
  return {
    domain: "energy",
    assetCode: rec.assetCode || rec.tipo,
    concessionaria: rec.concessionaria,
    lat: rec.lat,
    lon: rec.lon,
    metadata: { tensao: rec.tensao, fonte: rec.fonte },
  };
}
