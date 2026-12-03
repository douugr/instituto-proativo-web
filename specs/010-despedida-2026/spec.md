# Feature 010: Landing page da Despedida de Ano 2026

**Branch**: `010-despedida-2026` | **Criada**: 2026-12-02 | **Status**: publicada; revisada em 2026-12-02 (versão enxuta, ver abaixo)

**Base**: proposta de apoio "Despedida de Ano 2026" (PDF enviado pelo usuário, feita para a Coletto 3R Volkswagen) e um mockup visual de referência. As fotos vêm do próprio site e do PDF. O mockup usa pessoas e um mapa ilustrativos, que **não** são usados.

## Objetivo

Ter uma página para convidar pessoas para o evento de fim de ano do instituto (domingo, 13/12/2026, Chácara Vovô Codé, Ourinhos/SP). Ela também precisa apresentar a empresas a possibilidade de apoiar o evento.

## Decisões do usuário (2026-12-02)

| Tema | Decisão |
|---|---|
| Idiomas | PT, EN e ES, seguindo a regra do site (constituição, princípio II) |
| Público | Os dois: convite à comunidade e às famílias (confirmar presença) **e** seção para empresas apoiadoras ("Quero apoiar") |
| Valor da cota | **Não aparece.** A FR-019 continua valendo; valor e contrapartidas são tratados na conversa e na proposta |
| Divulgação | **Envio controlado**: sem link no site principal, fora do `sitemap.xml` e com `noindex` (não aparece em buscadores) |

## Requisitos

- **FR-01** A página fica em `/despedida-2026/`, com `/en/despedida-2026/` e `/es/despedida-2026/`, e tem seletor de idioma e `hreflang` entre as três.
- **FR-02** `<meta name="robots" content="noindex, nofollow">`. A página fica fora do `sitemap.xml` e o site principal não tem link para ela.
- **FR-03** Pré-visualização ao compartilhar no WhatsApp (Open Graph: título, descrição e foto). É o principal meio de divulgação.
- **FR-04** Conteúdo, tirado da proposta e escrito para o público em geral:
  - abertura com data e local;
  - os três destaques do dia (seminário, graduação, confraternização);
  - o convite;
  - o Mestre Eddy North;
  - a programação em 8 etapas;
  - data, local e horário;
  - seção para empresas: o que a empresa vive e recebe, formato da participação (até 10 colaboradores, priorizando as colaboradoras), planos para 2027 e parceria fixa, e como confirmar;
  - números do instituto;
  - chamada final.
- **FR-05** Os botões levam ao WhatsApp do instituto (+55 14 99681-6005) com uma mensagem pronta diferente para cada caso: confirmar presença ou apoiar como empresa.
- **FR-06** A seção "Data e local" traz o mapa de como chegar enviado pelo usuário (captura do Google Maps com o trajeto), com rótulos refeitos para facilitar a leitura, o trajeto descrito em texto nos três idiomas e a fonte da imagem. O endereço exato não é publicado. Se a pessoa precisar, o instituto manda a localização pelo WhatsApp na confirmação.
- **FR-07** Nenhum valor nem nível de cota (FR-019 da feature 001). A palavra "cota" só aparece no texto genérico do passo de confirmação.
- **FR-08** Mesmos padrões do site: Bootstrap e fontes locais, ícones SVG embutidos, fotos `.webp`/`.jpg` responsivas, WCAG 2.1 AA, funcionamento sem JavaScript e GoatCounter com eventos `despedida-*` (com sufixo `-en`/`-es` nas traduções).
- **FR-09** O `check-i18n.py` passa a conferir também as três versões desta página.

## Fora do escopo

- Mapa interativo ou endereço exato (o mapa é uma imagem).
- Formulário de inscrição: a confirmação é pelo WhatsApp, sem coleta de dados no site (LGPD).
- Link no site principal.

## Tarefas

