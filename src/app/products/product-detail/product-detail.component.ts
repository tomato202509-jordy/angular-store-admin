import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ProductsService } from '../products.service';
import { Product } from '../../shared/models/product.model';
import { ErrorMessageComponent } from "../../shared/components/error-message/error-message.component";
import { LoaderComponent } from "../../shared/components/loader/loader.component";

@Component({
  selector: 'app-product-detail',
  imports: [ErrorMessageComponent, LoaderComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
  standalone: true,
})
export class ProductDetailComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);

  product = signal<Product | null>(null);
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");
  id!: number;

  loadProduct(id: number) {
    this.productsService.getProductById(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.isLoading.set(false);
      }, error: (err) => {
        console.error("Error getting product by id", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  ngOnInit(): void {
    this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    this.route.params.subscribe((params: Params) => {
      this.product.set(null);
      this.isLoading.set(true);
      this.id = params["id"];
      this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    })
  }

  onEditProduct() {
    this.router.navigate(["edit"], { relativeTo: this.route })
  }

  onDeleteProduct() {
    this.productsService.deleteProductById(this.id).subscribe({
      next: () => {
        this.router.navigate(["/products"]);
      }, error: (err) => {
        console.log("error deleting product by id", err);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }
}
