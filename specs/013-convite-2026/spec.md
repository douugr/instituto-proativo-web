# Feature 013: Convite da Despedida Pró-Ativo 2026

**Branch**: `013-convite-2026` | **Criada**: 2026-12-04 | **Base**: landing da feature 010 (`/despedida-2026/`)

## Objetivo

Ter uma versão da página do evento para enviar como **convite**, sem nenhuma parte de pagamento, PIX ou participação paga.

## Decisões

- Endereço: `/convite-2026/`, `/en/convite-2026/` e `/es/convite-2026/`. Envio controlado, como a 010: `noindex`, fora do `sitemap.xml` e sem link no site principal.
- Conteúdo:
  1. abertura: "Você está convidado" + "Despedida Pró-Ativo 2026", o texto "Em 2026, o Instituto Pró-Ativo transformou a vida de mais de 100 crianças em Ourinhos. Venha celebrar esse ano com a gente!", data, horário e local;
  2. o que vai rolar (3 linhas);
  3. como chegar (endereço, Google Maps e mapa);
  4. "Esperamos você no dia 13!";
  5. rodapé.
- Botão principal **Confirmar presença** pelo WhatsApp, com a mensagem pronta "Recebi o convite e quero confirmar presença…".
- Fora da página: PIX, botão de copiar, "Quer participar do seminário?" e qualquer menção a apoio ou valores.
- Reaproveita `css/despedida.css`, as fotos e o mapa da 010. A pré-visualização do link é própria: `og-convite-2026-{pt,en,es}.jpg`, com "Você está convidado".
- GoatCounter: eventos `convite-*`.
- `check-i18n.py` passa a conferir também o trio `convite-2026`.