- [X] T01 Levantar conteúdo (PDF) e fotos (site + PDF)
- [X] T02 Página PT (`site/despedida-2026/index.html`) + estilos específicos
- [X] T03 Versões EN e ES
- [X] T04 `check-i18n.py` cobrindo a página
- [ ] T05 Verificar no celular e no desktop (Playwright), check-i18n, cotas; abrir PR
- [ ] T06 Depois do merge: conferir a pré-visualização do link no WhatsApp

## Revisão 1: versão enxuta (feedback da equipe, 2026-12-02)

O feedback da equipe pediu três coisas. Primeiro, tirar o título "Existem crianças que só precisam de uma oportunidade", que soava como vitimismo, e falar do que o instituto **fez** no ano. Segundo, deixar a página bem mais curta, porque ninguém rola o celular para ler. Terceiro, mostrar só o essencial: o que é, quando, onde e um caminho direto para confirmar presença e para o PIX.

| Tema | Decisão |
|---|---|
| Título | "Em 2026, o Instituto Pró-Ativo transformou a vida de mais de 100 crianças em Ourinhos." |
| Nome do evento | Despedida Pró-Ativo 2026 |
| PIX | Chave CNPJ 69.425.620/0001-79, para **qualquer pessoa doar qualquer valor**; botão "Copiar chave PIX" (copia só os dígitos) |
| Endereço | Estrada Vicinal, Ourinhos/SP, CEP 19908-200 + botão para o link do Google Maps enviado pelo usuário (substitui a FR-06) |

**Estrutura nova:**
1. Abertura: título, data, horário, local, "Confirmar presença" e "Apoiar com PIX".
2. O que vai rolar: 3 linhas.
3. Apoie com PIX.
4. Como chegar: endereço, Google Maps e o mapa.
5. Rodapé com link para o site.

**Saíram da página:** o texto do convite, a biografia do Mestre Eddy, a programação em 8 etapas, a seção longa para empresas (virou uma linha, "Quer recibo de doação ou apoiar como empresa?", que leva ao WhatsApp) e os números do instituto. Também saíram o menu do cabeçalho e o Bootstrap JS, que não são mais necessários. Os arquivos `eddy-north` e `aulao-represa` foram removidos.

A FR-07 continua valendo: nenhum valor nem nível de cota. A doação por PIX é livre.

## Revisão 2: doação não é inscrição (2026-12-02)

Problema apontado pela equipe: com "PIX de qualquer valor", alguém podia entender que doar R$ 20 dá direito a participar do seminário. A participação é cobrada por pessoa ou por grupo de colaboradores, e esses valores são combinados em conversa, fora do site (FR-019).

- O texto do PIX deixa claro que a doação ajuda a realizar o evento e "é um apoio, não uma inscrição".
- Logo abaixo do PIX entra o bloco "Quer participar do seminário?", que explica que a participação (individual ou com a equipe da empresa) é combinada direto com o instituto e leva ao WhatsApp.
- O botão principal passa de "Confirmar presença" para **"Quero participar"**, com a mensagem pronta "Como funciona?". A linha do WhatsApp abaixo do PIX fica só para pedir o recibo de doação.
- Eventos do GoatCounter: `despedida-participar-*` e `despedida-recibo-whatsapp`.

## Revisão 3: apoio no fim da página, com tom acolhedor (2026-12-03)

A equipe achou o texto da revisão 2 ("A doação é um apoio, não uma inscrição") ríspido demais: ele poderia afastar doadores. A separação entre doar e participar passa a ser feita pela **estrutura da página**:

- **Topo**: "Quero participar" e "Como chegar". O botão de PIX sai do topo, e o texto de apoio "Venha celebrar esse ano com a gente!" não fala mais em apoio.
- **"Quer participar do seminário?"**: fica junto de "O que vai rolar", ou seja, junto do evento.
- **Ordem**: Abertura → O que vai rolar (+ participar) → Como chegar → **Apoie o Instituto**, no fim e com fundo próprio, como um espaço separado do evento.
- **Texto do apoio**: "Faça parte dessa história. Mesmo que você não possa estar com a gente no dia 13, pode ajudar a fechar 2026 com chave de ouro e a manter o projeto de pé em 2027. Toda doação, de qualquer valor, faz diferença na vida das nossas crianças."
