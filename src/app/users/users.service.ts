import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { User } from "../shared/models/user.model";

@Injectable({
    providedIn: "root"
})
export class UsersService {
    private http = inject(HttpClient);
    users = signal<User[]>([]);

    getAllUsers(): Observable<User[]> {
        return this.http.get<User[]>("https://fakestoreapi.com/users").pipe(tap(data => this.users.set(data)))
    }

    getUserById(id: number): Observable<User> {
        return this.http.get<User>(`https://fakestoreapi.com/users/${id}`)
    }

    deleteUserById(id: number): Observable<void> {
        // pipe() method allows chaining operators to transform, handle, or perform side-effects on an observable.
        // tap() perform side effects without altering the stream.
        return this.http.delete<void>(`https://fakestoreapi.com/users/${id}`).pipe(tap({
            next: () => {
                // for some reason the id turned into string instead
                this.users.set(this.users().filter((user) => user.id !== Number(id)))
            }
        }))
    }

}