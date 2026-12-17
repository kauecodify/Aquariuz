/**
 * Adaptador ISA Energia / ISA CTEEP — transmissão (faixas de servidão).
 */
export const slug = "isa-energia";
export const status = "sandbox";

export function describeCapabilities() {
  return {
    domain: "energy-transmission",
    systems: ["modelo-rede-ONS", "plataforma-cos-colaborativa", "ANEEL-RAP"],
    codes: ["LT-XXXX", "torre LT-XXXX/NNN", "faixa-servidao"],
    ingestFrequency: "pré-traçado (on-demand)",
    georef: "SIRGAS 2000",
  };
}

export function authenticate(creds) {
  if (!creds || !creds.apiKeyEnv) {
    return { ok: false, reason: "credential ausente (sandbox: 'ISA_SANDBOX_KEY')" };
  }
  return { ok: true, mode: "sandbox" };
}

export function validateRecord(rec) {
  const errors = [];
  if (!rec.lat || !rec.lon) errors.push("geolocalização ausente");
  if (rec.tipo === "linha" && !/^LT-\d+$/.test(rec.assetCode || "")) errors.push("linha exige código ONS LT-XXXX");
  if (rec.tipo === "faixa-servidao" && !rec.larguraM) errors.push("faixa de servidão exige larguraM");
  return { ok: errors.length === 0, errors };
}

export function normalize(rawFeatures) {
  return (rawFeatures || []).map((f) => ({
    domain: "energy",
    concessionaria: "isa-cteep",
    tipo: f.tipo || f.properties?.tipo || "linha",
    assetCode: f.assetCode || f.properties?.assetCode || null,
    tensaoKV: Number(f.tensao_kv ?? f.properties?.tensao_kv ?? 0) || null,
    larguraM: Number(f.largura_m ?? f.properties?.largura_m ?? 0) || null,
    lat: Number(f.lat ?? f.geometry?.coordinates?.[1]),
    lon: Number(f.lon ?? f.geometry?.coordinates?.[0]),
    fonte: "modelo-ONS",
  }));
}

export function toEscrow(rec) {
  return {
    domain: "energy",
    assetCode: rec.assetCode || rec.tipo,
    concessionaria: rec.concessionaria,
    lat: rec.lat,
    lon: rec.lon,
    metadata: { tensaoKV: rec.tensaoKV, larguraM: rec.larguraM, fonte: rec.fonte },
  };
}
