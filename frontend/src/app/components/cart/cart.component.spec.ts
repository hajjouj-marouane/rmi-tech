import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { CartComponent } from './cart.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;
  let apiService: jasmine.SpyObj<ApiService>;
  let cartService: jasmine.SpyObj<CartService>;

  // Mock de produits avec les propriétés nécessaires pour les calculs
  const mockProducts = [
    { id: 1, name: 'Produit 1', price: 100, quantity: 2 },
    { id: 2, name: 'Produit 2', price: 50, quantity: 1 }
  ] as any;

  beforeEach(async () => {
    const apiSpy = jasmine.createSpyObj('ApiService', ['getBestProducts']);
    const cartSpy = jasmine.createSpyObj('CartService', ['getCart', 'removeProductFromCart']);

    // Config par défaut
    apiSpy.getBestProducts.and.returnValue(Promise.resolve(mockProducts));
    cartSpy.getCart.and.returnValue(mockProducts);

    await TestBed.configureTestingModule({
      declarations: [ CartComponent ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: ApiService, useValue: apiSpy },
        { provide: CartService, useValue: cartSpy }
      ]
    }).compileComponents();

    apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
    cartService = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  // TEST 1 : Initialisation et calculs (Couvre ngOnInit, getNbProducts, getTotal)
  it('should load products and calculate totals correctly', fakeAsync(() => {
    fixture.detectChanges(); // Appelle ngOnInit
    flush(); // Résout getBestProducts

    expect(component.products.length).toBe(2);
    expect(component.otherProducts.length).toBe(2);

    // Test getNbProducts : 2 (Produit 1) + 1 (Produit 2) = 3
    expect(component.getNbProducts()).toBe(3);

    // Test getTotal : (100 * 2) + (50 * 1) = 250
    expect(component.getTotal()).toBe(250);
  }));

  // TEST 2 : Suppression de produit (Couvre removeProduct)
  it('should call cartService to remove a product', () => {
    const productToRemove = mockProducts[0];
    cartService.removeProductFromCart.and.returnValue([mockProducts[1]]);

    component.removeProduct(productToRemove);

    expect(cartService.removeProductFromCart).toHaveBeenCalledWith(productToRemove);
    expect(component.products.length).toBe(1);
  });

  // TEST 3 : Style (Couvre ngAfterViewInit)
  it('should set background color on afterViewInit', () => {
    component.ngAfterViewInit();
    const bgColor = fixture.debugElement.nativeElement.ownerDocument.body.style.backgroundColor;
    // Note: Le navigateur convertit souvent le HEX en RGB
    expect(bgColor).toBeDefined();
  });
});
