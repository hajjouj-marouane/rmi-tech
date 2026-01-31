import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  public CART_KEY = 'cart';

  public getCart(): Product[] {
    return JSON.parse(localStorage.getItem(this.CART_KEY) ?? '[]');
  }

  public deleteCart(): void {
    localStorage.removeItem(this.CART_KEY);
  }

  public addProductToCart(product: Product): Product[] {
    const cart = this.getCart();
    let productFound = false;

    for (const p of cart) {
      if (p.id === product.id) {
        productFound = true;
        p.quantity += product.quantity;
        break;
      }
    }

    if (!productFound) {
      cart.push(product);
    }

    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    return cart;
  }

  public removeProductFromCart(product: Product): Product[] {
    const cart = this.getCart().filter(p => p.id !== product.id);
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    return cart;
  }
}
