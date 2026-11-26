'use strict';

const STORE_PHONE = '+551634619993';

const products = [
  {
    name: 'Essenciais da estação',
    model: 'Look casual feminino',
    description: 'Uma inspiração versátil para compor produções femininas do dia a dia. Consulte a loja para confirmar detalhes, cores e composição.',
    category: 'roupas',
    categoryLabel: 'Roupas femininas',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Inspiração de look feminino casual',
    tag: 'Novidade',
    price: 'R$ 149,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Elegância em conjunto',
    model: 'Conjunto de inspiração neutra',
    description: 'Uma proposta coordenada para criar um visual harmonioso em diferentes ocasiões. Consulte a loja para confirmar detalhes, cores e composição.',
    category: 'conjuntos',
    categoryLabel: 'Conjuntos femininos',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Look feminino elegante em tons neutros',
    tag: '',
    price: 'R$ 249,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Bolsa para todos os dias',
    model: 'Bolsa de estilo clássico',
    description: 'Um acessório de inspiração clássica para complementar diferentes produções. Consulte a loja para confirmar modelo, dimensões e detalhes.',
    category: 'bolsas',
    categoryLabel: 'Bolsas femininas',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Bolsa feminina de design clássico',
    tag: '',
    price: 'R$ 189,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Companhia de viagem',
    model: 'Mochila casual feminina',
    description: 'Uma inspiração prática para acompanhar a rotina com estilo. Consulte a loja para confirmar modelo, dimensões e detalhes.',
    category: 'mochilas',
    categoryLabel: 'Mochilas femininas',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Mochila moderna em cenário de viagem',
    tag: '',
    price: 'R$ 219,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Novas combinações',
    model: 'Produção feminina contemporânea',
    description: 'Uma proposta contemporânea para explorar novas combinações e expressar seu estilo. Consulte a loja para confirmar detalhes, cores e composição.',
    category: 'roupas',
    categoryLabel: 'Roupas femininas',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Produção de moda feminina contemporânea',
    tag: '',
    price: 'R$ 169,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Leveza coordenada',
    model: 'Conjunto feminino coordenado',
    description: 'Uma combinação de inspiração leve para compor um visual elegante. Consulte a loja para confirmar detalhes, cores e composição.',
    category: 'conjuntos',
    categoryLabel: 'Conjuntos femininos',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Look feminino coordenado de inspiração editorial',
    tag: 'Novidade',
    price: 'R$ 279,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Detalhes que encantam',
    model: 'Bolsa de design elegante',
    description: 'Um acessório versátil com visual elegante para complementar seu look. Consulte a loja para confirmar modelo, dimensões e detalhes.',
    category: 'bolsas',
    categoryLabel: 'Bolsas femininas',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Bolsa feminina elegante em tom neutro',
    tag: '',
    price: 'R$ 229,90',
    sizes: 'Consulte disponibilidade'
  },
  {
    name: 'Pronta para ir',
    model: 'Mochila para o dia a dia',
    description: 'Uma proposta casual para levar com você no dia a dia. Consulte a loja para confirmar modelo, dimensões e detalhes.',
    category: 'mochilas',
    categoryLabel: 'Mochilas femininas',
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Mochila feminina prática para o dia a dia',
    tag: '',
    price: 'R$ 159,90',
    sizes: 'Consulte disponibilidade'
  }
];

const productGrid = document.querySelector('#product-grid');
const filterButtons = document.querySelectorAll('.filter-button');
const productDialog = document.querySelector('#product-dialog');
const productDialogImage = document.querySelector('#product-dialog-image');
const productDialogCategory = document.querySelector('#product-dialog-category');
const productDialogTitle = document.querySelector('#product-dialog-title');
const productDialogModel = document.querySelector('#product-dialog-model');
const productDialogSizes = document.querySelector('#product-dialog-sizes');
const productDialogPrice = document.querySelector('#product-dialog-price');
const productDialogDescription = document.querySelector('#product-dialog-description');
const productDialogBuy = document.querySelector('#product-dialog-buy');
const productDialogClose = document.querySelector('.product-dialog-close');
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
const heroCarousel = document.querySelector('.hero');
const heroSlides = Array.from(document.querySelectorAll('[data-hero-slide]'));
const heroDots = Array.from(document.querySelectorAll('[data-hero-dot]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let activeHeroIndex = 0;
let heroTimer;
let heroPausedByInteraction = false;

function showHeroSlide(index) {
  activeHeroIndex = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeHeroIndex;
    slide.classList.toggle('is-active', isActive);
    slide.setAttribute('aria-hidden', String(!isActive));
    slide.setAttribute('aria-label', `${slideIndex + 1} de ${heroSlides.length}`);
    slide.inert = !isActive;
  });

  heroDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeHeroIndex;
    dot.classList.toggle('is-active', isActive);
    if (isActive) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });

}

