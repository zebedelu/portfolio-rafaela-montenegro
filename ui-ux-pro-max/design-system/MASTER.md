# Design system · Rafaela Montenegro

Fonte de verdade visual do portfólio. Derivado da consulta `--design-system` da skill `ui-ux-pro-max` (brutalismo, alto contraste, assimetria, movimento 8/10) e ajustado para uma leitura editorial tropical feita no Recife.

## Conceito

**Editorial tropical.** Papel quente, tinta azul-noite, coral de sol e amarelo manga. Blocos grandes, grade visível, tipografia como imagem e movimento concentrado em poucos momentos: entrada do nome, sol giratório, faixa de atuação, hover dos projetos e abertura dos estudos de caso.

O que evitar: banco de imagens genérico, cartões com sombra difusa, gradientes decorativos sem função, ícones de bibliotecas misturados, texto cinza claro sobre papel, animação em todos os elementos.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#F2EBDD` | Fundo principal, texto sobre tinta |
| `--paper-deep` | `#E8DDC9` | Reserva (fundos e placeholders) |
| `--ink` | `#101820` | Texto, bordas, seção de trabalho e rodapé |
| `--ink-2` | `#17222C` | Fundo de imagem antes do carregamento |
| `--ink-soft` | `#444C52` | Texto secundário sobre papel (7,3:1) |
| `--coral` | `#F04A28` | Ação, palavra em itálico, seção de contato |
| `--coral-ink` | `#B93016` | Coral para texto pequeno sobre papel (5:1) |
| `--mango` | `#FFC53D` | Destaque sobre tinta, foco em fundo escuro, hover |
| `--cobalt` | `#1638FF` | Estudo de caso Mercado Sul, acento do Farol |
| `--clay` | `#F3D4CB` | Estudo de caso Ateliê Aurora |
| `--plum` | `#2A141B` | Texto sobre argila e sobre a foto do Ateliê |
| `--cream` | `#FFF8EA` | Texto sobre cobalto |

Regras de contraste: coral só como texto em tamanho grande sobre papel; para miúdo use `--coral-ink`. Na seção de contato, todo texto é tinta sobre coral (4,9:1). Na seção de trabalho, texto em papel ou manga sobre tinta.

## Tipografia

| Papel | Fonte | Peso / eixo | Uso |
|---|---|---|---|
| Display | Bricolage Grotesque | 720–800, largura 86–88% | Nome, títulos, números, botões |
| Itálico expressivo | Instrument Serif Italic | 400 | “Montenegro”, palavras-chave dos títulos, assinaturas |
| Rótulo | DM Mono | 400–500 | Metadados, tags, botões pequenos, relógio |

Escala principal: herói `clamp(4.2rem, 17.4vw, 16.6rem)`; título de seção `clamp(2.7rem, 5.7vw, 5.9rem)`; título de projeto `clamp(3rem, 5.4vw, 5.5rem)`; corpo 16–21 px; rótulo 10–11 px com `letter-spacing` de 0,1–0,12 em.

## Espaçamento e grade

- Container: `86rem` com gutter `clamp(1.25rem, 4vw, 4rem)`.
- Seção: `clamp(5.5rem, 10vw, 10rem)` no eixo vertical.
- Projetos: grade de 12 colunas; Farol 7 + 4, Mercado Sul 4 + 7, Ateliê Aurora 6 (deslocado) + 4.
- Abaixo de 880 px os projetos empilham; abaixo de 960 px a navegação vira menu em tela cheia.
- Cantos: blocos e imagens retos (0 px); botões e tags em pílula (99 px).

## Componentes

- **Botões**: `.btn` com variantes `--coral`, `--ink`, `--ghost`, `--sm`; altura mínima 44–52 px; seta desloca no hover.
- **Rótulo de seção**: `.eyebrow` com número em pílula, texto mono e filete curto.
- **Card de projeto**: artigo com imagem 4:5, overlay tipográfico, bloco de testo, tags e botão; um `<span>` de clique cobre o card e o botão real fica acessível por teclado.
- **Estudo de caso**: `<dialog>` em tela cheia com variáveis `--case-bg`, `--case-ink`, `--case-accent`, `--case-line`, `--case-focus`. Fechar fixo no canto, rolagem interna, botão “Próximo projeto”.
- **Menu móvel**: `<dialog>` em tela cheia com links numerados e rodapé de contato.
- **Faixa**: ticker em CSS com pausa por hover e botão de pausar/retomar acessível.

## Movimento

| Momento | Duração | Curva |
|---|---|---|
| Entrada do nome | 1,1 s com atraso em cascata | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Revelação ao rolar | 0,8–0,9 s, deslocamento de 22 px | `ease-soft` + `ease-out` |
| Hover de botões e cards | 0,25–0,35 s | `ease` / `ease-out` |
| Zoom da imagem do projeto | 1 s | `ease-out` |
| Rotação do sol | 28 s linear infinita | linear |
| Faixa de atuação | 36 s linear infinita | linear |
| Abertura de diálogo | 0,5–0,55 s | `ease-out` |

`prefers-reduced-motion: reduce` desliga rotação, faixa, revelação, zoom, parallax e animação de diálogo, mantendo tudo visível e legível.

## Acessibilidade

- Alvo de toque mínimo de 44 px em links, botões, ícones e fechamentos.
- Foco visível de 3 px; em cartões de projeto o anel é aplicado ao card via `:has(.project__open:focus-visible)`.
- Diálogos nativos cuidam do foco preso; o foco retorna ao botão de origem ao fechar.
- Texto alternativo descritivo em todas as imagens; SVGs decorativos com `aria-hidden="true"` e `focusable="false"`.
- Status de cópia do e-mail em `role="status"` com `aria-live="polite"`.

## Conteúdo

Voz em primeira pessoa, direta, com detalhes concretos de Recife e do processo. Sem travessões longos, sem superlativos de agência e sem promessas vazias. Textos dos projetos e e-mail são propostas editoriais a confirmar antes de publicar.
