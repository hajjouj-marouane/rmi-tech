import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Category } from '../../models/category.model';
import { Title } from '@angular/platform-browser';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit, OnDestroy, AfterViewInit {

  category!: Category;
  products: Product[] = [];

  private subscription!: Subscription;

  constructor(
    private readonly title: Title,
    private readonly api: ApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly elementRef: ElementRef
  ) {}

  public ngOnInit(): void {
    this.subscription = this.route.params.subscribe(params => {
      this.api.getCategory(params['id']).then((category: Category | Response) => {
        if ((category as Response)?.status === 404) {
          this.router.navigate(['/']);
          return;
        }

        this.category = category as Category;
        this.title.setTitle(`${this.category.name} - Tech & Buy`);
        // @ts-ignore
        this.products = this.category.products;
      });
    });
  }

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  public ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = 'white';
  }
}
