import './scss/styles.scss';
import {Products} from './components/Models/Products'
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import {LarekApi} from './components/Models/LarekApi'
import { apiProducts } from './utils/data';
import {API_URL} from './utils/constants'
import { Api } from './components/base/Api';

const baseApi = new Api(API_URL);
const api = new LarekApi(baseApi);

// Проверка Products
const productsModel = new Products();

productsModel.setProducts(apiProducts.items);
console.log('Массив товаров из каталога:', productsModel.getProducts());

const firstProduct = productsModel.getProducts()[0];
const currentProduct = productsModel.getProductById(firstProduct.id)

if (currentProduct) {
  console.log('Товар по ID:', currentProduct);
  productsModel.setProduct(currentProduct);
  console.log('Выбранный товар:', productsModel.getProduct());
}

// Проверка Basket
const basketModel = new Basket();
const secondProduct = productsModel.getProducts()[1];

if (firstProduct) {
  basketModel.addItem(firstProduct);
}  
if (secondProduct) {
  basketModel.addItem(secondProduct);
}  
console.log('Товары в корзине:', basketModel.getItems());
console.log('Количество товаров:', basketModel.getCount());
console.log('Общая стоимость:', basketModel.getTotalPrice());

if (firstProduct) {
  console.log(`Проверка наличия товара: (${firstProduct.title}):`, basketModel.hasItem(firstProduct.id));
  console.log('До удаления товара:', basketModel.getItems());
  basketModel.removeItem(firstProduct);
  console.log('После удаления товара:', basketModel.getItems());
}

productsModel.getProducts().forEach(item => {
  basketModel.addItem(item)
})

console.log('До очистки корзины:', basketModel.getItems());
basketModel.clear();
console.log('После очистки корзины:', basketModel.getItems()); 

// Проверка Buyer
const buyerModel = new Buyer();

buyerModel.setPayment('card');
buyerModel.setAddress('Москва');
console.log('Частичные данные покупателя:', buyerModel.getData());
console.log('Валидация с незаполненными полями:', buyerModel.validate());

buyerModel.setEmail('test@example.com');
buyerModel.setPhone('+79991234567');
console.log('Полные данные:', buyerModel.getData());
console.log('Валидация:', buyerModel.validate());

buyerModel.clear();
console.log('После очистки:', buyerModel.getData());

// Проверка получения данных от сервера
try {
  const apiProductsServer = await api.getProducts();
  productsModel.setProducts(apiProductsServer.items);
  console.log('Массив товаров из каталога от сервера:', productsModel.getProducts());

} catch (error) {
  console.error('Ошибка при загрузке каталога товаров:', error);
}