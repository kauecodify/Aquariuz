# AQUARIUZ WHITELABEL — Arquitetura Multi-Concessionária

Camada de marca branca (whitelabel) e integração por codificação de cada empresa/órgão. Estrutura inspirada no padrão de parceiros do ecossistema LOWDATAESC (`whitelabels/` do repo `kauecodify/LOWDATAESC`): **registro declarativo + porta hexagonal + status de homologação**.

## Estrutura

```text
whitelabel/
├── core/                  # engine da marca branca (frontend config-driven)
│   ├── index.html         # carrega ?brand=<slug> e aplica o tema
│   ├── core.css           # tokens CSS variáveis (--brand-primary, etc.)
│   └── whitelabel.js      # loader de brand.config.json + render
├── daee/                  # Agência de Águas do Estado de SP (SP Águas)
├── enel/                  # Enel Distribuição São Paulo (ex-Eletropaulo)
├── eletropaulo/           # Eletropaulo (legado — as-builts históricos)
├── isa-energia/           # ISA Energia / ISA CTEEP (transmissão)
└── axia/                  # Axia Energia (ex-EDP São Paulo)
```

Cada pasta de empresa contém:

| Arquivo | Conteúdo |
| :--- | :--- |
| `brand.config.json` | Tema, nome, contatos, datasets e documentos técnicos da empresa |
| `codigos.md` | A **codificação que a empresa utiliza** (normas, códigos de ativo, sistemas) |
| `*-adapter.js` | Adaptador (porta hexagonal): `normalize()`, `validate()`, `toEscrow()` |

## Porta hexagonal (contrato único)

Todo adaptador implementa a interface `IUtilityAdapter` (5 métodos):

| Método | Função |
| :--- | :--- |
| `authenticate()` | Credencial declarada (API key / mTLS / arquivo público) — `sandbox` até homologação |
| `ingestBatch(features)` | Captação imediata de ativos de água ou energia (GeoJSON-like) |
| `validateRecord(rec)` | Verifica completude de código de ativo + geolocalização |
| `toEscrow(rec)` | Serializa registro para o banco escrow (`database/escrow-db.js`, padrão TCU) |
| `describeCapabilities()` | Metadados do conector (sistemas, normas, frequência) |

## Status de homologação

Todos os conectores nascem em `status: "sandbox"` (dados sintéticos/determinísticos). Tráfego real só após `status: "homologated"` no `brand.config.json`.

## Frontend

```bash
# servindo a raiz do repo:
python3 -m http.server 8080
# marcas:
open http://localhost:8080/whitelabel/core/index.html?brand=daee
open http://localhost:8080/whitelabel/core/index.html?brand=enel
open http://localhost:8080/whitelabel/core/index.html?brand=axia
```

## Módulos acoplados

- `../ai-cross/` — captura imediata e cruzamento água × energia (evita erros de engenharia) + calculadoras.
- `../database/` — banco escrow WORM acoplado ao padrão do módulo TCU do LOWDATAESC (hash encadeado SHA-256, invariantes de tolerância zero, retenção 10 anos, export XML padrão TCU).
- `../daee-sp-aguas/` — pacote hídrico: manual técnico de instalação nas vias + sistemas da DAEE.
