/**
 * ESCROW DB — banco de dados acoplado ao módulo TCU do LOWDATAESC.
 * Padrão herdado de lowdataesc-v2/whitelabel/TCU (kauecodify/LOWDATAESC):
 *   - Subledger imutável WORM com hashing encadeado (SHA-256; campo pqcSig reservado p/ CRYSTALS-Dilithium)
 *   - Invariantes com tolerância ZERO (qualquer diferença é anomalia crítica)
 *   - Janela temporal: sem registros retroativos ou futuros (America/Sao_Paulo, UTC-3)
 *   - Retenção: transações 10 anos · acessos 5 anos · export XML padrão TCU
 * Zero dependências externas (Node ESM). Persistência: arquivo JSON (append-only) ou memória.
 *
 * Teste:  node database/escrow-db.js --selftest
 */
import { createHash, randomUUID } from "node:crypto";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const RETENTION = { transactionsYears: 10, accessLogsYears: 5 };
const TZ_OFFSET_H = -3; // America/Sao_Paulo

function sha256(data) {
  return createHash("sha256").update(typeof data === "string" ? data : JSON.stringify(data)).digest("hex");
}

function fiscalWindowOk(isoDate, nowMs) {
  const t = Date.parse(isoDate);
  if (Number.isNaN(t)) return { ok: false, reason: "timestamp inválido" };
  if (t < nowMs - 24 * 3600e3) return { ok: false, reason: "registro retroativo rejeitado (janela fiscal)" };
  if (t > nowMs + 60e3) return { ok: false, reason: "registro futuro rejeitado (janela fiscal)" };
  return { ok: true };
}

/** Invariantes de engenharia com tolerância zero (espelham as fiscais do TCU) */
const INVARIANTS = {
  boq: (rec) => {
    const v = rec.quantities || {};
    const sum = (v.instaladoM ?? 0) - (v.planejadoM ?? 0);
    return Math.abs(sum) <= Math.abs(v.toleranciaM ?? 0) ? null : `INVARIANTE_BOQ: instalado ${v.instaladoM} m ≠ planejado ${v.planejadoM} m (diff ${sum} m > tolerância ${v.toleranciaM ?? 0})`;
  },
  financas: (rec) => {
    const v = rec.amounts || {};
    const total = v.valorTotal;
    if (total == null) return null;
    const parts = (v.valorEpc ?? 0) + (v.valorOperacao ?? 0) + (v.valorLicenciamento ?? 0);
    return parts === total ? null : `INVARIANTE_FIN: EPC ${v.valorEpc ?? 0} + operação ${v.valorOperacao ?? 0} + licenciamento ${v.valorLicenciamento ?? 0} ≠ total ${total} (tolerância ZERO)`;
  },
  libera_corte: (rec) => {
    if (rec.kind !== "liberacao_corte") return null;
    return rec.payload?.liberaParaCorte === true ? null : "INVARIANTE_GOTE: liberação de corte com blocker pendente";
  },
};

export class EscrowSubledger {
  constructor(options = {}) {
    this.name = options.name || "aquariuz-escrow";
    this.file = options.file || null;
    this.now = options.now || (() => Date.now());
    this.entries = [];
    this.accessLog = [];
    this.annulled = new Map();
    if (this.file && existsSync(this.file)) {
      const loaded = JSON.parse(readFileSync(this.file, "utf8"));
      this.entries = loaded.entries || [];
      this.accessLog = loaded.accessLog || [];
      this.annulled = new Map(Object.entries(loaded.annulled || {}));
    }
  }

  _persist() {
    if (!this.file) return;
    mkdirSync(dirname(this.file), { recursive: true });
    writeFileSync(this.file, JSON.stringify({
      name: this.name,
      entries: this.entries,
      accessLog: this.accessLog,
      annulled: Object.fromEntries(this.annulled),
    }));
  }

  _logAccess(actor, action, ref) {
    this.accessLog.push({ at: new Date(this.now()).toISOString(), actor, action, ref, retentionYears: RETENTION.accessLogsYears });
  }

  /**
   * Grava um registro imutável (WORM). Falha abertamente em: janela fiscal,
   * invariante violada ou hash encadeado inconsistente.
   */
  append(rec, actor = "system") {
    const nowMs = this.now();
    const temporal = fiscalWindowOk(rec.at || new Date(nowMs).toISOString(), nowMs);
    if (!temporal.ok) throw new Error(`ANOMALIA_TEMPORAL: ${temporal.reason}`);

    const kind = rec.kind || "registro";
    for (const [name, check] of Object.entries(INVARIANTS)) {
      const err = check(rec);
      if (err) throw new Error(`ANOMALIA_${kind.toUpperCase()}: ${err}`);
    }

    const previousHash = this.entries.length ? this.entries[this.entries.length - 1].hash : null;
    const entry = {
      tx_id: rec.tx_id || `AQ-${randomUUID()}`,
      kind,
      payload: rec.payload ?? rec,
      at: rec.at || new Date(nowMs).toISOString(),
      tz: `UTC${TZ_OFFSET_H >= 0 ? "+" : ""}${TZ_OFFSET_H}`,
      actor,
      previousHash,
      hash: null,
      pqcSig: null, // reservado: CRYSTALS-Dilithium (padrão TCU) — assinatura externa por HSM
      retentionYears: RETENTION.transactionsYears,
    };
    entry.hash = sha256({ tx_id: entry.tx_id, kind: entry.kind, payload: entry.payload, at: entry.at, previousHash: entry.previousHash });
    this.entries.push(entry);
    this._logAccess(actor, "append", entry.tx_id);
    this._persist();
    return entry;
  }

