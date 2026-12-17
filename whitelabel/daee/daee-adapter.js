/**
 * Adaptador DAEE / SP Águas — porta hexagonal IUtilityAdapter.
 * Status sandbox: dados sintéticos determinísticos até homologação bilateral.
 */
export const slug = "daee";
export const status = "sandbox";

export function describeCapabilities() {
  return {
    domain: "water",
    systems: ["outorga-eletronica", "sigam-semil", "painel-outorgas", "graprohab", "sidecc-r", "profisc"],
    codes: ["CFO", "UGRHI", "interferencia"],
    regulations: ["Portaria DAEE 1.630/2017", "1.631/2017", "1.634/2017", "1.635/2017", "1.636/2017"],
    ingestFrequency: "on-demand (pré-obras) + semanal (monitoramento)",
    georef: "SIRGAS 2000 / UTM 23S",
  };
}

export function authenticate(creds) {
  if (!creds || !creds.apiKeyEnv) {
    return { ok: false, reason: "credential ausente: informe apiKeyEnv (sandbox: 'DAEE_SANDBOX_KEY')" };
  }
  return { ok: true, mode: creds.apiKeyEnv === "DAEE_SANDBOX_KEY" ? "sandbox" : "production-pending-homologation" };
}

export function validateRecord(rec) {
  const errors = [];
  if (!rec.lat || !rec.lon) errors.push("geolocalização ausente (SIRGAS 2000)");
  if (!rec.ugrhi) errors.push("UGRHI ausente");
  if (rec.tipo === "captação_subterranea" && !/^CFO-\d{5}$|^PENAPENDENTE$/.test(rec.cfo || "")) {
    errors.push("poço exige CFO-XXXXX ou PENAPENDENTE");
  }
  if (rec.tipo === "travessia" && !(rec.portaria === "1.635/2017" || rec.isencaoCadastrada)) {
    errors.push("travessia exige Portaria 1.635/2017 ou isenção com cadastro");
  }
  return { ok: errors.length === 0, errors };
}

export function normalize(rawFeatures) {
  return (rawFeatures || []).map((f) => ({
    domain: "water",
    tipo: f.tipo || f.properties?.tipo || "interferencia",
    cfo: f.cfo || f.properties?.cfo || null,
    ugrhi: f.ugrhi || f.properties?.ugrhi || null,
    lat: Number(f.lat ?? f.geometry?.coordinates?.[1]),
    lon: Number(f.lon ?? f.geometry?.coordinates?.[0]),
    profundidadeM: Number(f.profundidade_m ?? f.properties?.profundidade_m ?? 0) || null,
    portaria: f.portaria || f.properties?.portaria || null,
    fonte: "DAEE/SP-Águas",
  }));
}

export function toEscrow(rec) {
  return {
    domain: "water",
    assetCode: rec.cfo || rec.tipo,
    ugrhi: rec.ugrhi,
    lat: rec.lat,
    lon: rec.lon,
    metadata: { portaria: rec.portaria, fonte: rec.fonte },
  };
}
