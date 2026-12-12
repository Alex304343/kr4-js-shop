// cart.js — корзина: добавить, удалить, сумма, промокод, сохранение в localStorage.

const CART_KEY = 'verstak-cart';
const PROMO_KEY = 'verstak-promo';

// Промокоды: код -> скидка в процентах
const promoCodes = { STOL10: 10, DUB5: 5 };

// Корзина — массив вида [{ id: 1, quantity: 2 }, ...]
let cart = loadCart();

// Читает корзину из localStorage. Если там мусор — начинаем с пустой.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (Array.isArray(saved)) {
      return saved.filter((item) => findProduct(item.id) && item.quantity > 0);
    }
  } catch (error) {
    // ничего не делаем, вернём пустую корзину
  }
  return [];
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const item = cart.find((cartItem) => cartItem.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
}

function changeQuantity(id, change) {
  const item = cart.find((cartItem) => cartItem.id === id);
  item.quantity += change;
  if (item.quantity < 1) {
    removeFromCart(id);
    return;
  }
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

// Сколько штук в корзине (через reduce)
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Сумма без скидки (через reduce)
function getSubtotal() {
  return cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
}

// Какая скидка сейчас действует, в процентах
function getDiscountPercent() {
  const code = localStorage.getItem(PROMO_KEY);
  return promoCodes[code] || 0;
}

function updateCartCount() {
  document.querySelectorAll('[data-cart-count]').forEach((element) => {
    element.textContent = getCartCount();
  });
}

function showAdded(button) {
  button.textContent = 'Добавлено ✓';
  setTimeout(() => {
    button.textContent = 'В корзину';
  }, 1200);
}

function initAddButtons() {
  document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(Number(button.dataset.addToCart));
      showAdded(button);
    });
  });
}

// Одна строка корзины
function createCartItem(item) {
  const product = findProduct(item.id);

  const row = document.createElement('li');
  row.classList.add('cart-item');

  const image = document.createElement('img');
  image.classList.add('cart-item__image');
  image.src = 'images/' + product.image + '-400.webp';
  image.alt = '';
  image.width = 400;
  image.height = 300;

  const info = document.createElement('div');

  const title = document.createElement('h3');
  title.classList.add('cart-item__title');
  title.textContent = product.title;

  const price = document.createElement('p');
  price.classList.add('cart-item__price');
  price.textContent = formatPrice(product.price) + ' × ' + item.quantity + ' = '
    + formatPrice(product.price * item.quantity);

  const controls = document.createElement('div');
  controls.classList.add('cart-item__controls');

  const minus = document.createElement('button');
  minus.classList.add('button', 'button--secondary', 'cart-item__button');
  minus.type = 'button';
  minus.textContent = '−';
  minus.setAttribute('aria-label', 'Убавить: ' + product.title);
  minus.addEventListener('click', () => {
    changeQuantity(item.id, -1);
    renderCart();
  });

  const quantity = document.createElement('span');
  quantity.classList.add('cart-item__quantity');
  quantity.textContent = item.quantity;

  const plus = document.createElement('button');
  plus.classList.add('button', 'button--secondary', 'cart-item__button');
  plus.type = 'button';
  plus.textContent = '+';
  plus.setAttribute('aria-label', 'Добавить: ' + product.title);
  plus.addEventListener('click', () => {
    changeQuantity(item.id, 1);
    renderCart();
  });

  const remove = document.createElement('button');
  remove.classList.add('button', 'button--secondary');
  remove.type = 'button';
  remove.textContent = 'Удалить';
  remove.setAttribute('aria-label', 'Удалить из корзины: ' + product.title);
  remove.addEventListener('click', () => {
    removeFromCart(item.id);
    renderCart();
  });

  controls.append(minus, quantity, plus, remove);
  info.append(title, price, controls);
  row.append(image, info);
  return row;
}

// Рисует страницу корзины заново
function renderCart() {
  const list = document.querySelector('#cart-list');
  const empty = document.querySelector('#cart-empty');
  const summary = document.querySelector('#cart-summary');

  list.replaceChildren();
  cart.forEach((item) => list.append(createCartItem(item)));

  const isEmpty = cart.length === 0;
  empty.hidden = !isEmpty;
  summary.hidden = isEmpty;
  if (isEmpty) {
    return;
  }

  const subtotal = getSubtotal();
  const percent = getDiscountPercent();
  const discount = Math.round(subtotal * percent / 100);

  document.querySelector('#cart-total-count').textContent = getCartCount();
  document.querySelector('#cart-subtotal').textContent = formatPrice(subtotal);
  document.querySelector('#cart-discount-row').hidden = percent === 0;
  document.querySelector('#cart-discount-label').textContent = 'Скидка ' + percent + '%';
  document.querySelector('#cart-discount').textContent = '−' + formatPrice(discount);
  document.querySelector('#cart-total').textContent = formatPrice(subtotal - discount);
}

// Страница корзины: кнопки, промокод
function initCartPage() {
  const list = document.querySelector('#cart-list');
  if (!list) {
    return;
  }
  const promoForm = document.querySelector('#promo-form');
  const promoInput = document.querySelector('#promo-input');
  const promoMessage = document.querySelector('#promo-message');

  document.querySelector('#clear-cart').addEventListener('click', () => {
    clearCart();
    renderCart();
  });

  promoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = promoInput.value.trim().toUpperCase();
    if (promoCodes[code]) {
      localStorage.setItem(PROMO_KEY, code);
      promoMessage.textContent = 'Промокод принят: скидка ' + promoCodes[code] + '%.';
      promoMessage.classList.remove('promo__message--error');
    } else {
      localStorage.removeItem(PROMO_KEY);
      promoMessage.textContent = 'Такого промокода нет. Попробуйте STOL10.';
      promoMessage.classList.add('promo__message--error');
    }
    renderCart();
  });

  // Если промокод уже был применён раньше, покажем его в поле
  promoInput.value = localStorage.getItem(PROMO_KEY) || '';
  renderCart();
}
