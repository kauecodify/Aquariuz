# CODIFICAÇÃO DA DAEE / SP ÁGUAS (usada por este conector)

## Sistemas

| Sistema | Uso no projeto Aquariuz |
| :--- | :--- |
| **Sistema de Outorga Eletrônica** (portal SP Águas) | Protocolo de DVI, outorga de direito de uso e cadastro de isenção para interferências da obra (vala, travessias, drenagem de vala) |
| **SIGAM/SEMIL** (sigam.ambiente.sp.gov.br) | Painel público de outorgas; conferência de interferências existentes na UGRHI da obra |
| **Painel de Outorgas** | Consulta de fontes outorgadas por bacia/UGRHI antes do corte |
| **GRAPROHAB** | Análise integrada de empreendimentos com interferência hídrica/ambiental |
| **SIDECC-R** | Segurança de barragens — consulta se a via corta área de influência |
| **PROFISC** | Fiscalização — rastreio de autos de infração na malha viária do piloto |

## Instrumentos legais aplicáveis (Portarias DAEE de 30/05/2017)

| Portaria | Assunto | Aplicação no projeto |
| :--- | :--- | :--- |
| **1.630/2017** | Procedimentos de DVI, outorga e cadastro | Fluxo administrativo pré-obras (Fase 0 do piloto) |
| **1.631/2017** | Usos insignificantes (isenção com cadastro) | Captações ≤ 15 m³/dia; **raio sanitário de poços** usado no cruzamento |
| **1.634/2017** | Rebaixamento do lençol freático em obras | Vala a 40 cm acima do lençal (1,2 m) exige cadastro/bombeamento rastreado |
| **1.635/2017** | Travessias aéreas/subterrâneas em corpos d'água de domínio do Estado | Travessias da microtrincheira em galerias/córregos — isenção com cadastro |
| **1.636/2017** | Remediação de áreas contaminadas | Bloqueio de trechos com solo contaminado no cruzamento água×energia |

## Codificação de ativos

- **CFO-XXXXX** — Código de Fonte Outorgada (poço/captação). Todo poço num raio de 50 m da vala entra no escrow com seu CFO.
- **UGRHI-XX** — Unidade de Gerenciamento de Recursos Hídricos (bacia).
- **Interferência** — ponto georreferenciado (SIRGAS 2000, UTM 23S) com tipo: `captação_superficial`, `captação_subterranea`, `lancamento`, `travessia`.
- Datas no padrão fiscal do escrow (America/Sao_Paulo, UTC-3).

## Regras de validação do adaptador (`daee-adapter.js`)

1. Todo poço exige `cfo` no formato `CFO-\d{5}` (ou `PENAPENDENTE` se cadastro em curso — vira achado `warning`).
2. Todo registro exige coordenadas SIRGAS 2000 (`lat`, `lon` decimais) e `ugrhi`.
3. Interferências de travessia exigem `portaria: "1.635/2017"` ou declaração de isenção com cadastro.
4. Saída sempre serializada via `toEscrow()` → hash encadeado no banco escrow (padrão TCU).