  /** Anulação auditável — nunca apaga (padrão TCU: WORM só permite anular com justificativa) */
  annul(txId, justification, actor = "auditor") {
    const entry = this.entries.find((e) => e.tx_id === txId);
    if (!entry) throw new Error("tx_id inexistente");
    if (!justification) throw new Error("anulação exige justificativa auditável");
    this.annulled.set(txId, { at: new Date(this.now()).toISOString(), justification, actor });
    this._logAccess(actor, "annul", txId);
    this._persist();
    return this.annulled.get(txId);
  }

  /** Verifica a integridade da cadeia inteira (detecta qualquer alteração retroativa) */
  verifyChain() {
    let prev = null;
    for (const e of this.entries) {
      const expected = sha256({ tx_id: e.tx_id, kind: e.kind, payload: e.payload, at: e.at, previousHash: e.previousHash });
      if (e.hash !== expected || e.previousHash !== prev) {
        return { ok: false, brokenAt: e.tx_id };
      }
      prev = e.hash;
    }
    return { ok: true, entries: this.entries.length };
  }

  /** Export XML padrão TCU (estrutura resumida compatível com SEFTI) */
  exportXml() {
    const rows = this.entries.map((e) => {
      const ann = this.annulled.get(e.tx_id);
      return `  <transacao>
    <tx_id>${e.tx_id}</tx_id>
    <tipo>${e.kind}</tipo>
    <data_hora>${e.at}</data_hora>
    <ator>${e.actor}</ator>
    <hash>${e.hash}</hash>
    <hash_anterior>${e.previousHash || ""}</hash_anterior>
    <anulado>${ann ? "true" : "false"}</anulado>
    ${ann ? `<justificativa>${ann.justification}</justificativa>` : ""}
  </transacao>`;
    });
    return `<?xml version="1.0" encoding="UTF-8"?>
<subledger_auditoria nome="${this.name}" padrao="TCU-SEFTI" retencao_anos="${RETENTION.transactionsYears}">
${rows.join("\n")}
</subledger_auditoria>`;
  }

  /** Consulta com filtro simples por domínio/tipo */
  query(filter = {}) {
    return this.entries.filter((e) => {
      if (filter.kind && e.kind !== filter.kind) return false;
      if (filter.domain && e.payload?.domain !== filter.domain) return false;
      return true;
    });
  }
}

/* ------------------------------------------------------------------ */
/* Selftest determinística                                             */
/* ------------------------------------------------------------------ */
if (process.argv[1] && process.argv[1].endsWith("escrow-db.js") && process.argv.includes("--selftest")) {
  let fixed = Date.parse("2025-12-01T12:00:00Z");
  const db = new EscrowSubledger({ name: "selftest", now: () => fixed });

  const e1 = db.append({
    kind: "captura_trecho",
    domain: "water",
    payload: { trechoId: "T-0003", worstSeverity: "critical", hash: "33b565cd", liberaParaCorte: true },
  }, "field-crew-01");
  fixed += 3600e3;
  const e2 = db.append({
    kind: "liberacao_corte",
    domain: "engineering",
    payload: { trechoId: "T-0003", liberaParaCorte: true, justificativa: "blocker resolvido com barreira" },
  }, "eng-chefia");

  let ok = db.verifyChain().ok;

  let threw = 0;
  try { db.append({ kind: "liberacao_corte", payload: { liberaParaCorte: false } }); } catch { threw++; }   // invariante gate
  try { db.append({ kind: "captura_trecho", at: new Date(fixed - 72 * 3600e3).toISOString(), payload: {} }); } catch { threw++; } // retroativo
  try {
    db.append({ kind: "boq", quantities: { instaladoM: 100.5, planejadoM: 100.0, toleranciaM: 0 }, amounts: {} });
  } catch { threw++; } // invariante BoQ tolerância zero
  try {
    db.append({ kind: "financas", amounts: { valorEpc: 10, valorOperacao: 2, valorLicenciamento: 1, valorTotal: 14 } });
  } catch { threw++; } // invariante financeira tolerância zero

  db.annul(e2.tx_id, "lançamento duplicado no diário", "auditor-tcu");
  const xml = db.exportXml();

  const pass = ok && threw === 4 && db.verifyChain().ok && xml.includes("padrao=\"TCU-SEFTI\"");
  console.log(JSON.stringify({ pass, entries: db.entries.length, accessLogs: db.accessLog.length, invarianteRejeicoes: threw, chainOk: db.verifyChain() }, null, 2));
  process.exit(pass ? 0 : 1);
}
