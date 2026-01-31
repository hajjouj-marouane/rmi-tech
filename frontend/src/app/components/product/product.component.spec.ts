import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { ProductComponent } from './product.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { LOCALE_ID, ElementRef } from '@angular/core';

describe('ProductComponent', () => {
  let component: ProductComponent;
  let fixture: ComponentFixture<ProductComponent>;
  let apiService: jasmine.SpyObj<ApiService>;
  let cartService: jasmine.SpyObj<CartService>;
  let router: Router;

  const mockProduct = {
    id: 1,
    name: 'Produit Test',
    price: 10,
    image: 'test.jpg',
    quantity: 1
  } as any;

  beforeEach(async () => {
    const apiSpy = jasmine.createSpyObj('ApiService', ['getBestProducts', 'getProduct']);
    const cartSpy = jasmine.createSpyObj('CartService', ['addProductToCart']);

    apiSpy.getBestProducts.and.returnValue(Promise.resolve([mockProduct]));
    apiSpy.getProduct.and.returnValue(Promise.resolve(mockProduct));

    await TestBed.configureTestingModule({
      declarations: [ ProductComponent ],
      imports: [
        RouterTestingModule.withRoutes([]),
        HttpClientTestingModule
      ],
      providers: [
        { provide: ApiService, useValue: apiSpy },
        { provide: CartService, useValue: cartSpy },
        { provide: LOCALE_ID, useValue: 'fr' },
        {
          provide: ActivatedRoute,
          useValue: { params: of({ id: '1' }) }
        }
      ]
    }).compileComponents();

    apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
    cartService = TestBed.inject(CartService) as jasmine.SpyObj<CartService>;
    router = TestBed.inject(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductComponent);
    component = fixture.componentInstance;

    // On mock l'élément natif du slider pour éviter les erreurs de style
    component.imgSlider = new ElementRef({ style: { transform: '' } });
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  // TEST 1 : Initialisation et 404
  it('should navigate to home on 404', fakeAsync(() => {
    const navigateSpy = spyOn(router, 'navigate');
    apiService.getProduct.and.returnValue(Promise.resolve({ status: 404 } as any));

    fixture.detectChanges();
    flush();

    expect(navigateSpy).toHaveBeenCalledWith(['/']);
  }));

  // TEST 2 : Ajout au panier
  it('should add product to cart and navigate', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.product = { ...mockProduct };

    component.addToCart();

    expect(cartService.addProductToCart).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/cart']);
  });

  // TEST 3 : Slider - Next / Prev / GoTo (Couvre toute la logique du slider)
  it('should handle image slider navigation', () => {
    component.imageToShow = 1;

    component.next(); // 1 -> 2
    expect(component.imageToShow).toBe(2);

    component.next(); // 2 -> 3
    component.next(); // 3 -> 1 (boucle)
    expect(component.imageToShow).toBe(1);

    component.prev(); // 1 -> 3 (boucle arrière)
    expect(component.imageToShow).toBe(3);

    component.goTo(2);
    expect(component.imageToShow).toBe(2);
  });

  // TEST 4 : Nettoyage (Couvre ngOnDestroy)
  it('should unsubscribe on destroy', () => {
    fixture.detectChanges();
    const subSpy = spyOn((component as any).subscription, 'unsubscribe');
    component.ngOnDestroy();
    expect(subSpy).toHaveBeenCalled();
  });

  // TEST 5 : Style (Couvre ngAfterViewInit)
  it('should set background color', () => {
    component.ngAfterViewInit();
    const bgColor = fixture.debugElement.nativeElement.ownerDocument.body.style.backgroundColor;
    expect(bgColor).toBe('white');
  });
});
