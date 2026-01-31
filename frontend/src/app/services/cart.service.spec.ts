import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
    // On vide le localStorage avant chaque test pour ne pas mélanger les données
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a product to the cart', () => {
    const mockProduct: Product = { id: 1, name: 'Produit Test', price: 10, quantity: 1 } as any;
    service.addProductToCart(mockProduct);

    const cart = service.getCart();
    expect(cart.length).toBe(1);
    expect(cart[0].id).toBe(1);
  });

  it('should increment quantity if the same product is added twice', () => {
    const mockProduct: Product = { id: 1, name: 'Produit Test', price: 10, quantity: 1 } as any;
    service.addProductToCart(mockProduct);
    service.addProductToCart(mockProduct); // Deuxième ajout

    const cart = service.getCart();
    expect(cart.length).toBe(1);
    expect(cart[0].quantity).toBe(2);
  });

  it('should remove a product from the cart', () => {
    const mockProduct: Product = { id: 1, name: 'Produit Test', price: 10, quantity: 1 } as any;
    service.addProductToCart(mockProduct);
    service.removeProductFromCart(mockProduct);

    const cart = service.getCart();
    expect(cart.length).toBe(0);
  });

  it('should clear the entire cart when deleteCart is called', () => {
    const mockProduct: Product = { id: 1, name: 'Produit Test', price: 10, quantity: 1 } as any;
    service.addProductToCart(mockProduct);
    service.deleteCart();

    expect(service.getCart().length).toBe(0);
  });
});
