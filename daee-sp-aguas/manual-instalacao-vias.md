# MANUAL TÉCNICO DE INSTALAÇÃO NAS VIAS — ROTINA ALINHADA À DAEE/SP ÁGUAS

> Complementa `docs/03` (manual última milha) com as **exigências hídricas** para obras em vias com interferência de drenagem, lençol freático, córregos e poços — cenário típico do piloto (lençol a 1,2–2,0 m no período chuvoso).

## 1. Classificação da via quanto ao risco hídrico (pré-obras)

| Classe | Situação | Exigência DAEE |
| :--- | :--- | :--- |
| **V-0** | Via seca, sem drenagem pluvial ativa, lençol > 2,5 m | Nenhuma interferência: seguir docs/03 |
| **V-1** | Galeria de drenagem pluvial cruzando a vala | Cruze perpendicular; afastamento vertical ≥ 0,25 m; manta/placa de proteção; registrar tipo e profundidade |
| **V-2** | Lençol freático ≤ 1,0 m da cota de fundo da vala | Rebaixamento temporário (bombeamento) sujeito a **cadastro/outorga (Portaria 1.634/2017)**; água de rebaixamento **não aproveitada** — lançamento em galeria com autorização |
| **V-3** | Vala a menos de 50 m de poço (CFO) | Raio sanitário: barreira mecânica dupla + registro no escrow + comunicação ao outorgado |
| **V-4** | Travessia de córrego/canal de domínio estadual | **Portaria 1.635/2017** (travessias subterrâneas — isenção com cadastro) ou outorga de interferência; travessia não destrutiva preferencial (furo direcionado) |

## 2. Rotina de campo por trecho de 100 m

1. **Captura imediata (antes da serra):** executar `node ../../ai-cross/water-energy-cross.js --trecho <id>` com os dados DAEE + BDGD do trecho. Sem achado `blocker`, seguir.
2. **Abertura:** serra diamantada refrigerada a água (12 × 40 cm). A água de corte é retida com bag wall/saca-água — **nunca** lançada em córrego sem tratamento.
3. **Lençol freático:** se afloramento durante a escavação: pausar, medir cota, registrar no escrow (`evento: afloramento`), instalar bombeamento com medidor e seguir V-2.
4. **Galerias (V-1):** cruzamento perpendicular com colchão de areia mantido; placa polimérica sobre a galeria como amortecimento; nunca ancorar a vala na estrutura da galeria.
5. **Poços (V-3):** distância medida por GPS + confirida em campo; se < 50 m, notificar outorgado (contato do CFO) e instalar barreira dupla.
6. **Travessias (V-4):** furo direcionado ≥ 1,5 m abaixo do álveo; tubo de proteção com extravasão selada (EPDM); reateriação do leito.
7. **Reaterro e recomposição:** protocolo Alchemy (docs/04) — a capa impermeável também **reduz a infiltração de água pluvial** para o subsolo do trecho (benefício hídrico documentado).
8. **Fechamento do trecho:** `registro_trecho` no escrow com: classe hídrica, interferências achadas, fotos, cota do lençol, volume bombeado (m³), hash encadeado.

## 3. Checklists de conformidade hídrica

**Pré-obras**
- [ ] Consulta Painel de Outorgas / SIGAM para a UGRHI do trecho
- [ ] DVI/outorga/cadastro conforme classe (1.630–1.636/2017)
- [ ] Poços CFO num raio de 50 m identificados e notificados
- [ ] Ponto de lançamento de água de rebaixamento autorizado

**Durante a obra**
- [ ] Água de corte retida (zero lançamento em corpo d'água)
- [ ] Afloramentos registrados com cota e hora
- [ ] Cruzamentos de galeria com placa de proteção e afastamento ≥ 0,25 m

**Pós-obras**
- [ ] Volume bombeado total (m³) reportado (cadastro 1.634)
- [ ] As-built das interferências hídricas georreferenciado
- [ ] Hash de fechamento do trecho no escrow (imutável, auditável 10 anos)
