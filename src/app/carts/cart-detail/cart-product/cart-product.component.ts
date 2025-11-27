import { Component, effect, input } from '@angular/core';
import { Product } from '../../../shared/models/product.model';
import { CartProduct } from '../../../shared/models/cart.model';

@Component({
  selector: 'app-cart-product',
  imports: [],
  templateUrl: './cart-product.component.html',
  styleUrl: './cart-product.component.css',
})
export class CartProductComponent {
  cartProduct = input.required<CartProduct>();

}
