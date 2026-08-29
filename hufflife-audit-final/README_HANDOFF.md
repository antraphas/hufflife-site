# Handoff de auditoria — Huff Life

## Objetivo

Este pacote registra uma auditoria pública autorizada de `https://hufflife.com.br/` para apoiar a reconstrução do site com nova tecnologia e novo visual. O conteúdo textual, a estrutura de páginas e as referências de imagens foram preservados como evidência rastreável; a auditoria não concede, por si só, licença de republicação de marcas, textos ou imagens.

## Escopo e método

A coleta foi limitada ao host `hufflife.com.br`, sem autenticação, sem envio de formulários e respeitando `robots.txt`. Foram configurados no máximo 50 páginas, profundidade máxima 6, timeout de 8 segundos, limite de 150 assets e salvamento do HTML bruto. O sitemap foi consultado e informou 726 registros no `page-sitemap.xml`; o crawler encontrou 72 URLs no universo efetivamente processado, incluindo páginas HTML e referências de mídia.

## Cobertura observada

Foram auditadas 12 páginas HTML com HTTP 200: a home; páginas de unidades em Viamão, Novo Hamburgo, Zona Norte de Porto Alegre, Teresópolis, Zona Sul de Porto Alegre e Canoas; páginas de contato dessas unidades; Política de Privacidade; e Atendimento LGPD. Também foram identificadas 60 respostas não HTML, principalmente imagens e recursos públicos.

| Grupo | Rotas principais observadas |
| --- | --- |
| Institucional | `/`, `/politica-de-privacidade`, `/atendimento-lgpd` |
| Unidades | `/viamao-rs`, `/novo-hamburgo-rs`, `/porto-alegre-zona-norte`, `/porto-alegre-teresopolis`, `/poa-barra-shopping-sul`, `/canoas-rs` |
| Contatos | `/porto-alegre-zona-norte/contatos`, `/poa-barra-shopping-sul/contatos`, `/canoas-rs/contatos` |

## Conteúdo e componentes para reconstrução

Os arquivos em `pages/` preservam título, descrição quando disponível, headings, texto visível, CTAs, links, formulários não enviados, scripts, estilos e referências de assets por URL de origem. A home apresenta o posicionamento de clínica de estética e emagrecimento e referências a tratamentos como criolipólise, preenchimentos, harmonização facial, toxina botulínica, bioestimuladores e Ultrformer; esses termos devem ser tratados como conteúdo observado e revisados editorialmente antes da publicação.

A estrutura de implementação recomendada é separar componentes reutilizáveis de cabeçalho e navegação, hero/banner, blocos de tratamentos, cartões de unidades, CTAs de contato/WhatsApp, rodapé, páginas legais e templates de unidade/contato. A aparência do novo modelo deve ser reinterpretada; as conclusões sobre layout são inferências de reconstrução, não requisitos diretamente medidos.

## Assets visuais

O inventário final contém 82 referências deduplicadas de assets, com origem, tipo, página de referência e contexto (incluindo `alt` quando encontrado) em `assets/index.json`. Durante tentativas conservadoras de download, 66 arquivos de imagem foram baixados parcialmente a partir da home e preservados em `assets/files_partial/` para conferência; eles não devem ser publicados automaticamente. A execução final priorizou cobertura textual/estrutural e, portanto, registra os 82 assets como `not_requested` no índice final. As URLs originais continuam disponíveis no inventário para download controlado posterior, se necessário.

## Pendências e validações

O sitemap disponibilizou 726 registros, enquanto 72 URLs foram efetivamente descobertas no limite e escopo desta execução; portanto, o pacote não deve ser descrito como inventário exaustivo do sitemap. Recomenda-se uma segunda rodada segmentada por lotes de sitemap para processar os registros restantes, especialmente páginas de serviço, posts e imagens não alcançados nesta rodada. Também é recomendável inspeção visual autorizada em desktop e mobile para confirmar estados responsivos, menus, carrosséis, interações e conteúdo carregado por scripts.

Antes de publicar a reconstrução, revisar direitos e créditos de imagens, fontes, logos e textos; remover metadados sensíveis; reescrever ou aprovar conteúdo editorial; validar SEO, acessibilidade, contraste, texto alternativo, links de WhatsApp e formulários; e comparar cada rota nova com as evidências originais em diferentes larguras de viewport.

## Arquivos principais

| Arquivo | Uso |
| --- | --- |
| `audit_report.md` | Resumo da execução e contagens. |
| `coverage.json` | Universo de URLs, origem da descoberta e status. |
| `pages.jsonl` | Registros estruturados por página auditada. |
| `pages/` | Markdown legível por página. |
| `raw/` | HTML bruto preservado como evidência. |
| `assets/index.json` | Inventário deduplicado de imagens e referências. |
| `assets/files_partial/` | Imagens públicas baixadas na tentativa parcial, para conferência. |
| `run_config.json` | Parâmetros efetivamente usados. |

## Registro de decisões

| Item observado | Evidência | Decisão de recriação | Certeza |
| --- | --- | --- | --- |
| O site atende estética e emagrecimento | `pages/` e títulos em `pages.jsonl` | Preservar como proposta de valor, com revisão editorial | Observado |
| Existem páginas por unidade/região | `coverage.json` | Criar template parametrizado de unidade | Observado |
| Há CTAs de contato e WhatsApp | Markdown por página e `pages.jsonl` | Centralizar em componente de conversão | Observado |
| Há muitos assets lazy-load e referências CSS | `assets/index.json` e páginas | Criar pipeline de mídia com aprovação/licença | Observado |
| O novo visual deve ser diferente | Solicitação do usuário | Redesign visual independente, mantendo contexto aprovado | A confirmar |
| Comportamentos após interação | Não submetidos nem simulados | Validar em inspeção visual/browser autorizada | A confirmar |

## Referências

[1]: https://hufflife.com.br/ — Site auditado.
[2]: https://hufflife.com.br/robots.txt — Política pública de rastreamento consultada.
[3]: https://hufflife.com.br/sitemap_index.xml — Índice de sitemap consultado.
[4]: https://hufflife.com.br/page-sitemap.xml — Sitemap de páginas/recursos consultado.
