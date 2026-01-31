import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { CategoryComponent } from './category.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

describe('CategoryComponent', () => {
  let component: CategoryComponent;
  let fixture: ComponentFixture<CategoryComponent>;
  let apiService: jasmine.SpyObj<ApiService>;
  let router: Router;

  // Ajout de "as any" ici pour éviter les erreurs de propriétés manquantes
  const mockCategory = {
    id: 1,
    name: 'Électronique',
    products: [{ id: 101, name: 'PC Portable' }]
  } as any;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ApiService', ['getCategory']);

    await TestBed.configureTestingModule({
      declarations: [ CategoryComponent ],
      imports: [
        RouterTestingModule.withRoutes([]),
        HttpClientTestingModule
      ],
      providers: [
        { provide: ApiService, useValue: spy },
        {
          provide: ActivatedRoute,
          useValue: { params: of({ id: '1' }) }
        }
      ]
    }).compileComponents();

    apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
    router = TestBed.inject(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoryComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    apiService.getCategory.and.returnValue(Promise.resolve(mockCategory));
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load category and products on init', fakeAsync(() => {
    // Utilisation du mock casté
    apiService.getCategory.and.returnValue(Promise.resolve(mockCategory));

    fixture.detectChanges();
    flush();

    expect(component.category.name).toBe('Électronique');
    expect(component.products.length).toBe(1);
  }));

  it('should navigate to home if category is not found (404)', fakeAsync(() => {
    const navigateSpy = spyOn(router, 'navigate');
    // Cast "as any" ici aussi pour simuler la réponse d'erreur
    apiService.getCategory.and.returnValue(Promise.resolve({ status: 404 } as any));

    fixture.detectChanges();
    flush();

    expect(navigateSpy).toHaveBeenCalledWith(['/']);
  }));

  it('should unsubscribe on destroy', () => {
    fixture.detectChanges();
    // On s'assure que la souscription existe avant de l'espionner
    const unsubscribeSpy = spyOn((component as any).subscription, 'unsubscribe');
    component.ngOnDestroy();
    expect(unsubscribeSpy).toHaveBeenCalled();
  });

  it('should set background color to white', () => {
    component.ngAfterViewInit();
    const bgColor = fixture.debugElement.nativeElement.ownerDocument.body.style.backgroundColor;
    expect(bgColor).toBe('white');
  });
});
