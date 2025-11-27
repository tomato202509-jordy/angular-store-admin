import { Product } from "./product.model";

export class Cart {
    constructor(
        public id: number,
        public userId: number,
        public date: string,
        public products: CartProduct[]
    ) { }
}

export class CartProduct {
    constructor(
        public productId: number,
        public quantity: number
    ) { }
}