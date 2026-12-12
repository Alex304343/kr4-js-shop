// Создаёт одну карточку товара
function createProductCard(product, sizes) {
  const card = document.createElement('article');
  card.classList.add('product-card');
  if (product.badge) {
    card.classList.add('product-card--' + product.badge);
  }
  if (!product.isAvailable) {
    card.classList.add('product-card--sold-out');
  }

  // Метка «Хит», «Скидка», «Новинка»
  if (product.badge) {
    const badgeTexts = { hit: 'Хит', discount: 'Скидка', new: 'Новинка' };
    const badge = document.createElement('span');
    badge.classList.add('product-card__badge', 'product-card__badge--' + product.badge);
    badge.textContent = badgeTexts[product.badge];
    card.append(badge);
  }

  // Картинка (три размера WebP, браузер выберет подходящий)
  const image = document.createElement('img');
  image.classList.add('product-card__image');
  image.src = 'images/' + product.image + '-800.webp';
  image.srcset = 'images/' + product.image + '-400.webp 400w, '
    + 'images/' + product.image + '-800.webp 800w, '
    + 'images/' + product.image + '-1200.webp 1200w';
  image.sizes = sizes;
  image.alt = product.title;
  image.width = 400;
  image.height = 300;
  image.loading = 'lazy';
  card.append(image);

  // Текстовая часть карточки
  const body = document.createElement('div');
  body.classList.add('product-card__body');

  const category = document.createElement('p');
  category.classList.add('product-card__category');
  category.textContent = categoryNames[product.category];

  const title = document.createElement('h3');
  title.classList.add('product-card__title');
  title.textContent = product.title;

  const description = document.createElement('p');
  description.classList.add('product-card__description');
  description.textContent = product.description;

  const price = document.createElement('p');
  price.classList.add('product-card__price');
  price.textContent = formatPrice(product.price);
  if (product.oldPrice) {
    const oldPrice = document.createElement('s');
    oldPrice.classList.add('product-card__old-price');
    oldPrice.textContent = formatPrice(product.oldPrice);
    price.append(' ', oldPrice);
  }

  // Кнопки: «Подробнее» и «В корзину»
  const actions = document.createElement('div');
  actions.classList.add('product-card__actions');

  const moreLink = document.createElement('a');
  moreLink.classList.add('button', 'button--secondary');
  moreLink.href = 'product.html';
  moreLink.textContent = 'Подробнее';

  const cartButton = document.createElement('button');
  cartButton.classList.add('button');
  cartButton.type = 'button';
  if (product.isAvailable) {
    cartButton.textContent = 'В корзину';
    cartButton.addEventListener('click', () => {
      addToCart(product.id);
      showAdded(cartButton);
    });
  } else {
    cartButton.textContent = 'Нет в наличии';
    cartButton.disabled = true;
  }

  actions.append(moreLink, cartButton);
  body.append(category, title, description, price, actions);
  card.append(body);
  return card;
}

// Очищает контейнер и выводит в него карточки
function showProducts(container, items, sizes) {
  container.replaceChildren();
  items.forEach((product) => {
    container.append(createProductCard(product, sizes));
  });
}

// Сортировка. 
function sortProducts(items, sortType) {
  const copy = [...items];
  if (sortType === 'price-asc') {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-desc') {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortType === 'title') {
    copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  return copy;
}

function initPopular() {
  const container = document.querySelector('#popular-list');
  if (!container) {
    return;
  }
  const popular = products.filter((product) => product.popular);
  showProducts(container, popular, '(min-width: 1024px) 33vw, (min-width: 600px) 46vw, 92vw');
}

function initCatalog() {
  const container = document.querySelector('#product-list');
  if (!container) {
    return;
  }
  const form = document.querySelector('#catalog-form');
  const searchInput = document.querySelector('#search-input');
  const categorySelect = document.querySelector('#category-select');
  const sortSelect = document.querySelector('#sort-select');
  const resultCount = document.querySelector('#result-count');
  const emptyState = document.querySelector('#empty-state');
  const resetButtons = document.querySelectorAll('[data-reset-filters]');
  const sizes = '(min-width: 1024px) 24vw, (min-width: 600px) 46vw, 92vw';

  // Берёт значения из полей и перерисовывает список
  function update() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;

    // 1. Поиск по названию и фильтр по категории
    const found = products.filter((product) => {
      const matchesTitle = product.title.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesTitle && matchesCategory;
    });

    const result = sortProducts(found, sortSelect.value);

    showProducts(container, result, sizes);
    resultCount.textContent = 'Найдено товаров: ' + result.length;
    emptyState.hidden = result.length > 0;
  }

  // Сброс всех полей
  function resetFilters() {
    searchInput.value = '';
    categorySelect.value = 'all';
    sortSelect.value = 'default';
    update();
    searchInput.focus();
  }

  searchInput.addEventListener('input', update);
  categorySelect.addEventListener('change', update);
  sortSelect.addEventListener('change', update);
  resetButtons.forEach((button) => button.addEventListener('click', resetFilters));
  form.addEventListener('submit', (event) => event.preventDefault());

  update();
}
