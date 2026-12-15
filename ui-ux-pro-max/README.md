# Rafaela Montenegro · Portfólio

Portfólio de página única em HTML, CSS e JavaScript puros, sem build e sem dependências. Direção de arte editorial tropical: papel quente, azul-noite, coral e amarelo manga, com tipografia grande e movimento discreto.

## Como abrir

Dê dois cliques em `index.html` ou sirva a pasta localmente:

```powershell
cd ui-ux-pro-max
python -m http.server 4173
```

Depois acesse `http://localhost:4173`.

## Estrutura

```
ui-ux-pro-max/
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── fonts/   (Bricolage Grotesque, Instrument Serif Italic, DM Mono — woff2 locais)
│   └── img/     (4 imagens editoriais 895 × 1120)
├── design-system/
│   └── MASTER.md
└── README.md
```

## O que está pronto

- **Herói** com nome em duas tipografias, selo solar giratório, grade visível e faixa de atuação com botão de pausar.
- **Sobre** com texto de apresentação, foto de estúdio e três frentes de trabalho.
- **Projetos** Farol, Mercado Sul e Ateliê Aurora. Cada card abre um estudo de caso em `<dialog>` nativo, com desafio, direção, entregas, nota de projeto e botão para o próximo projeto.
- **Processo** em quatro etapas, com destaque invertido no hover.
- **Contato** com e-mail em `mailto:`, botão de copiar e-mail com retorno em tela, relógio do Recife e rodapé.
- **Menu móvel** em tela cheia, com navegação por âncoras e fechamento por Esc ou botão.
- **Acessibilidade**: link para pular ao conteúdo, foco visível, nomes acessíveis, foco preso nos diálogos nativos, contraste conferido, área de toque mínima de 44 px e `prefers-reduced-motion` respeitado.
- **Sem JavaScript**: todo o conteúdo continua legível e os links de âncora funcionam. Os estudos de caso dependem de JS.

## O que revisar antes de publicar

- **E-mail**: `oi@rafaelamontenegro.com` é um endereço de exemplo. Troque em `index.html`, `script.js` não precisa de mudança (o botão de copiar lê o atributo `data-copy-email`).
- **Textos dos projetos**: escopos, anos, entregas e notas de projeto são propostas editoriais. Ajuste para refletir os trabalhos reais, com números e resultados se existirem.
- **Imagens**: as quatro imagens foram geradas para esta direção de arte e funcionam como ilustrações conceituais. Substitua por peças reais dos projetos quando tiver os arquivos, mantendo a proporção 4:5.
- **Links externos**: não há links para Behance, Instagram ou LinkedIn porque nenhum foi informado. O rodapé e o menu já têm espaço para acrescentar.
- **Domínio e Open Graph**: ao publicar, adicione `og:image` e `og:url` absolutos.

## Decisões técnicas

- Fontes locais em woff2 (sem requisições ao Google Fonts em tempo de execução).
- Diálogos com `showModal()`, fechamento por Esc, clique no fundo, retorno de foco ao botão de origem e trava de rolagem.
- Imagens abaixo da dobra com `loading="lazy"`, `width` e `height` explícitos para evitar deslocamento de layout.
- Animações em CSS; JavaScript só para menu, estudos de caso, revelação ao rolar, parallax do sol, cópia do e-mail, relógio e pausa da faixa.
- `overflow-x: clip` no body e testes de largura de 320 px a 1440 px sem rolagem horizontal.

## Validação feita

- Layout conferido em 320, 375, 768, 1024, 1440 px e celular deitado (812 × 375).
- Nenhum erro de console; imagens carregando; IDs únicos; hierarquia de títulos correta; controles com nome acessível.
- Contraste mínimo de 4,5:1 em texto normal e 3:1 em texto grande (o nome do herói e os números do processo usam texto grande).
- Movimento reduzido: faixa estática, sol parado, sem revelação por rolagem, diálogos sem animação.

## Próximo passo sugerido

Se quiser sair do protótipo, os dois incrementos com mais retorno são: trocar as imagens conceituais por registros reais dos projetos e publicar em um domínio próprio com `og:image`. Um formulário de contato com backend só vale a pena se você quiser captar briefing estruturado; hoje o `mailto:` e o botão de copiar resolvem sem servidor.
