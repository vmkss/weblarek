import {IProduct} from '../../types/index'


export class Products {
  protected _products: IProduct[] = [];
  protected _product: IProduct | null = null;

  constructor() {}

  setProducts(items: IProduct[]): void {
    this._products = items;
  }

  getProducts(): IProduct[] {
    return this._products;
  }

  getProductById(id: string): IProduct | undefined {
    return this._products.find((item) => item.id === id);
  }

  setProduct(item: IProduct | null): void {
    this._product = item;
  }

  getProduct(): IProduct | null {
    if (!this._product) {
      return null;
    }

    const actualProduct = this.getProductById(this._product.id);
    if (!actualProduct) {
      this._product = null; // Сбрасываем выбор, если товар удалён из каталога
      return null;
    }

    this._product = actualProduct;
    return actualProduct;
  }

}