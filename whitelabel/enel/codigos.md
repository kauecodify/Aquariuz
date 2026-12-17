# CODIFICAÇÃO ENEL DISTRIBUIÇÃO SÃO PAULO

## Sistemas

| Sistema | Uso no projeto |
| :--- | :--- |
| **BDGD** (Base de Dados Geográfica da Distribuidora — ANEEL SIG-R, Módulo 10 PRODIST) | Camada oficial de rede BT/MT/SE subterrânea e aérea para o cruzamento água×energia; extração anual pública + as-built em obra |
| **Normas Técnicas (NT)** | NT 6.002 (fornecimento em BT), NT 6.009/6.010 (interligação de geradores) — consultadas no projeto elétrico dos pedestais |
| **Especificações Técnicas de autoconstrução** | Regras para obra próxima/paralela a LDA/LDS/SED — proibido cruzar sem análise prévia da distribuidora |
| **Atendimento pré-obras** | Ofício de interferência + ART antes da abertura de vala em faixa de distribuidora |

## Codificação de ativos

- **SED-XXXXX** — Subestação de distribuição.
- **Poste** — etiqueta física `E-XXXXX` (padrão da distribuidora).
- **Circuitos** — alimentador MT/BT com código interno (ex.: `ADL-XX`); camada BDGD usa tabelas `SSD_MT`/`SSD_BT` (rede subterrânea) e `PCT` (postes).
- Registro no escrow sempre com `assetCode` + distância medida até a trincheira.

## Regras de engenharia aplicadas pelo cruzador

1. **Afastamento horizontal ≥ 0,30 m** de rede BT/MT — violado ⇒ `blocker` (realinhar ou barreira mecânica/placa polimérica em cruzamento).
2. **Cruzamento** com LDA/LDS/SED ⇒ análise prévia obrigatória + barreira mecânica; nunca paralelo dentro de 0,30 m sem barreira contínua.
3. Aterramento do pedestal (R ≤ 5 Ω) coordenado com o scheme de aterramento da distribuidora (NR-10).
