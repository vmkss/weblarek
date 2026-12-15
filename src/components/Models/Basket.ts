import { IProduct } from '../../types/index';

export class Basket {
  protected _items: IProduct[] = [];

  constructor(items: IProduct[] = []) {
    this._items = items;
  }

  getItems(): IProduct[] {
    return this._items;
  }

  addItem(item: IProduct): void {
    if (!this.hasItem(item.id)) {
      this._items.push(item);
    }
  }

  removeItem(item: IProduct): void {
    this._items = this._items.filter((basketItem) => basketItem.id !== item.id);
  }

  clear(): void {
    this._items = [];
  }

  getTotalPrice(): number {
    return this._items.reduce((total, item) => total + (item.price ?? 0), 0);
  }

  getCount(): number {
    return this._items.length;
  }

  hasItem(id: string): boolean {
    return this._items.some((item) => item.id === id);
  }
}
