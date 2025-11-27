import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Product } from "../shared/models/product.model";
import { Observable, tap } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class ProductsService {
  private http = inject(HttpClient);
  products = signal<Product[]>([]);

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>("https://fakestoreapi.com/products").pipe(tap(data => this.products.set(data)))
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`https://fakestoreapi.com/products/${id}`)
  }

  // post

  // patch

  deleteProductById(id: number): Observable<void> {
    return this.http.delete<void>(`https://fakestoreapi.com/products/${id}`).pipe(tap({
      next: () => {
        this.products.set(this.products().filter((product) => product.id !== Number(id)))
      }
    }))
  }
}