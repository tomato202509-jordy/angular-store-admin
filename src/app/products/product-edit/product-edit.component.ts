import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../products.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { getFieldErrorMessage, ProductField } from '../../shared/utils/form-error-message';
import { Product } from '../../shared/models/product.model';
import { imageUrlValidator } from '../../shared/validators/image-url.validator';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-edit',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.css',
  standalone: true,
})
export class ProductEditComponent implements OnInit {
  private productsService = inject(ProductsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(FormBuilder);
  getFieldErrorMessage = getFieldErrorMessage;
  // product = signal<Product | null>(null);
  id!: number;
  productField = ProductField;
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");

  productForm = this.formBuilder.nonNullable.group({
    title: ["", [Validators.required, Validators.minLength(3)]],
    description: ["", [Validators.required]],
    category: ["", [Validators.required, Validators.minLength(3)]],
    image: ["", [Validators.required, imageUrlValidator()]],
    price: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(1)])
  })

  loadProduct(id: number) {
    this.productsService.getProductById(id).subscribe({
      next: (product) => {
        this.isLoading.set(false);
        this.productForm.setValue({
          title: product.title,
          description: product.description,
          price: product.price,
          category: product.category,
          image: product.image
        })
      }, error: (err) => {
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
        console.error("Error getting product by id", err);
      }
    })

  }

  ngOnInit(): void {
    this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    this.route.params.subscribe((params: Params) => {
      this.isLoading.set(true);
      this.id = params["id"];
      this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    })
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const formValue = this.productForm.getRawValue();
    this.productsService.editProduct(
      this.id,
      formValue.title,
      formValue.price as number,
      formValue.description,
      formValue.category,
      formValue.image
    ).subscribe({
      next: () => this.onCancel(),
      error: (err) => {
        console.error("Error submitting product", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  onCancel() {
    this.router.navigate(["../"], { relativeTo: this.route })
  }
}
