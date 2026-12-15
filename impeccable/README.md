# Rafaela Montenegro — portfólio

Página única, feita à mão em HTML, CSS e JavaScript, sem framework, sem build e sem
dependências externas. Abra `index.html` direto no navegador ou sirva a pasta:

```bash
python -m http.server 8000
# http://localhost:8000/impeccable/
```

## A ideia

A página é uma parede de azulejo modular do tipo que existe nos prédios públicos do
Recife. Cada cliente ganhou um painel encomendado nessa parede: muda a tinta e a regra
de repetição, mas o módulo, a junta e a régua são os mesmos. Os três painéis são
**Farol** (centro cultural), **Mercado Sul** (feira de produtores) e **Ateliê Aurora**
(cerâmica autoral).

- O nome no herói e os títulos dos painéis são letras de azulejo montadas a partir de uma
  matriz 5×7, com o mesmo passo da junta do fundo.
- Os campos de azulejo são gerados em JavaScript (motivo, tinta e variação de esmalte por
  hash), com o mesmo material em toda a página.
- Cada painel traz uma **bandeja de protótipo**: uma tela em miniatura desenhada em HTML de
  verdade, na escala de um celular, legendada como protótipo.
- A **mesa de prova** refaz a parede na hora: quatro módulos e seis tintas, navegáveis pelo
  teclado, mais o botão "Sortear parede".

## Estrutura

```
impeccable/
├─ index.html
├─ css/styles.css        tokens, material, composição e responsivo
├─ js/main.js            letras de azulejo, campos, mesa de prova, relógio, cópia
├─ assets/
│  ├─ favicon.svg
│  └─ fonts/             Archivo (variável, 62–125 de largura) e Martian Mono — auto-hospedadas
└─ README.md
```

## O que é real e o que é protótipo

Os três estudos de caso — textos, escopos, telas e dados de exemplo (programação, barracas,
peça) — são conteúdo de demonstração criado para o portfólio. As telas em miniatura estão
marcadas como "Protótipo" na legenda. O e-mail é o endereço da persona.

## Acessibilidade

- Um `h1` com o nome completo em texto para leitores de tela; as letras de azulejo são
  decorativas (`aria-hidden`).
- Pular para o conteúdo, foco visível em tudo (cobalto no claro, ocre no escuro), grupos de
  opções da mesa como `radiogroup` com setas do teclado, status da mesa em `aria-live`.
- Contraste AA em todo texto de interface. Textos menores que 11px existem só dentro das
  telas em miniatura, que são maquetes em escala reduzida.
- `prefers-reduced-motion`: tudo aparece já assentado, sem cascata nem transição.

## Para editar

- Cores, letras e campos vivem em `:root` (CSS) e em `TILE_INKS`, `FIELDS` e `MOTIFS`
  (JavaScript).
- Um título novo em azulejo: `data-tiles="SEU TEXTO"` num `.tileword` com um
  `<span class="sr-only">` do lado. `data-tile-ink="ink"` para letras escuras em fundo claro;
  `data-line-cols` controla a quebra de linha; `data-tiles-mobile` troca o conteúdo no celular.
- Fontes: Archivo e Martian Mono, licença SIL Open Font License, arquivos em `assets/fonts/`.
