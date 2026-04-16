export interface Product {
    id: number;
    name: string;
    manufacturer: string;
    price: number;
    discount: number;
    image: string;
    category: string;
    rating: number;
    availability: boolean;
    popularity: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface HealthTip {
    id: number;
    title: string;
    category: string;
    image: string;
    date: string;
    readTime: string;
    desc: string;
    content?: string;
}

export type Page = "home" | "shop" | "lab-tests" | "health-insurance" | "tips" | "health-tip-detail" | "product-detail" | "cart" | "payment" | "SuccessPage" | "tracking" | "login" | "signup" | "forgot-password" | "prescriptions" | "add-product" | "account" | "booking";
