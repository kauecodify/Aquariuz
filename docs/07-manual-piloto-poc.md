# MANUAL DE INSTALAÇÃO EM PROJETOS PILOTO (POC)

> **Objetivo:** padronizar a execução da primeira zona, validar as hipóteses de projeto em escala real e gerar o dossiê que autoriza a replicação municipal — sem retrabalho e sem interdição prolongada.

## 1. Princípios do Piloto

1. **Escala contida, engenharia completa:** o piloto usa exatamente os materiais e processos da rede definitiva. Nada de solução provisória — tudo permanece em produção.
2. **Anel fechado obrigatório:** concluído somente com a malha dupla ativa e comutação ERPS comprovada em < 50 ms. Meio anel não valida "nada cai".
3. **Gates de aceite sequenciais:** cada etapa só libera a seguinte mediante checklist assinado pelo engenheiro responsável (ART vinculada).

## 2. Seleção da Zona Piloto (Elegibilidade)

| Critério | Exigência mínima | Por quê |
| :--- | :--- | :--- |
| Extensão | 800 m – 1,5 km contínuos | Valida tração de cabo e 2+ câmaras |
| Ocupação mista | Residencial + comercial + 1 equipamento público | Testa perfis de tráfego e janelas de obra |
| Risco climático | Histórico de alagamento **ou** rede aérea degradada | Prova a resiliência onde ela importa |
| Solo | Sem rocha maciça superficial (verificar SPT) | Microtrincheira depende de corte a serra |
| Titularidade | Calçada sob gestão municipal simples | Alvará em ≤ 10 dias úteis |

## 3. Passo a Passo Operacional

**Fase 0 — Pré-obras (S-1 a S1)**
- [ ] ART de execução no CREA + alvará de intervenção em passeio público
- [ ] Varredura GPR + poços de verificação a cada 150 m
- [ ] Notificação porta a porta (cartão de obra com telefone do engenheiro de plantão)
- [ ] Passarela metálica acessível (NBR 9050), cones, fita zebrada e placa informativa

**Fase 1 — Trincheira e duto (S2–S3)**
- [ ] Corte 12 × 40 cm, serra refrigerada, 100 m/dia
- [ ] Colchão de areia (5 cm), assentamento de microdutos + troncal (raio 20×Ø dinâmico, tração via dinamômetro)
- [ ] Fita de advertência detectável a 15 cm
- [ ] Reaterro até −8 cm + capa CSA — liberação ao pedestre em 3 h

**Fase 2 — Vedação e pedestais**
- [ ] Placas PEAD/EPDM com torque controlado (AISI 316L)
- [ ] 12 pedestais IP68, aterramento R ≤ 5 Ω medido
- [ ] Estanqueidade: 0,5 bar / 15 min / queda nula

**Fase 3 — Drops residenciais**
- [ ] Duto corrugado 25 mm perpendicular; entrada a 5° selada com bucha EPDM
- [ ] PTO interna instalada e rotulada (endereço + porta do splitter)

**Fase 4 — Validação (gate final)**
- [ ] OTDR bidirecional 1310/1550/1625 nm em 100% dos elos, relatório georreferenciado
- [ ] Teste de sabotagem: corte programado de um ramo → < 50 ms, zero perda perceptível
- [ ] Imersão artificial da câmara crítica por 72 h → umidade interna nula (datalogger)
- [ ] Recomposição: esclerômetro ≥ 22 MPa, desnível ≤ 2 mm, 30 dias sem trinca

## 4. KPIs de Replicação

| KPI | Meta | Coleta |
| :--- | :--- | :--- |
| Disponibilidade (30 dias) | 100% no piloto | NMS/OLT log contínuo |
| Abertura + fechamento por 100 m | ≤ 1,5 dia útil | Diário de obra |
| Liberação da calçada | ≤ 3 h em 100% dos trechos | Fotografia + esclerômetro |
| Custo unitário real (R$/m) | Benchmark SINAPI da expansão | Planilha de campo |
| Reclamações | ≤ 2 por 100 m, resolvidas em 24 h | Canal de plantão |
| Perda óptica média | ≤ 0,35 dB/km efetivo | OTDR |
| Integridade da vedação | 0 falhas em 54 vedações | Teste pneumático |

## 5. Loop de Melhoria

Registro semanal padronizado: interferências não mapeadas, ajustes de tração/curvatura, comportamento do concreto rápido sob chuva e desvios de produtividade. O **dossiê final** (relatório + KPIs + as-built georreferenciado) substancia a expansão à prefeitura e a negociação de descomissionamento da rede aérea com a concessionária.

---

## Resumo executivo (pronto para prefeitura)

> A zona piloto do Bairro Centro (1,2 km, 180 residências) substituirá a rede aérea degradada por um anel óptico subterrâneo duplo padrão subaquático (99,999% de disponibilidade), vedado por placas poliméricas IP68, com reserva de microdutos para 6G, executada por microtrincheira de 12×40 cm com recomposição liberada em 3 horas (NBR 9050), sob NR-10/18/35 e alvará municipal, entregando em 6 semanas um dossiê mensurável (disponibilidade, custo R$/m, zero interdição prolongada) que habilita a replicação municipal e atende os ODS 9, 11, 13, 8 e 12.
