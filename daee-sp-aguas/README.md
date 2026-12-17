# DAEE — SP ÁGUAS · AGÊNCIA DE ÁGUAS DO ESTADO DE SÃO PAULO

Pacote hídrico do projeto Aquariuz: tudo que a obra precisa cumprir e integrar com a autarquia que outorga e fiscaliza os recursos hídricos paulistas.

| Arquivo | Conteúdo |
| :--- | :--- |
| [manual-instalacao-vias.md](manual-instalacao-vias.md) | **Manual técnico de instalação nas vias** (rotina de campo alinhada à DAEE: drenagem, lençol freático, travessias, bombeamento) |
| [sistemas-daee.md](sistemas-daee.md) | Sistemas e codificação usados pela agência (outorga eletrônica, SIGAM, CFO, portarias) |
| Conector | `whitelabel/daee/daee-adapter.js` (porta hexagonal + validação CFO/UGRHI) |

## Por que uma pasta própria

A DAEE/SP Águas é o **órgão outorgante** do lado água: nenhum corte em via com interferência hídrica (galeria, córrego, lençol freático, poço) começa sem:
1. Verificação de outorga/cadastro (DVI, Portarias 1.630–1.636/2017);
2. Captura imediata dos ativos hídricos do trecho (CFO, UGRHI, profundidade do lençol);
3. Cruzamento com a camada elétrica (`ai-cross/`) para eliminar conflitos **antes** da serra ligar;
4. Registro imutável no escrow (`database/`, padrão TCU do LOWDATAESC).
