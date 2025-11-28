import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Product, Rating } from "../shared/models/product.model";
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
  addProduct(title: string, price: number, description: string, category: string, image: string): Observable<Product> {
    console.log("add product called")
    return this.http.post<Product>("https://fakestoreapi.com/products", {
      title, price, description, category, image
    }).pipe(tap(data => {
      console.log("addProduct response data", data)
      this.products.set(this.products().concat([new Product(data.id, data.title, data.price, data.description, data.category, data.image, new Rating(0, 0))]))
    }))
  }

  // patch
  editProduct(id: number, title: string, price: number, description: string, category: string, image: string): Observable<Product> {
    return this.http.patch<Product>(`https://fakestoreapi.com/products/${id}`, {
      title, price, description, category, image
    }).pipe(tap(data => {
      this.products.set(
        this.products().map((product) => {
          if (product.id !== Number(id)) {
            return product;
          } else {
            return {
              ...product,
              title: title,
              price: price,
              description: description,
              category: category,
              image: image
            }
          }
        })
      )
    }))
  }

  deleteProductById(id: number): Observable<void> {
    return this.http.delete<void>(`https://fakestoreapi.com/products/${id}`).pipe(tap({
      next: () => {
        this.products.set(this.products().filter((product) => product.id !== Number(id)))
      }
    }))
  }
}