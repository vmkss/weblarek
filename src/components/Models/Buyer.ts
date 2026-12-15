import { IBuyer, IFormErrors, TPayment } from '../../types/index';

export class Buyer {
  protected _payment: TPayment = '';
  protected _address: string = '';
  protected _phone: string = '';
  protected _email: string = '';

  setPayment(value: TPayment): void {
    this._payment = value;
  }

  setAddress(value: string): void {
    this._address = value;
  }

  setPhone(value: string): void {
    this._phone = value;
  }

  setEmail(value: string): void {
    this._email = value;
  }

  getData(): IBuyer {
    return {
      payment: this._payment,
      address: this._address,
      phone: this._phone,
      email: this._email,
    };
  }

  clear(): void {
    this._payment = '';
    this._address = '';
    this._phone = '';
    this._email = '';
  }

  validate(): IFormErrors {
    const errors: IFormErrors = {};

    if (!this._payment) {
      errors.payment = 'Необходимо выбрать способ оплаты';
    }
    if (!this._address.trim()) {
      errors.address = 'Необходимо указать адрес доставки';
    }
    if (!this._email.trim()) {
      errors.email = 'Необходимо указать email';
    }
    if (!this._phone.trim()) {
      errors.phone = 'Необходимо указать телефон';
    }

    return errors;
  }
}
