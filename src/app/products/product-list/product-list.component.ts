import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductItemComponent } from './product-item/product-item.component';
import { ProductsService } from '../products.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  standalone: true
})
export class ProductListComponent implements OnInit {
  private productsService = inject(ProductsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  products = this.productsService.products;
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");

  ngOnInit(): void {
    this.productsService.getAllProducts().subscribe({
      next: () => this.isLoading.set(false),
      error: (err) => {
        console.error("Error getting all products", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  onNewProduct() {
    this.router.navigate(["new"], { relativeTo: this.route })
  }
}
