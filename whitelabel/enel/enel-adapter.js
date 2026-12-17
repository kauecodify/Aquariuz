/**
 * Adaptador Enel Distribuição São Paulo — porta hexagonal IUtilityAdapter.
 * Fonte principal: BDGD (ANEEL SIG-R, Módulo 10 PRODIST) + as-built de obra.
 */
export const slug = "enel";
export const status = "sandbox";

export function describeCapabilities() {
  return {
    domain: "energy",
    systems: ["BDGD", "SIG-R", "PRODIST-M10", "normas-tecnicas-NT"],
    codes: ["SED-XXXXX", "E-XXXXX (poste)", "alimentador MT/BT"],
    regulations: ["NT 6.002", "NT 6.009", "NT 6.010", "REN ANEEL 1000/2021"],
    ingestFrequency: "anual (BDGD pública) + on-demand (as-built de obra)",
    georef: "SIRGAS 2000",
  };
}

export function authenticate(creds) {
  if (!creds || !creds.apiKeyEnv) {
    return { ok: false, reason: "credential ausente (sandbox: 'ENEL_SANDBOX_KEY')" };
  }
  return { ok: true, mode: creds.apiKeyEnv === "ENEL_SANDBOX_KEY" ? "sandbox" : "production-pending-homologation" };
}

export function validateRecord(rec) {
  const errors = [];
  if (!rec.lat || !rec.lon) errors.push("geolocalização ausente");
  if (rec.tipo === "subestacao" && !/^SED-\d+$/.test(rec.assetCode || "")) errors.push("subestação exige código SED-XXXXX");
  if (rec.tipo === "poste" && !/^E-\d+$/.test(rec.assetCode || "")) errors.push("poste exige etiqueta E-XXXXX");
  return { ok: errors.length === 0, errors };
}

export function normalize(rawFeatures) {
  return (rawFeatures || []).map((f) => ({
    domain: "energy",
    concessionaria: "enel-sp",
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
