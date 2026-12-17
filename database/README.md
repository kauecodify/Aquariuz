# BANCO ESCROW — Acoplado ao Módulo TCU do LOWDATAESC

Banco de dados do projeto Aquariuz implementado no **mesmo padrão de auditoria do whitelabel TCU** do repositório `kauecodify/LOWDATAESC` (`lowdataesc-v2/whitelabel/TCU`): subledger imutável WORM, invariantes de tolerância zero, janela fiscal, retenção regulatória e export XML padrão TCU.

| Arquivo | Conteúdo |
| :--- | :--- |
| `escrow-db.js` | Engine Node ESM sem dependências: `EscrowSubledger` (append WORM, anulação auditável, verificação de cadeia, export XML, log de acesso) |
| `schema.sql` | Esquema de migração para PostgreSQL quando o volume exigir banco dedicado |

## Mecanismos herdados do módulo TCU (LOWDATAESC)

| Mecanismo | Implementação aqui |
| :--- | :--- |
| **Subledger imutável WORM** | `append()` grava com `hash = SHA-256(tx_id, kind, payload, at, previous_hash)`; nada é apagado — só **anulado com justificativa** (`annul()`) |
| **Invariantes de tolerância zero** | `boq` (instalado ≠ planejado ⇒ anomalia), `financas` (EPC + operação + licenciamento ≠ total ⇒ anomalia), `libera_corte` (liberação com blocker ⇒ anomalia). Tolerância **0,00** — igual à regra `CBS + IBS + Retidos = Total` do TCU |
| **Validação temporal** | Registros retroativos (> 24 h) ou futuros são rejeitados (`ANOMALIA_TEMPORAL`) — janela fiscal UTC-3 |
| **Assinatura PQC** | Campo `pqc_sig` reservado para CRYSTALS-Dilithium assinado por HSM externo (mesma evolução prevista no TCU/LOWDATAESC) |
| **Retenção** | Transações 10 anos · acessos 5 anos (padrão TCU) |
| **Painel de auditoria** | `exportXml()` gera XML `padrao="TCU-SEFTI"` com hash, hash anterior, ator e anulações; `verifyChain()` detecta qualquer alteração retroativa |

## O que entra no escrow

1. **Captura imediata por trecho** — snapshot do `ai-cross/` (achados água × energia + cálculos + hash encadeado);
2. **Liberação de corte** — gate assinado pela chefia de engenharia;
3. **Interferências notificadas** — ofícios a DAEE (CFO) e distribuidoras (Enel/Eletropaulo/ISA/Axia);
4. **BoQ por trecho** — instalado vs. planejado (tolerância zero);
5. **Financeiro por trecho** — EPC + operação + licenciamento = total;
6. **Anulações** — sempre com justificativa auditável.

## Uso

```bash
# selftest determinística (invariantes, cadeia, XML):
node database/escrow-db.js --selftest
```

```js
import { EscrowSubledger } from "./database/escrow-db.js";
const db = new EscrowSubledger({ file: "data/escrow.json" });
const entry = db.append({ kind: "captura_trecho", domain: "water", payload: snapshot }, "field-crew-01");
db.verifyChain();   // { ok: true, entries: N }
db.exportXml();     // XML padrão TCU-SEFTI
```

## Integração com o ecossistema

- `ai-cross/water-energy-cross.js` chama `append({kind: "captura_trecho"})` a cada trecho — a captura imediata **nasce imutável**;
- Adaptadores `whitelabel/*/​*-adapter.js` serializam via `toEscrow()` no formato aceito aqui;
- Auditoria municipal/TCU: export XML + verificação de cadeia sem acesso ao payload sensível (mesma segregação do painel SEFTI).
