import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThanksComponent } from './thanks.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('ThanksComponent', () => {
  let component: ThanksComponent;
  let fixture: ComponentFixture<ThanksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThanksComponent ],
      imports: [ RouterTestingModule ] // Nécessaire pour le bouton "Retour à l'accueil"
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThanksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
