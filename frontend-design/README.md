# Portfólio — Rafaela Montenegro

Site de portfólio em HTML, CSS e JavaScript puros, sem build e sem dependências externas. As fontes ficam hospedadas na própria pasta, e as artes dos projetos são feitas em CSS e SVG.

## Como abrir

Dá para abrir `index.html` direto no navegador. Para ver com servidor local:

```bash
npx serve .
# ou
python -m http.server 8000
```

## Estrutura

```
frontend-design/
├── index.html
├── favicon.svg
├── css/styles.css
├── js/main.js
└── assets/
    ├── fonts/        Bricolage Grotesque + Instrument Sans (Google Fonts, licença OFL)
    └── img/og.jpg    imagem de compartilhamento (1200 × 630)
```

## O que editar antes de publicar

- **E-mail:** o endereço `oi@rafaelamontenegro.com.br` é um exemplo. Ele aparece no contato, no botão de copiar e nos links dos três estudos de caso. Troque em `index.html` e em `data-email` no botão.
- **Textos dos projetos:** os resumos e estudos de caso são propostas de escrita. Ajuste prazos, entregas e detalhes com as informações reais de Farol, Mercado Sul e Ateliê Aurora.
- **Imagem de compartilhamento:** `assets/img/og.jpg` está com caminho relativo. Depois de publicar, use a URL completa em `og:image` para o preview aparecer em redes sociais e mensageiros.
- **Cores e tipografia:** tudo está em variáveis no início de `css/styles.css` (`:root`).

## Comportamento

- O hero tem uma entrada orquestrada e uma paralaxe leve do sol; os pôsteres abrem estudos de caso em `<dialog>` nativo, com fechamento por `Esc`, botão ou clique fora.
- O botão "Copiar e-mail" usa a área de transferência e informa o resultado em uma região `aria-live`.
- `prefers-reduced-motion` desliga animações e transições. Com o JavaScript desligado, o conteúdo continua visível e legível, mas os estudos de caso não abrem.
- Não há formulário nem backend: o contato acontece por e-mail.
