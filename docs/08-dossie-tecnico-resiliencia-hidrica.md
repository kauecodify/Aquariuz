# DOSSIÊ TÉCNICO — POR QUE USAR O SISTEMA AQUARIUZ/ALCHEMY EM ENCHENTES E CHUVAS

> Documento de justificativa de engenharia para aprovação técnica junto a prefeituras, concessionárias e defesa civil. Demonstra, com base em normas e mecanismos de falha, por que o sistema subterrâneo vedado supera a rede aérea convencional em cenários de chuva intensa, alagamento e vendaval.

## 1. O Problema: como a chuva e o vento derrubam a rede atual

| Agente climático | Modo de falha da rede aérea | Consequência |
| :--- | :--- | :--- |
| Vendaval (> 60 km/h) | Balanço de postes, tensão excessiva em vãos, queda de árvores sobre fios | Rompimento de cabos e queda de postes — dias de reparo |
| Chuva intensa / enxurrada | Empuxo e arrasto sobre fios em vãos longos, infiltração em caixas de emenda aéreas | Emendas alagadas, atenuação progressiva, falha intermitente |
| Alagamento (0,5–2 m) | Caixas de derivação aéreas/subterrâneas não seladas absorvem água por capilaridade | Corrosão de conectores, perda total do elo |
| Raio / surto | Indução eletromagnética em cabos metálicos aéreos | Queima de equipamentos ativos |
| Ciclo úmido-seco | Fotodegradação UV + hidrólise de capas aéreas | Vida útil de 5–8 anos, descarte contínuo |

**Dados do cenário piloto:** disponibilidade aérea medida de 99,2% (≈ 70 h/ano fora do ar), com 11% de queda de cabos em eventos de temporal — o sistema Aquariuz alvo é 99,999% (≤ 5,26 min/ano).

## 2. Por que o sistema resiste: barreiras de defesa em camadas

O produto é projetado assumindo que **o duto vai trabalhar submerso** (lençol a 1,2 m no período chuvoso). Cada camada ataca um mecanismo de falha distinto:

| Camada | Mecanismo de defesa | Evidência/norma |
| :--- | :--- | :--- |
| **1. Cabo padrão subaquático** | Armadura SWA/fita corrugada (esmagamento ≥ 4.000 N/100 mm), dupla capa PEAD virgem aditivado (UV, hidrocarbonetos, roedores) | ABNT NBR 14565, IEC 60811 |
| **2. Bloqueio de água longitudinal** | Núcleo totalmente seco: gel tixotrópico nos tubos loose + fitas/fios hidroexpansíveis que incham e estrangulam qualquer frente de água | IEC 60794-1-22 (F5B — penetração de água) |
| **3. Pressão hidrostática** | Operação contínua submersa até 5 bar (coluna d'água de 50 m) — enchente urbana de 2 m exerce apenas 0,2 bar, ordens de magnitude abaixo do limite | Ensaio hidrostático contínuo |
| **4. Vedação de caixas (placa polimérica)** | PEAD 20 mm + núcleo EPDM comprimido por prisioneiros AISI 316L com torque controlado; duct plugs + espuma PU hidroexpansível no espaço anelar | IP68; teste pneumático 0,5 bar/15 min |
| **5. Gabinetes ("postes internos")** | IP68 (imersão 2 m/72 h), IK10, gaxeta EPDM em canaleta dupla, válvula ePTFE anti-condensação | Certificação de tipo |
| **6. Isolamento elétrico** | Estrutura dielétrica/aramida + aterramento da armadura (R ≤ 5 Ω) elimina propagação de surto e indução de raios | NR-10 |
| **7. Recomposição impermeável** | Capa de concreto CSA/EVA com retração < 0,02% — junta monolítica evita que a enxurrada infiltre pela trincheira | docs/04 |

**Princípio de projeto:** nenhum ponto do sistema depende de "não molhar". O sistema pressupõe que vai molhar — e continua operando.

## 3. Cenários de enchente: comportamento esperado

| Cenário | Profundidade | Comportamento do sistema |
| :--- | :---: | :--- |
| Enxurrada superficial de calçada | 0–0,3 m | Sem impacto: recobrimento ≥ 30 cm, capa impermeável, junta monolítica |
| Alagamento de rua | 0,3–1,2 m | Sem impacto: cabos e vedações projetados para 5 bar; pressão aplicada ≈ 0,12 bar |
| Alagamento severo / rio transbordado | 1,2–2 m | Sem impacto elétrico nem óptico; sensores de umidade nos gabinetes confirmam estanqueidade (IP68 validado a 2 m/72 h) |
| Lençol freático permanente | — | Modo de operação nominal do cabo subaquático; bloqueio longitudinal impede migração de água para as emendas |
| Retorno de água pela entrada predial | — | Eliminado pela perfuração inclinada a 5° + bucha EPDM |

## 4. Comparativo objetivo: aérea × Aquariuz subterrâneo

| Indicador | Rede aérea | Aquariuz subterrâneo |
| :--- | :--- | :--- |
| Disponibilidade típica | 99,2% (≈ 70 h/ano fora) | 99,999% (≤ 5,26 min/ano) |
| Tempo médio de reparo (MTTR) | 12–72 h (depende de poste/energia) | 2–8 h (localização exata via OTDR/as-built) |
| Falha em vendaval | Alta (postes, árvores, balanço) | Praticamente nula (nada exposto) |
| Falha em alagamento | Alta (emendas não seladas) | Projetada para operar submersa (5 bar) |
| Vida útil | 5–8 anos (UV + hidrólise) | > 30 anos |
| Poluição visual / risco à população | Presente (fios partidos, postes caídos) | Nula |
| Interdição para manutenção rotineira | Frequentes (com caminhão, faixa) | Raras (acesso por pedestal em minutos) |
| Custo por evento climático severo | Alto e recorrente | Evitado (dano físico quase impossível) |

## 5. Ensaios e evidências de aceite (rastreabilidade)

Cada lote/obra entrega laudo dos seguintes ensaios — é isso que o comitente audita:

1. **Penetração de água** (IEC 60794-1-22 F5B) no cabo troncal e distribuição.
2. **Esmagamento** ≥ 4.000 N/100 mm (NBR 14565).
3. **Estanqueidade pneumática** de 100% das vedações instaladas: 0,5 bar/15 min, queda nula.
4. **Imersão de validação**: câmara crítica inundada 72 h com datalogger de umidade — leitura interna nula.
5. **Comutação sob falha**: corte programado do anel → ERPS < 50 ms.
6. **OTDR bidirecional** 1310/1550/1625 nm georreferenciado, 100% dos elos.
7. **Recuperação mecânica da capa**: dupla capa PEAD após instalação (inspeção visual + continuidade da armadura aterrada).

## 6. Conclusão técnica

O conjunto (cabo padrão subaquático + vedação polimérica IP68 + microtrincheira selada + recomposição monolítica) transfere a infraestrutura de comunicação do **meio mais agressivo possível** — suspensão no ar, exposta a vento, chuva, sol e queda de objetos — para o **meio mais estável possível**: solo compactado, temperatura constante, zero UV, zero vento, com proteção projetada justamente para o único risco restante (água), tratado por cinco barreiras independentes. Em enchentes e chuvas severas, a rede não apenas sobrevive: continua em operação nominal, comprovado por ensaio, e é auditável elo a elo.
