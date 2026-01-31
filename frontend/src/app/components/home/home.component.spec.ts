import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ApiService } from '../../services/api.service';
import { Title } from '@angular/platform-browser';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let apiService: jasmine.SpyObj<ApiService>;

  // Simulation de données produits
  const mockProducts = [
    { id: 1, name: 'Produit Test', price: 10, category: 'test', image: '' }
  ];

  beforeEach(async () => {
    // Création d'un "Spy" pour simuler l'ApiService
    const spy = jasmine.createSpyObj('ApiService', ['getBestProducts', 'getSuggestedProducts']);

    // On force les méthodes à retourner des promesses résolues
    spy.getBestProducts.and.returnValue(Promise.resolve(mockProducts));
    spy.getSuggestedProducts.and.returnValue(Promise.resolve(mockProducts));

    await TestBed.configureTestingModule({
      declarations: [ HomeComponent ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: ApiService, useValue: spy },
        Title
      ]
    })
    .compileComponents();

    apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  // TEST 1 : Couverture de ngOnInit (Promises)
  it('should load products on initialization', fakeAsync(() => {
    fixture.detectChanges(); // Appelle ngOnInit

    flush(); // Aspire les tâches asynchrones (.then)

    expect(component.bestProducts).toEqual(mockProducts as any);
    expect(component.suggestedProducts).toEqual(mockProducts as any);
  }));

  // TEST 2 : Couverture de ngAfterViewInit
  it('should set background color to white', () => {
    component.ngAfterViewInit();
    const bodyStyle = fixture.debugElement.nativeElement.ownerDocument.body.style.backgroundColor;
    expect(bodyStyle).toBe('white');
  });
});
