// Категории
const categoryNames = {
  desk: 'Письменные',
  dining: 'Обеденные',
  coffee: 'Журнальные',
  bar: 'Ресторанные'
};

// 10 товаров. У всех одинаковые свойства.
// image — начало имени файла в папке images.
// badge — метка на карточке
const products = [
  { id: 1, title: 'Письменный стол «Рейка»', category: 'desk', price: 14900, isAvailable: true,
    image: 'reika-oak', badge: 'hit', oldPrice: null, popular: true,
    description: 'Лаконичный стол из дуба с широкой столешницей и узкими боковыми опорами.' },
  { id: 2, title: 'Обеденный стол «Тополь»', category: 'dining', price: 21500, isAvailable: true,
    image: 'topolya', badge: null, oldPrice: null, popular: false,
    description: 'Стол на шесть персон 1600×800 мм. Массив ясеня, масляное покрытие.' },
  { id: 3, title: 'Журнальный стол «Луна»', category: 'coffee', price: 7900, isAvailable: true,
    image: 'luna', badge: 'discount', oldPrice: 9900, popular: true,
    description: 'Круглая столешница 90 см на четырёх наклонных ножках.' },
  { id: 4, title: 'Письменный стол «Штурман»', category: 'desk', price: 18700, isAvailable: true,
    image: 'shturman', badge: null, oldPrice: null, popular: false,
    description: 'Рабочий стол с тумбой на три ящика и кабель-каналом под столешницей.' },
  { id: 5, title: 'Барный стол «Мостик»', category: 'bar', price: 12400, isAvailable: true,
    image: 'mostik', badge: null, oldPrice: null, popular: false,
    description: 'Высота 105 см, подножка из стали. Подходит для кухни-гостиной.' },
  { id: 6, title: 'Раскладной стол «Трансформер»', category: 'dining', price: 16300, isAvailable: true,
    image: 'transformer', badge: 'new', oldPrice: null, popular: true,
    description: 'Из 80 в 140 см за десять секунд: боковые створки поднимаются без инструмента.' },
  { id: 7, title: 'Журнальный стол «Квадро»', category: 'coffee', price: 8600, isAvailable: true,
    image: 'quadro', badge: null, oldPrice: null, popular: false,
    description: 'Квадратная столешница 70 см из ясеня. Ножки можно снять для перевозки.' },
  { id: 8, title: 'Обеденный стол «Круг»', category: 'dining', price: 19800, isAvailable: false,
    image: 'krug', badge: null, oldPrice: null, popular: false,
    description: 'Круглый стол 110 см на одной опоре. Сейчас нет в наличии.' },
  { id: 9, title: 'Детский стол «Малыш»', category: 'desk', price: 6900, isAvailable: true,
    image: 'malysh', badge: 'new', oldPrice: null, popular: false,
    description: 'Низкий стол для занятий. Скруглённые углы, безопасное масло.' },
  { id: 10, title: 'Барная стойка «Стойка»', category: 'bar', price: 15200, isAvailable: true,
    image: 'stoika', badge: null, oldPrice: null, popular: false,
    description: 'Узкая стойка 130×40 см с полкой для бутылок и стаканов.' }
];


// Цену показываем с пробелами: 14900 -> «14 900 ₽»
function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function findProduct(id) {
  return products.find((product) => product.id === id);
}