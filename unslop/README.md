# Rafaela Montenegro · portfólio

Site de uma página em HTML, CSS e JavaScript puros, sem build e sem dependências de runtime. As únicas requisições externas são as três famílias tipográficas do Google Fonts.

## Arquivos

- `index.html` — estrutura, conteúdo, capas ilustradas em SVG e estudos de caso em `<dialog>`.
- `styles.css` — sistema visual, layout responsivo, estados de foco e movimento.
- `main.js` — painel generativo, menu móvel, diálogos e horário do Recife.
- `favicon.svg` — marca de ondas em azul-cobalto.

## Como abrir

Abra `index.html` direto no navegador. Para servir localmente:

```bash
npx serve unslop
```

## Direção

- **Produto.** Portfólio de Rafaela Montenegro, designer de interfaces e desenvolvedora criativa independente no Recife, para instituições culturais e marcas independentes.
- **Caráter.** Solar, editorial, precisa.
- **Mundo.** Azulejos cobalto do Recife Antigo, papel quente de pedra calcária, cartas náuticas e linhas de maré.
- **Momentos.** O painel generativo "Painel da maré" no hero e as três capas ilustradas em código (Farol, Mercado Sul, Ateliê Aurora). O resto da página fica quieto.
- **Assinatura.** A marca de três ondas com um ponto coral, repetida no logo, nos rótulos de seção e na textura do painel.

## O que está funcionando

- Painel da maré: 42 azulejos em SVG gerados por semente. Passar o cursor gira a peça; clicar no painel ou no botão "Recompor" cria outra composição entre 100 possíveis. O botão funciona por teclado e anuncia a nova composição em uma região `aria-live`.
- Estudos de caso: abrem em `<dialog>` nativo, fecham com Esc, botão de fechar ou clique fora, e devolvem o foco ao botão de origem.
- Menu móvel em tela cheia abaixo do header, com Esc, clique em link e redimensionamento fechando o menu.
- Horário local do Recife atualizado a cada 30 segundos.
- `prefers-reduced-motion` desliga entradas, giros e animações de diálogo.

## Antes de publicar

- **Contato:** `contato@rafaelamontenegro.com` e `@rafaelamontenegro` são valores provisórios. Troque no botão "Me escreva", na lista de contatos e no rodapé.
- **Estudos de caso:** os textos de Farol, Mercado Sul e Ateliê Aurora foram escritos a partir dos nomes e das categorias informadas. Ajuste o escopo, a descrição e as entregas com o histórico real de cada projeto.
- **Ano do rodapé:** está fixo em 2026.
- **Imagem de compartilhamento:** não há `og:image`. Se quiser uma, exporte uma captura 1200 × 630 e aponte a meta tag no `<head>`.

## Créditos

- Tipografia: Bricolage Grotesque, Instrument Sans e IBM Plex Mono (Google Fonts, SIL Open Font License).
- Ícones: desenhados em linha, no vocabulário do Lucide.
- Capas e painel: ilustrações vetoriais originais, sem imagens externas.
- Método de refinamento de interface: [unslop](https://x.com/heydamir), de Damir Sokolovsky, CC BY 4.0.
