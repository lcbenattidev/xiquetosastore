# Xiquetosa Store

Site responsivo para a Xiquetosa Store, desenvolvido com HTML5, CSS3 e JavaScript Vanilla.

## Estrutura

- `index.html` — conteúdo semântico, metadados para SEO e seções da loja.
- `css/style.css` — identidade visual, layout responsivo e animações.
- `js/script.js` — carrossel infinito de seis destaques, menu mobile, filtros, catálogo dinâmico e ano automático.
- `assets/images/logo/Logotipo Dourado Xiquetosa Store (1).png` — logotipo enviado pela loja, usado no cabeçalho, rodapé e favicon.
- `assets/images/banner.jpg` — fotografia local da seção principal.
- `assets/images/` — imagens locais da marca e imagens de produtos, se disponíveis.
- `assets/icons/` — espaço reservado para ícones locais, se necessário.

As fotografias do catálogo e das seções editoriais são carregadas do Unsplash; o banner principal é local. Os produtos e preços exibidos são demonstrativos e não representam valores reais da loja. Clique na imagem ou em “Comprar agora” para abrir os detalhes do produto; a compra é encaminhada por ligação para a loja.

## Como abrir

Abra `index.html` em um navegador. Não é necessário instalar dependências ou executar um servidor.

## Dados comerciais

- Endereço: Rua 13 de Maio, 747, Loja 1, Vila Xavier, Araraquara - SP.
- Telefone: (16) 3461-9993.

## Atualizar o catálogo

Edite o array `products` no início de `js/script.js`. Cada item contém `name`, `model`, `description`, `category`, `categoryLabel`, `image`, `imageAlt`, `tag`, `price` e `sizes`. Use as categorias `roupas`, `conjuntos`, `bolsas` e `mochilas`. Os preços atuais são demonstrativos; substitua-os pelos valores reais antes de divulgar a loja. Deixe `price` como `null` para exibir “Consulte o valor” quando não houver preço confirmado; configure `sizes` com a informação validada pela loja. As descrições atuais são editoriais e devem ser ajustadas aos detalhes confirmados de cada produto.
