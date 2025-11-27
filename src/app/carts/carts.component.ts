import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartListComponent } from './cart-list/cart-list';

@Component({
  selector: 'app-carts',
  imports: [RouterOutlet, CartListComponent],
  templateUrl: './carts.component.html',
  styleUrl: './carts.component.css',
})
export class CartsComponent {

}
