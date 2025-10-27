export interface State {
    user: {
        login: string;
        session: string;
        role_id: number;
    };
    cart: {
        id: string;
        name: string;
        price: number;
        quantity: number;
    }[];
    theme: string;
}

export interface Item {
    id: string ;
    name: string;
    price: number;
    image_url: string;
    description: string;
    category: string;

}

export interface User {
    id: number;
    login: string;
    role_id: number;
    session: string;
}
