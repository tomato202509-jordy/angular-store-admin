import { Component, inject, OnInit, signal } from '@angular/core';
import { DropdownDirective } from '../../shared/directive/dropdown';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { CartsService } from '../carts.service';
import { Cart } from '../../shared/models/cart.model';
import { CartProductComponent } from './cart-product/cart-product.component';

@Component({
  selector: 'app-cart-detail',
  imports: [DropdownDirective, CartProductComponent],
  templateUrl: './cart-detail.component.html',
  styleUrl: './cart-detail.component.css',
})
export class CartDetailComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cartsService = inject(CartsService);

  cart = signal<Cart | null>(null);
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");
  id!: number;

  loadCart(id: number) {
    this.cartsService.getCartById(id).subscribe({
      next: (data) => {
        console.log("cart data", data)
        this.cart.set(data);
        this.isLoading.set(false);
      }, error: (err) => {
        console.error("Error getting cart by id", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  ngOnInit(): void {
    this.loadCart(Number(this.route.snapshot.paramMap.get("id")))
    this.route.params.subscribe((params: Params) => {
      this.cart.set(null);
      this.isLoading.set(true);
      this.id = params["id"];
      this.loadCart(Number(this.route.snapshot.paramMap.get("id")))
    })
  }

  onDeleteCart() {
    this.cartsService.deleteCartById(this.id).subscribe({
      next: () => {
        this.router.navigate(["/carts"])
      }, error: (err) => {
        console.log("error deleting card by id", err);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }
}
