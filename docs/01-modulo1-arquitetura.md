# MÓDULO 1 — ARQUITETURA DA INFRAESTRUTURA DE COMUNICAÇÃO ("NADA CAI" & 6G-READY)

## 1.1. Topologia de Rede Resiliente (Disponibilidade 99,999%)

Disponibilidade de 99,999% admite no máximo **5,26 minutos de indisponibilidade por ano**. Para atingi-la, a arquitetura abandona a árvore radial simples e adota **Anel Óptico Duplo (Dual-Ring) + Malha Parcial (Partial Mesh)** no nível de distribuição:

| Princípio | Implementação |
| :--- | :--- |
| Dupla abordagem física (Diverse Routing) | Cada pedestal técnico e câmara subterrânea recebe dois caminhos ópticos fisicamente independentes (lado ímpar/par da via), impedindo que uma retroescavadeira ou rompimento pontual isole o quarteirão |
| Proteção automática | Comutação APS em camada física/enlace em **< 50 ms** (ITU-T G.8032 ERPS) em caso de atenuação abrupta ou ruptura |
| Energia resiliente | Transformadores em pedestais herméticos (IK10, IP68) com bancos de baterias LFP — 72 h de autonomia nos nós ativos de agregação |
| Monitoramento | Fibra de monitoramento dedicada em 1625 nm + sensores de umidade nos gabinetes integrados ao NMS |

## 1.2. Especificação de Cabos (Padrão Subaquático/Subterrâneo Alagável)

| Parâmetro | Especificação Exigida | Norma / Referência |
| :--- | :--- | :--- |
| Tipo de fibra | Monomodo Ultra-Low Loss (ULL) | ITU-T G.654.E (backbone) / G.652.D (acesso) |
| Atenuação máxima | ≤ 0,17 dB/km @ 1550 nm (G.654.E) | ITU-T / ANATEL |
| Bloqueio de umidade | Núcleo totalmente seco com fitas/fios hidroexpansíveis + gel tixotrópico nos tubos loose | IEC 60794-1-22 (Método F5B — penetração de água) |
| Blindagem mecânica | Armadura dupla de fios de aço galvanizado (SWA) ou fita de aço corrugado + camada dielétrica em aramida | ABNT NBR 14565 (esmagamento ≥ 4.000 N/100 mm) |
| Capa externa | Dupla capa em PEAD virgem, aditivado contra UV, hidrocarbonetos e roedores | ASTM D1248 / IEC 60811 |
| Pressão hidrostática | Operação contínua submersa até coluna d'água de 50 m (5 bar) | Ensaio hidrostático contínuo |

## 1.3. Preparação para 6G (Backhaul/Fronthaul & Sub-THz)

- **Reserva de microdutos:** feixes de 7×14/10 mm ou 12×12/8 mm em PEAD siliconado, com **40% dos microdutos vazios** para futura insuflação de fibra sem nova abertura de vala.
- **Fronthaul eRPI/O-RAN:** 12 a 24 fibras dedicadas por pedestal de calçada, suportando enlaces de latência determinística (< 100 µs) para antenas Massive MIMO e transceptores 6G (ondas milimétricas e sub-THz, 100–300 GHz) em mobiliário urbano e fachadas.
- **Câmara técnica 6G-ready:** todo pedestal prevê espaço e barralemento para rádios mmWave futuros, com aterramento ≤ 5 Ω já implantado.
