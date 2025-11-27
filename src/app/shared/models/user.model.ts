export class User {
    constructor(
        public address: Address,
        public id: number,
        public email: string,
        public username: string,
        public password: string,
        public name: Name,
        public phone: string
    ) {}
}

export const UserImageUrl = "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp"

class Name {
    constructor(
        public firstname: string,
        public lastname: string
    ) {}   
}

class Address {
    constructor(
        public city: string,
        public street: string,
        public number: number,
        public zipcode: string,
        public geolocation: Geo
    ) {}
}

class Geo {
    constructor(
        public lat: string,
        public long: string
    ) {}
}