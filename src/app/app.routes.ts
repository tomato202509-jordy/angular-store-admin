import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { UserDetailComponent } from './users/user-detail/user-detail.component';
import { UserStartComponent } from './users/user-start/user-start.component';
// import { CartsComponent } from './carts/carts.component';
// import { CartStartComponent } from './carts/cart-start/cart-start.component';
// import { CartDetailComponent } from './carts/cart-detail/cart-detail.component';
import { ProductsComponent } from './products/products.component';
import { ProductStartComponent } from './products/product-start/product-start.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { ProductNewComponent } from './products/product-new/product-new.component';
import { ProductEditComponent } from './products/product-edit/product-edit.component';

export const routes: Routes = [
    { path: "", redirectTo: "/products", pathMatch: "full" },
    {
        path: "users", component: UsersComponent, children: [
            { path: "", component: UserStartComponent },
            { path: ":id", component: UserDetailComponent },
        ]
    },
    // {
    //     path: "carts", component: CartsComponent, children: [
    //         { path: "", component: CartStartComponent },
    //         { path: ":id", component: CartDetailComponent }
    //     ]
    // },
    {
        path: "products", component: ProductsComponent, children: [
            { path: "", component: ProductStartComponent },
            { path: "new", component: ProductNewComponent },
            { path: ":id", component: ProductDetailComponent },
            { path: ":id/edit", component: ProductEditComponent }
        ]
    }
];
