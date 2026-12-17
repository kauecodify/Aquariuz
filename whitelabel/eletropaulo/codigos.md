# CODIFICAÇÃO ELETROPAULO (LEGADO)

A Eletropaulo é a concessionária histórica da capital paulista, incorporada como **Enel Distribuição São Paulo**. Para obras em vias antigas, a camada legada é crítica: redes subterrâneas dos anos 1970–1990 frequentemente não constam na BDGD atual.

## Codificação mantida pelo conector

| Código | Origem | Tratamento |
| :--- | :--- | :--- |
| `E-XXXXX` (poste) | Eletropaulo, mantido pela Enel | Reconciliado com a BDGD anual |
| `SED-XXXXX` (subestação) | Eletropaulo | Idem |
| Plantas pré-2000 (papel/PDF) | Eletropaulo | Digitalizadas, georreferenciadas e marcadas `confianca: "baixa"` — **confirmação GPR obrigatória** (Fase 0 do piloto, docs/07) |

## Regra do cruzador

Achados legados de GPR (`confianca: "baixa"`) que não coincidem com a BDGD geram achado `critical` no cruzamento água×energia e são gravados imutavelmente no escrow com foto + profundidade + coordenada — insumo para o ofício de rebatimento à distribuidora.