function syncHeroAutoplay() {
  window.clearInterval(heroTimer);
  if (!reduceMotion.matches && !heroPausedByInteraction && heroSlides.length > 1) {
    heroTimer = window.setInterval(() => showHeroSlide(activeHeroIndex + 1), 6500);
  }
}

heroDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showHeroSlide(Number(dot.dataset.heroDot));
    syncHeroAutoplay();
  });
});

heroCarousel.addEventListener('mouseenter', () => {
  heroPausedByInteraction = true;
  syncHeroAutoplay();
});

heroCarousel.addEventListener('mouseleave', () => {
  heroPausedByInteraction = false;
  syncHeroAutoplay();
});

heroCarousel.addEventListener('focusin', () => {
  heroPausedByInteraction = true;
  syncHeroAutoplay();
});

heroCarousel.addEventListener('focusout', (event) => {
  if (!heroCarousel.contains(event.relatedTarget)) {
    heroPausedByInteraction = false;
    syncHeroAutoplay();
  }
});

showHeroSlide(0);
syncHeroAutoplay();

function renderProducts(category = 'todos') {
  const visibleProducts = category === 'todos'
    ? products
    : products.filter((product) => product.category === category);

  productGrid.setAttribute('aria-busy', 'true');
  productGrid.replaceChildren(...visibleProducts.map((product) => {
    const article = document.createElement('article');
    article.className = 'product-card';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'product-image-wrap';

    const imageButton = document.createElement('button');
    imageButton.className = 'product-image-button';
    imageButton.type = 'button';
    imageButton.setAttribute('aria-label', `Ver detalhes de ${product.name}`);

    const image = document.createElement('img');
    image.className = 'product-image';
    image.src = product.image;
    image.alt = product.imageAlt;
    image.loading = 'lazy';
    image.decoding = 'async';
    imageButton.append(image);
    imageButton.addEventListener('click', () => openProductDialog(product));
    imageWrap.append(imageButton);

    if (product.tag) {
      const tag = document.createElement('span');
      tag.className = 'product-tag';
      tag.textContent = product.tag;
      imageWrap.append(tag);
    }

    const info = document.createElement('div');
    info.className = 'product-info';

    const categoryLabel = document.createElement('p');
    categoryLabel.className = 'product-category';
    categoryLabel.textContent = product.categoryLabel;

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    const sizes = document.createElement('span');
    sizes.textContent = `Tamanhos: ${product.sizes}`;
    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = product.price || 'Consulte o valor';
    meta.append(sizes, price);

    const buyButton = document.createElement('button');
    buyButton.className = 'product-buy';
    buyButton.type = 'button';
    buyButton.textContent = 'Comprar agora';
    buyButton.setAttribute('aria-label', `Comprar ${product.name}`);
    buyButton.addEventListener('click', () => openProductDialog(product));

    info.append(categoryLabel, name, meta, buyButton);
    article.append(imageWrap, info);
    return article;
  }));
  productGrid.setAttribute('aria-busy', 'false');
}

function openProductDialog(product) {
  productDialogImage.src = product.image;
  productDialogImage.alt = product.imageAlt;
  productDialogCategory.textContent = product.categoryLabel;
  productDialogTitle.textContent = product.name;
  productDialogModel.textContent = product.model;
  productDialogSizes.textContent = product.sizes;
  productDialogPrice.textContent = product.price || 'Consulte o valor';
  productDialogDescription.textContent = product.description;
  productDialogBuy.href = `tel:${STORE_PHONE}`;
  productDialogBuy.setAttribute('aria-label', `Ligue para comprar ${product.name}`);
  productDialog.showModal();
}

productDialogClose.addEventListener('click', () => productDialog.close());
productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) productDialog.close();
});

function setActiveFilter(selectedButton) {
  filterButtons.forEach((button) => {
    const isActive = button === selectedButton;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderProducts(selectedButton.dataset.filter);
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveFilter(button));
});

document.querySelectorAll('.category-card').forEach((card) => {
  card.addEventListener('click', () => {
    const categoryButton = document.querySelector(`.filter-button[data-filter="${card.dataset.category}"]`);
    if (categoryButton) setActiveFilter(categoryButton);
  });
});

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
  primaryNav.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menu' : 'Fechar menu');
  primaryNav.classList.toggle('is-open', !isExpanded);
});

primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const year = document.querySelector('#current-year');
year.textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

renderProducts();
