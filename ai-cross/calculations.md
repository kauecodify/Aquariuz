# COMO CALCULAR — Fórmulas de Engenharia do AI-CROSS

Todas implementadas em `water-energy-cross.js` e auditáveis. Exemplos com os valores do cenário piloto (docs/06).

## 1. Afastamentos (NBR 15975 + normas das concessionárias)

Regra: **distância geodésica medida < afastamento mínimo ⇒ violação**.

| Par | Afastamento mínimo | Severidade |
| :--- | :--- | :--- |
| Vala × gás | 0,30 m horizontal / 0,20 m vertical | blocker |
| Vala × água/esgoto | 0,25 m horizontal | critical |
| Vala × energia distribuição (Enel/Eletropaulo/Axia) | 0,30 m + barreira mecânica em cruzamento | blocker |
| Vala × faixa de servidão de transmissão (ISA) | proibida interseção | blocker |
| Vala × poço CFO (DAEE) | 50 m (raio sanitário) | critical |
| Vala × galeria de drenagem | 0,25 m vertical + placa de proteção | warning |

**Distância geodésica (haversine):**
```
a = sin²(Δφ/2) + cos φ₁ · cos φ₂ · sin²(Δλ/2)
d = 2 · R · asin(√a)        R = 6.371.008,8 m
```

**Exemplo do demo:** poço CFO-01847 em (−23,5509, −46,6331) vs. trecho (−23,5505, −46,6333) → d = 48,93 m < 50 m ⇒ `critical` (barreira dupla + notificação do outorgado).

## 2. Pressão hidrostática (fundação da vala alagada)

```
p = ρ · g · h          ρ = 1000 kg/m³, g = 9,80665 m/s²
```
- Vala a 0,40 m com lençol aflorando: p = 1000 × 9,80665 × 0,40 ≈ **3.923 Pa = 0,039 bar**
- Alagamento urbano de 2 m sobre o duto: **0,196 bar**
- Cabo padrão subaquático suporta **5 bar** → margem ≈ 25× (docs/08). Saída: `caboSuporta5Bar: true`.

## 3. Recobrimento da vala

```
recobrimento = profundidadeVala − Øduto   ≥  0,30 m
```
Piloto: 0,40 − 0,05 = 0,35 m ≥ 0,30 ⇒ OK.

## 4. Link budget óptico (aceite do anel)

```
Total [dB] = km × dB/km + emendas × 0,05 + conectores × 0,25 + splitter
Limite PTO: 22 dB
```
Piloto (1,9 km @ 0,35 dB/km, 24 emendas, 18 conectores, splitter 10,5 dB):
`1,9×0,35 + 24×0,05 + 18×0,25 + 10,5 = 16,87 dB ≤ 22 dB ⇒ OK` (margem 5,13 dB).

## 5. Liberação ao tráfego (Alchemy, docs/04)

```
libera ⇔ f_c,3h ≥ 22 MPa   (NBR 5739, esclerômetro em campo)
```

## 6. Raio de curvatura e tração do cabo

```
R_dinâmico ≥ 20 × Øcabo      R_estático ≥ 10 × Øcabo
T_instalação ≤ T_max (dado do fabricante) — medida: dinamômetro + destorcedor
```
Ex.: cabo Ø 18 mm ⇒ R_dinâmico ≥ 0,36 m; R_estático ≥ 0,18 m.

## 7. Severidade (gate de liberação)

```
rank: ok(0) < warning(1) < critical(2) < blocker(3)
liberaParaCorte ⇔ worstSeverity ≠ blocker
```

## 8. Imutabilidade (hash encadeado — padrão TCU)

```
hash_n = SHA-256( JSON({trechoId, capturedAt, findings, calculations, previousHash}) )
```
Cada snapshot carrega o `previousHash` do anterior: cadeia WORM — alteração retroativa quebra a cadeia e é detectada por `escrowDb.verifyChain()`.
