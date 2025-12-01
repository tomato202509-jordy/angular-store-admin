import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../products.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { getFieldErrorMessage, ProductField } from '../../shared/utils/form-error-message';
import { imageUrlValidator } from '../../shared/validators/image-url.validator';
import { CommonModule } from '@angular/common';
import { ErrorMessageComponent } from "../../shared/components/error-message/error-message.component";
import { LoaderComponent } from "../../shared/components/loader/loader.component";

@Component({
  selector: 'app-product-edit',
  imports: [ReactiveFormsModule, CommonModule, ErrorMessageComponent, LoaderComponent],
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

  id!: number;
  productField = ProductField;
  isFetchingDataLoading = signal<boolean>(true);
  isUpdatingDataLoading = signal<boolean>(false);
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
        this.isFetchingDataLoading.set(false);
        this.productForm.setValue({
          title: product.title,
          description: product.description,
          price: product.price,
          category: product.category,
          image: product.image
        })
      }, error: (err) => {
        this.isFetchingDataLoading.set(false);
        this.errorMsg.set("Something wrong happened");
        console.error("Error getting product by id", err);
      }
    })

  }

  ngOnInit(): void {
    this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    this.route.params.subscribe((params: Params) => {
      this.isFetchingDataLoading.set(true);
      this.id = params["id"];
      this.loadProduct(Number(this.route.snapshot.paramMap.get("id")));
    })

  }

  onSubmit() {
    this.isUpdatingDataLoading.set(true)
    this.productForm.disable()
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
        this.isUpdatingDataLoading.set(false);
        this.productForm.enable()
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  onCancel() {
    this.router.navigate(["../"], { relativeTo: this.route })
  }
}
