-- ESCROW DB — esquema de persistência durável
-- Acoplado ao padrão do módulo TCU do LOWDATAESC (WORM, hash encadeado, tolerância zero).
-- O engine Node (escrow-db.js) opera com arquivo JSON append-only; este SQL é o
-- alvo de migração quando o volume exigir banco dedicado (PostgreSQL).

CREATE TABLE escrow_entries (
  tx_id          TEXT PRIMARY KEY,
  kind           TEXT NOT NULL,              -- captura_trecho | liberacao_corte | boq | financas | interferencia | ...
  domain         TEXT,                       -- water | energy | engineering | finance
  payload        JSONB NOT NULL,
  at             TIMESTAMPTZ NOT NULL,       -- janela fiscal: sem retroativo/futuro (check em app)
  tz             TEXT NOT NULL DEFAULT 'UTC-3',
  actor          TEXT NOT NULL,
  previous_hash  CHAR(64),
  hash           CHAR(64) NOT NULL,          -- SHA-256(tx_id, kind, payload, at, previous_hash)
  pqc_sig        TEXT,                       -- reservado: CRYSTALS-Dilithium (assinatura HSM, padrão TCU)
  retention_years INT NOT NULL DEFAULT 10,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE escrow_annulments (
  tx_id          TEXT PRIMARY KEY REFERENCES escrow_entries(tx_id),
  at             TIMESTAMPTZ NOT NULL,
  justification  TEXT NOT NULL,              -- anulação auditável; WORM nunca apaga
  actor          TEXT NOT NULL
);

CREATE TABLE escrow_access_log (
  id             BIGSERIAL PRIMARY KEY,
  at             TIMESTAMPTZ NOT NULL,
  actor          TEXT NOT NULL,
  action         TEXT NOT NULL,              -- append | annul | query | export
  ref            TEXT,
  retention_years INT NOT NULL DEFAULT 5
);

-- Camadas de captura (alimenta o AI-CROSS)
CREATE TABLE water_features (
  id             BIGSERIAL PRIMARY KEY,
  cfo            TEXT CHECK (cfo ~ '^CFO-\d{5}$|^PENAPENDENTE$'),
  ugrhi          TEXT,
  tipo           TEXT NOT NULL,              -- captação_subterranea | captação_superficial | galeria | lencol | travessia
  lat            DOUBLE PRECISION NOT NULL,
  lon            DOUBLE PRECISION NOT NULL,
  profundidade_m DOUBLE PRECISION,
  fonte          TEXT NOT NULL,              -- DAEE/SP-Águas | drenagem-municipal | sondagem SPT
  escrow_tx_id   TEXT REFERENCES escrow_entries(tx_id)
);

CREATE TABLE energy_features (
  id             BIGSERIAL PRIMARY KEY,
  concessionaria TEXT NOT NULL,              -- enel-sp | eletropaulo-legado | isa-cteep | axia
  tipo           TEXT NOT NULL,              -- poste | subestacao | duct_bank | faixa-servidao | rede_legada
  asset_code     TEXT,
  tensao         TEXT,
  lat            DOUBLE PRECISION NOT NULL,
  lon            DOUBLE PRECISION NOT NULL,
  confianca      TEXT DEFAULT 'alta',        -- legado: baixa | confirmada-gpr
  fonte          TEXT NOT NULL,              -- BDGD/PRODIST | as-built-legado | modelo-ONS
  escrow_tx_id   TEXT REFERENCES escrow_entries(tx_id)
);

CREATE TABLE trecho_snapshots (
  trecho_id      TEXT NOT NULL,
  captured_at    TIMESTAMPTZ NOT NULL,
  worst_severity TEXT NOT NULL,              -- ok | warning | critical | blocker
  libera_corte   BOOLEAN NOT NULL,
  findings       JSONB NOT NULL,
  calculations   JSONB NOT NULL,
  hash           CHAR(64) NOT NULL,
  previous_hash  CHAR(64),
  PRIMARY KEY (trecho_id, captured_at)
);

CREATE INDEX idx_entries_kind ON escrow_entries(kind);
CREATE INDEX idx_entries_at ON escrow_entries(at);
CREATE INDEX idx_snapshots_trecho ON trecho_snapshots(trecho_id);
