import {IProduct} from '../../types/index'


export class Products {
  protected _products: IProduct[] = [];
  protected _product: IProduct | null = null;

  constructor(products: IProduct[] = [], product: IProduct | null = null) {
    this._products = products;
    this._product = product;
  }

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
    return this._product;
  }
}