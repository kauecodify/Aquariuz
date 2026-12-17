# AI-CROSS — Captura Imediata e Cruzamento Água × Energia (com IA)

## Por que existe

Erros de engenharia em valas urbanas acontecem porque a camada hídrica (DAEE/drenagem/lençol) e a camada elétrica (Enel/Eletropaulo/ISA/Axia via BDGD e as-builts) vivem em sistemas diferentes e ninguém cruza as duas **antes** de abrir a vala. Este motor faz a **captura imediata**: no instante anterior ao corte de cada trecho, ingere as duas camadas, valida afastamentos legais, calcula as distâncias reais e classifica cada interferência — com camada de IA para recomendação de ação.

## Arquivos

| Arquivo | Conteúdo |
| :--- | :--- |
| `water-energy-cross.js` | Motor: ingestão dos adaptadores whitelabel, geodésica (haversine), regras de afastamento (NBR 15975 + normas das concessionárias), severidade (`ok | warning | critical | blocker`), cálculo de pressão hidrostática, snapshot imutável → escrow, camada IA plugável |
| `calculations.md` | **Como calcular** cada grandeza (afastamentos, pressão, link budget, MPa do concreto, raio de curvatura, tração) com fórmulas e exemplos numéricos do piloto |

## Uso

```bash
# demo determinístico com dados sintéticos (sandbox):
node whitelabel/../ai-cross/water-energy-cross.js --demo

# integração:
import { crossValidate, captureTrecho } from "./ai-cross/water-energy-cross.js";
import * as daee from "../whitelabel/daee/daee-adapter.js";
import * as enel from "../whitelabel/enel/enel-adapter.js";
```

## Camada IA

`createAIAdvisor({ provider })` aceita qualquer provedor LLM via interface única `advise(findings, context)`. Sem provedor configurado (padrão), roda o **advisor heurístico determinístico** embutido (mesmas regras de campo dos manuais) — o comportamento é auditável e idêntico entre execuções, condição para o escrow aceitar a recomendação como insumo de decisão. Quando um provedor for homologado, a resposta da IA é registrada no escrow **junto** com o hash do prompt e das entradas, permitindo reauditoria.

## Saída

Cada execução produz um `TrechoSnapshot`:
- `findings[]` — interferências com severidade, distância medida, norma violada;
- `calculations` — pressão hidrostática no fundo da vala, recobrimento, afastamentos;
- `hash` — SHA-256 encadeado no banco escrow (`database/escrow-db.js`, padrão TCU).
`blocker` ⇒ o trecho **não libera** para corte (gate automático do diário de obra).
