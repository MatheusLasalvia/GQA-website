# GQA — site em HTML, CSS e JavaScript (BEM)

Projeto estático em HTML5, CSS3 e JavaScript puro. Não depende de React, TypeScript ou Tailwind.

## Como executar
Abra `index.html` diretamente ou utilize a extensão Live Server no VS Code.

## Organização
- `index.html`: estrutura semântica da página.
- `css/base.css`: variáveis, estilos globais, tipografia-base e componentes compartilhados.
- `css/header.css`: cabeçalho e navegação desktop/mobile.
- `css/hero.css`: introdução em vídeo e carrossel principal.
- `css/about.css`: sobre, métricas e blocos institucionais.
- `css/products.css`: produtos, filtros e cartões.
- `css/brands-services.css`: marcas e serviços.
- `css/contact-footer.css`: contato, mapa incorporado e rodapé.
- `css/cart-effects.css`: carrinho, animações e efeitos complementares.
- `css/typography.css`: sistema tipográfico e refinamento dos destaques.
- `js/script.js`: interações em JavaScript puro, organizadas por funcionalidade.
- `assets/` e `videos/`: mídias do projeto.

## Tipografia
O sistema foi simplificado para duas famílias:
- DM Sans: textos corridos, navegação, botões e informações.
- Cormorant Garamond: títulos e frases de destaque.

Isso reduz a competição entre famílias tipográficas e cria uma hierarquia visual consistente.

## Mapa
O Google Maps foi incorporado na seção de contato, antes do rodapé. O ponto foi configurado para o endereço público encontrado para a GQuímica Ambiental: Estrada de Aldeia, 10811 — Loja D, Aldeia dos Camarás, Camaragibe — PE. O botão abaixo do mapa abre a busca de rota no Google Maps.

## Observações
As alterações desta versão se concentram na organização dos arquivos CSS, no refinamento tipográfico e no mapa. As imagens, vídeos, animações, interações e estrutura das demais seções foram preservadas a partir do ZIP recebido.


## Atualização de animações e interface
- Animações globais restauradas em `css/animations-global.css`, incluindo reveal, entradas direcionais, faixa de marcas e pulso do WhatsApp.
- Carrinho exibido por ícone SVG, sem contador numérico no cabeçalho.
- CTA do cabeçalho e menu mobile atualizado para “Fale conosco” / “Entre em contato”.
- Destaques em azul muito claro com contraste adaptado para fundos claros e escuros.
