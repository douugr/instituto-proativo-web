<!--
Sync Impact Report
- Versão: 1.2.0 → 1.2.1 — Princípio II: exceção para páginas de envio controlado (noindex, fora do sitemap)
- Anterior: 1.1.0 → 1.2.0 — Restrições técnicas: fontes servidas pelo próprio site (antes Google Fonts)
- Anterior: 1.0.0 → 1.1.0 — Restrições técnicas: Bootstrap servido pelo próprio site (antes CDN) e fontes sem bloquear a renderização
- Anterior: (template) → 1.0.0 — primeira ratificação
- Princípios definidos: I. Simplicidade; II. Três idiomas sempre juntos; III. Acessibilidade e mobile-first;
  IV. Privacidade (LGPD); V. Desempenho; VI. Conteúdo fiel e sem cotas; VII. Publicação segura
- Seções adicionadas: Restrições técnicas; Fluxo de trabalho; Governança
- Templates: plan-template.md (Constitution Check lê este arquivo — sem mudança necessária);
  spec-template.md e tasks-template.md — sem mudança necessária
- Pendências: nenhuma
-->

# Constituição do site do Instituto Pró-Ativo

Princípios que valem para qualquer mudança no site institucional do Instituto Pró-Ativo e do Projeto Jiu-Jitsu Para Todos (`site/`). Detalhes operacionais ficam no [AGENTS.md](../../AGENTS.md) e no [README.md](../../README.md).

## Princípios

### I. Simplicidade

O site é HTML + CSS + Bootstrap, publicado como arquivos estáticos, **sem etapa de build, sem framework JavaScript e sem backend**. O JavaScript é opcional: todo conteúdo e todo link MUST funcionar com JavaScript desativado. Qualquer nova dependência, ferramenta de build ou serviço externo MUST ser justificada no plano da feature (Complexity Tracking).

*Por quê*: o site é mantido por voluntários e precisa continuar editável e publicável sem conhecimento especializado.

### II. Três idiomas sempre juntos (NÃO NEGOCIÁVEL)

O site existe em português (`site/index.html`, fonte), inglês (`site/en/`) e espanhol da América Latina (`site/es/`). Toda alteração de conteúdo ou estrutura MUST ser aplicada nas três versões **no mesmo PR**, seguindo o glossário do AGENTS.md. Páginas novas MUST nascer nos três idiomas, com `hreflang` e entrada no `sitemap.xml`. Exceção: páginas de **envio controlado** (ex.: `/despedida-2026/`) nascem nos três idiomas, mas ficam com `noindex`, fora do `sitemap.xml` e sem link no site principal. O `check-i18n.py` MUST passar.

*Por quê*: uma versão desatualizada passa informação errada a apoiadores e parceiros de fora do Brasil.

### III. Acessibilidade e mobile-first

O site MUST atender à WCAG 2.1 AA (contraste, `alt` descritivo, foco visível, navegação por teclado, hierarquia de títulos) e funcionar sem rolagem horizontal a partir de 320 px. Toda imagem MUST ter `width`, `height` e `alt` (ou `alt=""` se decorativa) nos três idiomas.

*Por quê*: o público chega principalmente pelo celular (QR code no panfleto, Instagram) e inclui famílias de crianças atípicas.

### IV. Privacidade (LGPD)

O site MUST NOT criar cookies, ter formulários ou armazenar dados pessoais de visitantes. Estatísticas só agregadas e sem cookies (GoatCounter). Telefones pessoais da equipe MUST NOT aparecer; o único telefone de atendimento é o do instituto.

*Por quê*: dispensa aviso de cookies e tratamento de dados pessoais, e protege a equipe.

### V. Desempenho

Primeira dobra legível em ≤ 3 s em 4G, Lighthouse mobile Performance ≥ 90 (demais categorias ≥ 95) e ≤ 1,5 MB no primeiro carregamento. Fotos MUST ter versões `.webp` e `.jpg` em tamanhos responsivos (`srcset`/`sizes`) e `loading="lazy"` fora da primeira dobra.

*Por quê*: boa parte do público usa celulares simples e plano de dados limitado.

### VI. Conteúdo fiel e sem cotas

Textos, números de impacto e fotos MUST vir dos materiais oficiais do instituto ou de pedido explícito dele; números divergentes MUST ser resolvidos com o instituto antes de publicar (fonte em `data-model.md`). As cotas de patrocínio (níveis e valores) MUST NOT aparecer no site até decisão contrária registrada em spec (FR-019) — o CI bloqueia. Fotos de crianças só com autorização de uso de imagem dos responsáveis, com origem registrada em `design-sources/README.md`.

*Por quê*: credibilidade é o principal ativo de uma OSC.

### VII. Publicação segura

Só a pasta `site/` vai ao ar. Toda mudança passa por branch `NNN-descricao` e Pull Request para `main`; o CI (html-validate, check-i18n, lychee, bloqueio de cotas) MUST passar antes do merge, e o merge publica no GitHub Pages com HTTPS obrigatório.

*Por quê*: o merge é a publicação; não existe ambiente intermediário.

## Restrições técnicas

- Bootstrap 5.3.8 servido pelo próprio site, em `site/vendor/bootstrap-5.3.8/` (cópia sem alterações da distribuição oficial, com a licença MIT): evita uma conexão extra que atrasava a primeira exibição no celular. Para atualizar, trocar a pasta inteira por uma nova versão e ajustar os caminhos nas páginas.
- Fontes Barlow / Barlow Semi Condensed servidas pelo próprio site (`site/fonts/`, WOFF2 só com os caracteres latinos, licença SIL OFL em `fonts/OFL.txt`), declaradas no início do `styles.css` com `font-display: swap`; as duas da primeira tela têm `<link rel="preload">`. Sem Google Fonts: nenhuma requisição a terceiros para exibir a página.
- Ícones: Bootstrap Icons embutidos como `<symbol>` SVG no início do `<body>` (sem fonte de ícones nem CSS externo), usados com `<svg class="bi" aria-hidden="true"><use href="#i-nome"></use></svg>`.
- Identidade visual centralizada em `site/css/styles.css` (variáveis `--pa-*` e sobrescritas `--bs-*`).
- Hospedagem GitHub Pages, domínio `institutoproativo.com.br` (DNS no Registro.br).
- Navegadores-alvo: duas últimas versões de Chrome, Safari iOS, Firefox, Edge e Samsung Internet.

## Fluxo de trabalho

1. Mudanças maiores (nova seção, nova página, novo serviço) começam como feature do Spec Kit em `specs/NNN-*/`; ajustes pequenos de texto ou foto podem ir direto em PR.
2. Antes do PR: `npx --yes html-validate@9 "site/**/*.html"` e `python3 .github/scripts/check-i18n.py`.
3. Depois do merge: conferir a página publicada nos três idiomas.

## Governança

Esta constituição prevalece sobre outras práticas do repositório. O "Constitution Check" de cada plano MUST verificar os princípios acima; violações só com justificativa no Complexity Tracking. Emendas são feitas por PR que altere este arquivo, com nova versão semântica (MAJOR: remove ou redefine princípio; MINOR: novo princípio ou seção; PATCH: redação) e atualização do Sync Impact Report.

**Version**: 1.2.1 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
