# CODIFICAÇÃO AXIA ENERGIA (ex-EDP SÃO PAULO)

## Sistema Normativo Corporativo

A Axia mantém **Padrões Técnicos codificados** no formato `PT.DT.< área >.< número >` (ex.: `PT.DT.PDN.00068` — critérios de fornecimento em tensão secundária/BT até 75 kW por unidade consumidora), atualizados sob a **Resolução Normativa ANEEL nº 1000/2021** (sucessora da REN 414/2010).

| Padrão | Assunto | Uso no projeto |
| :--- | :--- | :--- |
| `PT.DT.PDN.00068` | Fornecimento BT individual | Dimensionamento do atendimento elétrico dos pedestais |
| Ramal de Entrada Subterrâneo – Baixa Tensão | Rede subterrânea de distribuição | Afastamentos e cruzamentos com a vala óptica |
| Documentos de paralelismo de geradores | Geradores particulares | Baterias LFP/geração dos nós ativos |

## Datasets

- **BDGD** (ANEEL SIG-R, Módulo 10 PRODIST) — camada oficial de rede BT/MT/subterrânea.
- **Agências de Atendimento** — contato formal **antes do início da obra civil** (exigência do padrão de ligação).

## Codificação de ativos

- Padrão corporativo Axia/EDP para postes e câmaras (numeração própria da distribuidora, reconciliada com BDGD).
- Registro no escrow com `assetCode`, tensão e distância à trincheira.

## Regras do cruzador

1. Afastamento ≥ 0,30 m de rede BT — abaixo disso ⇒ `warning` com barreira mecânica obrigatória.
2. Rede subterrânea Axia (ramal de entrada subterrâneo) ⇒ cruzamento perpendicular preferencial; paralelismo < 0,30 m ⇒ `blocker`.
3. Contato pré-obra documentado (protocolo da agência) gravado no escrow como evento `interferencia_notificada`.
