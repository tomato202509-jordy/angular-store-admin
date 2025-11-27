import { Component, input } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { Cart } from '../../../shared/models/cart.model';

@Component({
  selector: 'app-cart-item',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})
export class CartItemComponent {
  cart = input.required<Cart>();

}
