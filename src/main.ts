import './scss/styles.scss';
import {Products} from './components/Models/Products'
import { Api } from './components/base/Api';
import {LarekApi} from './components/Models/LarekApi'
import {API_URL} from './utils/constants'
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';

const baseApi = new Api(API_URL);
const productsModel = new Products();
const buyer = new Buyer();
const basketModel = new Basket();

const api = new LarekApi(baseApi);
const apiProducts = await api.getProducts();

productsModel.setProducts(apiProducts.items);

buyer.setAddress('Москва');
buyer.setEmail('111@loc.ru');
buyer.setPayment('card');
buyer.setPhone('71234567890');

const product = productsModel.getProductById('854cef69-976d-4c2a-a18c-2aa45046c390')

if (product) {
  basketModel.addItem(product);
}

console.log('Массив товаров из каталога: ', productsModel.getProducts())
console.log('Покупатель: ', buyer.getData());
console.log('Валидация покупателя: ', buyer.validate());
console.log('Товаров в корзине: ', basketModel.getCount());
console.log('Товары в корзине: ', basketModel.getItems());
console.log('Товаров в корзине на сумму: ', basketModel.getTotalPrice());