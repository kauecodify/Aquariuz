# CODIFICAÇÃO ISA ENERGIA / ISA CTEEP

A ISA CTEEP é a maior transmissora privada do país (≈ 94% da energia transmitida no estado de SP). Em vias urbanas, o risco é o **corredor de transmissão**: faixa de servidão sob linhas de 69 a 550 kV.

## Codificação

| Código | Significado | Regra no projeto |
| :--- | :--- | :--- |
| `LT-XXXX` | Linha de transmissão (modelo ONS) | Consulta pré-traçado; vala não entra na faixa sem autorização |
| Torre `LT-XXXX/NNN` | Numeração sequencial por linha | Raio de restrição de escavação/carga no solo ao redor da fundação |
| Faixa de servidão | Largura legal conforme tensão (69 kV ≈ 15–20 m; 138 kV ≈ 25–30 m; 345/440/550 kV ≥ 35 m) | `blocker` automático se geometria da vala intersectar o polígono |

## Sistemas

- **Modelo de rede ONS** — base oficial para circuitos de transmissão.
- **Plataforma Colaborativa para Centros de Operação** (ISA CTEEP + ONS, P&D ANEEL) — referência de integração entre centros de operação; o conector replica o conceito: captura imediata → validação → escrow.
- **ANEEL/RAP** — intervenções na faixa seguem regime de autorização.

## Regra do cruzador

1. Interseção vala × faixa de servidão ⇒ `blocker` (retrabalhar traçado ou pedir autorização formal ao agente).
2. Escavação a menos de `1 × altura da torre` de fundação ⇒ `critical` (risco de influência na fundação).
3. Todo trabalho sob linha energizada: NR-10 + instruções do ONS; no escrow, evento `trabalho_sob_LT` com ART e PT (Permissão de Trabalho) anexados.
