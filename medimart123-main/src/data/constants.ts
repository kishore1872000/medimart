import { Pill, Droplets, Syringe, Stethoscope, HeartPulse, ShieldCheck, Clock, Truck, Lock } from "lucide-react";
import { Product } from "../types";

export const CATEGORIES = [
    { name: "Tablets", icon: Pill, color: "bg-blue-100 text-blue-600" },
    { name: "Syrups", icon: Droplets, color: "bg-emerald-100 text-emerald-600" },
    { name: "Injections", icon: Syringe, color: "bg-purple-100 text-purple-600" },
    { name: "Medical Devices", icon: Stethoscope, color: "bg-orange-100 text-orange-600" },
    { name: "Personal Care", icon: HeartPulse, color: "bg-rose-100 text-rose-600" },
];

export const ALL_PRODUCTS: Product[] = [
    { id: 1, name: "Paracetamol 500mg", manufacturer: "GSK Pharma", price: 12.50, discount: 10, image: "https://picsum.photos/seed/pill1/400/400", category: "Tablets", rating: 4.8, availability: true, popularity: 95 },
    { id: 2, name: "Cough Syrup Plus", manufacturer: "Abbott Labs", price: 24.99, discount: 15, image: "https://picsum.photos/seed/syrup1/400/400", category: "Syrups", rating: 4.5, availability: true, popularity: 88 },
    { id: 3, name: "Digital Thermometer", manufacturer: "Omron Healthcare", price: 45.00, discount: 5, image: "https://picsum.photos/seed/device1/400/400", category: "Medical Devices", rating: 4.9, availability: true, popularity: 92 },
    { id: 4, name: "Vitamin C Gummies", manufacturer: "Nature's Way", price: 18.75, discount: 20, image: "https://picsum.photos/seed/vit1/400/400", category: "Personal Care", rating: 4.7, availability: false, popularity: 85 },
    { id: 5, name: "Ibuprofen 200mg", manufacturer: "Pfizer", price: 15.00, discount: 0, image: "https://picsum.photos/seed/pill2/400/400", category: "Tablets", rating: 4.6, availability: true, popularity: 90 },
    { id: 6, name: "Antiseptic Liquid", manufacturer: "Dettol", price: 8.99, discount: 5, image: "https://picsum.photos/seed/liq1/400/400", category: "Personal Care", rating: 4.9, availability: true, popularity: 98 },
    { id: 7, name: "Insulin Pen", manufacturer: "Novo Nordisk", price: 120.00, discount: 10, image: "https://picsum.photos/seed/inj1/400/400", category: "Injections", rating: 4.8, availability: true, popularity: 75 },
    { id: 8, name: "Blood Pressure Monitor", manufacturer: "Omron Healthcare", price: 85.00, discount: 12, image: "https://picsum.photos/seed/device2/400/400", category: "Medical Devices", rating: 4.7, availability: true, popularity: 80 },
];

export const FEATURES = [
    { title: "Verified Medicines", desc: "100% authentic products", icon: ShieldCheck },
    { title: "24/7 Support", desc: "Expert help anytime", icon: Clock },
    { title: "Fast Delivery", desc: "Safe & quick shipping", icon: Truck },
    { title: "Secure Payments", desc: "Encrypted transactions", icon: Lock },
];

export const HEALTH_TIPS = [
    {
        id: 1,
        title: "5 Essential Vitamins for Immune Support",
        category: "Nutrition",
        image: "https://images.unsplash.com/photo-1707129785947-ddc627a8bab9?auto=format&fit=crop&q=80&w=800",
        date: "Feb 24, 2026",
        readTime: "5 min read",
        desc: "Discover the key vitamins your body needs to stay resilient against seasonal illnesses.",
        content: "Vitamins play a crucial role in maintaining a healthy immune system. Vitamin C is well-known for its antioxidant properties, but Vitamin D and Zinc are equally important..."
    },
    {
        id: 2,
        title: "How to Manage Stress in a Fast-Paced World",
        category: "Mental Health",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
        date: "Feb 22, 2026",
        readTime: "8 min read",
        desc: "Practical techniques and mindfulness exercises to help you find balance and peace.",
        content: "Stress management is essential for mental and physical health. Techniques like deep breathing, meditation, and regular exercise can significantly reduce stress levels..."
    },
    {
        id: 3,
        title: "The Importance of Regular Health Checkups",
        category: "Wellness",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
        date: "Feb 20, 2026",
        readTime: "6 min read",
        desc: "Why preventive care is the most effective way to maintain long-term health.",
        content: "Regular checkups can help find problems before they start. They also can help find problems early, when your chances for treatment and cure are better..."
    }
];

export const LAB_TESTS = [
    { id: 1, name: "Basic Full Body Checkup", tests: "60+ Tests Included", price: 49.99, originalPrice: 99.99, image: "https://picsum.photos/seed/lab1/400/400", popular: true },
    { id: 2, name: "Advanced Cardiac Profile", tests: "25+ Tests Included", price: 79.99, originalPrice: 129.99, image: "https://picsum.photos/seed/lab2/400/400", popular: false },
    { id: 3, name: "Diabetic Care Package", tests: "15+ Tests Included", price: 29.99, originalPrice: 59.99, image: "https://picsum.photos/seed/lab3/400/400", popular: true },
    { id: 4, name: "Comprehensive Thyroid Profile", tests: "5+ Tests Included", price: 19.99, originalPrice: 39.99, image: "https://picsum.photos/seed/lab4/400/400", popular: false },
];

export const INSURANCE_PLANS = [
    { id: 1, name: "Silver Individual Plan", coverage: "Up to $50,000", premium: "From $15/mo", features: ["1,000+ Hospitals", "Cashless Treatment", "No Pre-policy Checkup"], color: "bg-slate-50 border-slate-200" },
    { id: 2, name: "Gold Family Floater", coverage: "Up to $200,000", premium: "From $45/mo", features: ["5,000+ Hospitals", "Maternity Cover", "OPD Consultations"], color: "bg-blue-50 border-blue-200", popular: true },
    { id: 3, name: "Platinum Premier Plan", coverage: "Up to $500,000", premium: "From $85/mo", features: ["10,000+ Hospitals", "International Coverage", "Air Ambulance"], color: "bg-emerald-50 border-emerald-200" },
];
