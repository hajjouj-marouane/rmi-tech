import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Product } from '../../models/product.model';
import { Subscription } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit, OnDestroy, AfterViewInit {

  product!: Product;
  bestProducts: Product[] = [];
  errorMessage: string = ''; // message d'erreur

  @ViewChild('imgSlider') imgSlider!: ElementRef;

  private subscription!: Subscription;
  public imageToShow = 1;
  public quantityToAdd: number = 1; // quantité que l'utilisateur veut ajouter

  constructor(
    private readonly cart: CartService,
    private readonly title: Title,
    private readonly api: ApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly elementRef: ElementRef
  ) { }

  public ngOnInit(): void {
    this.api.getBestProducts().then(products => {
      this.bestProducts = products;
    });

    this.subscription = this.route.params.subscribe(params => {
      this.api.getProduct(params['id']).then((product: Product | Response) => {
        if ((product as Response)?.status === 404) {
          this.router.navigate(['/']);
          return;
        }

        this.product = product as Product;
        this.product.stock = 10; // stock par défaut
        this.title.setTitle(`${this.product.name} - Tech & Buy`);
      });
    });
  }

  public addToCart(): void {
    if (this.quantityToAdd > this.product.stock) {
      this.errorMessage = `Quantité trop grande ! Stock disponible : ${this.product.stock}`;
      return;
    }

    // Ajouter le produit avec la quantité choisie
    this.product.quantity = this.quantityToAdd;
    this.cart.addProductToCart(this.product);

    // Réinitialiser le message d'erreur
    this.errorMessage = '';

    // Rediriger vers le panier
    this.router.navigateByUrl('/cart');
  }

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  public ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = 'white';
  }

  public next(): void {
    this.imageToShow = this.imageToShow >= 3 ? 1 : this.imageToShow + 1;
    this.updateSlider();
  }

  public prev(): void {
    this.imageToShow = this.imageToShow <= 1 ? 3 : this.imageToShow - 1;
    this.updateSlider();
  }

  public goTo(n: number): void {
    this.imageToShow = n;
    this.updateSlider();
  }

  private updateSlider(): void {
    this.imgSlider.nativeElement.style.transform =
      `translateX(-${(this.imageToShow - 1) * 100}%)`;
  }
}
