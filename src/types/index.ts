export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

export type TPayment = 'card' | 'cash' | '';

export interface IBuyer {
  payment: TPayment;
  address: string;
  phone: string;
  email: string;
}

export interface IFormErrors {
  payment?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface IProductsResponse {
  items: IProduct[];
}

export interface IOrderRequest extends IBuyer {
  totalPrise: number;
  items: string[];
}

export interface IOrderResponse {
  id: string;
  total: string;
}