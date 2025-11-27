import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Cart } from "../shared/models/cart.model";
import { Observable, tap } from "rxjs";
import { core } from "@angular/compiler";

@Injectable({
  providedIn: "root"
})
export class CartsService {
  private http = inject(HttpClient);
  carts = signal<Cart[]>([]);

  getAllCarts(): Observable<Cart[]> {
    return this.http.get<Cart[]>("https://fakestoreapi.com/carts").pipe(tap(data => this.carts.set(data)))
  }

  getCartById(id: number): Observable<Cart> {
    return this.http.get<Cart>(`https://fakestoreapi.com/carts/${id}`)
  }

  deleteCartById(id: number): Observable<void> {
    // pipe() method allows chaining operators to transform, handle, or perform side-effects on an observable.
    // tap() perform side effects without altering the stream.
    return this.http.delete<void>(`https://fakestoreapi.com/carts/${id}`).pipe(tap({
      next: () => {
        this.carts.set(this.carts().filter((cart) => cart.id !== Number(id)))
      }
    }))
  }
}