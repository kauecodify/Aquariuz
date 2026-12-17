# CENÁRIO REAL DE IMPLANTAÇÃO — ZONA PILOTO URBANA

## 1. Caracterização do Território Piloto

| Parâmetro | Valor do Cenário |
| :--- | :--- |
| Localização | Bairro Centro Expandido — cidade de médio porte (250–400 mil hab.), região Sudeste |
| Extensão piloto | 1,2 km lineares de calçada (8 quarteirões) + 480 m de via secundária |
| Atendimentos | 180 residências + 14 comércios + 2 equipamentos públicos (UBS e escola) |
| Lençol freático | 1,2–2,0 m no período chuvoso (out–mar) — duto trabalhará submerso |
| Histórico climático | 3 vendavais (> 70 km/h) e 2 alagamentos pontuais em 24 meses |
| Rede atual | Aérea em postes de concessão — 11% de queda de cabos em temporais |
| Disponibilidade atual | 99,2% (≈ 70 h indisponíveis/ano) |
| Disponibilidade-alvo | 99,999% (≤ 5,26 min/ano) |

## 2. Quantitativos Executivos (BoQ resumido — 1,2 km)

| Item | Especificação | Quantidade |
| :--- | :--- | :---: |
| Cabo troncal anel A/B | FO 48F G.654.E blindado SWA, capa dupla PEAD | 2 × 1.300 m |
| Cabo distribuição | FO 24F G.652.D, armadura dielétrica + gel | 1.500 m |
| Microdutos (reserva 6G) | Feixe 7×14/10 mm PEAD siliconado | 1.250 m |
| Drop óptico enterrado | Flat 2F/4F blindado + duto corrugado 25 mm | 190 derivações |
| Pedestais técnicos | SMC/alumínio naval, IP68, IK10, 24F | 12 un |
| Câmaras de emenda | Concreto pré-moldado + placa polimérica | 6 un |
| Caixas de passagem | PEAD 40×40 cm + placa polimérica | 36 un |
| Placas poliméricas | PEAD 20 mm + EPDM Shore A 50–60 | 54 un |
| Microtrincheira | 12 × 40 cm, serra diamantada refrigerada | 1.250 m |
| Recomposição expressa | Concreto CSA ternário (≥ 22 MPa @ 3 h) | 6,5 m³ |

## 3. Link Budget de Referência (Aceite do Anel)

| Trecho | Atenuação admitida |
| :--- | :---: |
| OLT → pedestal mais distante (1,9 km via anel) | ≤ 0,60 dB |
| Emendas fusionadas (24 un) | ≤ 0,05 dB cada |
| Conectores APC (18 un) | ≤ 0,25 dB cada |
| Splitter 1:8 (por residência) | 10,5 dB |
| **Total até a PTO residencial** | **≤ 22 dB** (margem ≥ 4 dB sobre ONT Classe B+) |

## 4. Cronograma da Zona Piloto

| Semana | Frente | Entregável |
| :---: | :--- | :--- |
| S1 | Licenciamento, ART/CREA, GPR, as-built das concessionárias | Alvará de vala + mapa de interferências |
| S2 | Frente A (400 m): microtrincheira + dutos + placas + recomposição 3 h | Troncal lado ímpar |
| S3 | Frente B (400 m): idem, lado par — **fechamento do anel físico** | Dupla rota ativa, ERPS validado |
| S4 | Derivações residenciais + PTOs | 90 residências ativas |
| S5 | OTDR bidirecional, estanqueidade, comutação < 50 ms simulada | Termo de aceite técnico |
| S6 | Ativação comercial + coleta de KPIs | Relatório de replicação |
