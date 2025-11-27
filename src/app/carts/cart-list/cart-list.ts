import { Component, inject, OnInit, signal } from '@angular/core';
import { CartItemComponent } from './cart-item/cart-item.component';
import { CartsService } from '../carts.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-cart-list',
  imports: [CartItemComponent],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.css',
})
export class CartListComponent implements OnInit {
  private cartsService = inject(CartsService)
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  carts = this.cartsService.carts;
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");

  ngOnInit(): void {
    this.cartsService.getAllCarts().subscribe({
      next: () => this.isLoading.set(false),
      error: (err) => {
        console.error("Error getting all users", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }
}
