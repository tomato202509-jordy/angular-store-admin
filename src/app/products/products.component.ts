import { Component } from '@angular/core';
import { ProductListComponent } from './product-list/product-list.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [ProductListComponent, RouterOutlet],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  standalone: true,
})
export class ProductsComponent {

}
