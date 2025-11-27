import { Component, input } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { Product } from '../../../shared/models/product.model';

@Component({
  selector: 'app-product-item',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.css',
  standalone: true
})
export class ProductItemComponent {
  product = input.required<Product>()
}
