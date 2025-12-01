import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Product } from '../../shared/models/product.model';
import { imageUrlValidator } from '../../shared/validators/image-url.validator';
import { ProductsService } from '../products.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { getFieldErrorMessage, ProductField } from '../../shared/utils/form-error-message';

@Component({
  selector: 'app-product-new',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-new.component.html',
  styleUrl: './product-new.component.css',
  standalone: true
})
export class ProductNewComponent {
  private productsService = inject(ProductsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(FormBuilder);
  getFieldErrorMessage = getFieldErrorMessage;
  productField = ProductField;
  isLoading = signal<boolean>(false);
  errorMsg = signal<string>("");

  productForm = this.formBuilder.nonNullable.group({
    title: ["", [Validators.required, Validators.minLength(3)]],
    description: ["", [Validators.required]],
    category: ["", [Validators.required, Validators.minLength(3)]],
    image: ["", [Validators.required, imageUrlValidator()]],
    price: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(1)])
  })

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true)
    this.productForm.disable()
    const formValue = this.productForm.getRawValue();
    this.productsService.addProduct(formValue.title, formValue.price as number, formValue.description, formValue.category, formValue.image).subscribe({
      next: () => this.onCancel(),
      error: (err) => {
        console.error("Error submitting product", err);
        this.isLoading.set(false);
        this.productForm.enable()
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  onCancel() {
    this.router.navigate(["../"], { relativeTo: this.route })
  }
}
