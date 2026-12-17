# SISTEMAS E CODIFICAÇÃO DA DAEE / SP ÁGUAS

Levantamento (fontes públicas da agência) dos sistemas que a obra precisa ler e alimentar:

| Sistema | O que é | Como o projeto usa |
| :--- | :--- | :--- |
| **Sistema de Outorga Eletrônica** | Portal de protocolo de outorga/DVI/cadastro de isenção | Fluxo administrativo Fase 0 (docs/07); protocolo gravado no escrow |
| **SIGAM/SEMIL** | Sistema integrado ambiental (painel público de outorgas) | Consulta de interferências existentes por UGRHI |
| **Painel de Outorgas** | Visualização das fontes outorgadas | Identificação de poços CFO e captações no raio de 50 m |
| **GRAPROHAB** | Análise integrada de empreendimentos | Empreendimentos com componente hídrico na área do piloto |
| **SIDECC-R** | Segurança de barragens | Verificação de áreas de influência de barragens no traçado |
| **PROFISC** | Fiscalização | Histórico de autos de infração na malha viária |
| **SGI / cadastro de poços** | Cadastro obrigatório de poços (mesmo isentos, Port. 1.631) | Fonte da codificação **CFO-XXXXX** usada pelo conector |

## Legislação operacional (Portarias DAEE de 30/05/2017 + correlatas)

- **1.630/2017** — procedimentos administrativos de DVI, outorga, cadastro.
- **1.631/2017** — usos insignificantes (isenção com cadastro; ex.: extrações ≤ 15 m³/dia; raio sanitário usado no cruzador).
- **1.634/2017** — rebaixamento do lençol freático em edificações e obras (aplica-se à vala de 40 cm).
- **1.635/2017** — travessias aéreas/subterrâneas em corpos d'água de domínio do Estado (isenção com cadastro — caso típico das travessias de galeria/córrego da microtrincheira).
- **1.636/2017** — recursos hídricos subterrâneos em remediação de áreas contaminadas (bloqueio de trechos contaminados no cruzador).
- Resolução Conjunta SMA/SERHS/SES nº 3/2006 — integração licenciamento ambiental × outorga.

## Base legal dos recursos hídricos paulistas

- Lei Estadual nº 7.663/1991 (Política Estadual de Recursos Hídricos) e nº 6.134/1988 (proteção de mananciais);
- Decreto Estadual nº 41.258/1996 (regulamentação da outorga);
- Lei Federal nº 9.433/1997 (Política Nacional) e Código de Águas (Decreto 24.643/1934).

## Georreferenciamento

- **SIRGAS 2000 / UTM 23S** (fuso adequado ao estado de SP) — padrão de todas as coordenadas capturadas;
- Identificação de bacia por **UGRHI-XX**;
- Datas/horas de campo em America/Sao_Paulo (UTC-3) — compatível com a janela fiscal do escrow TCU.
