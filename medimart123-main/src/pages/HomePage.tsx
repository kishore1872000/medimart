import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, ChevronRight, Upload, Quote, Smartphone, Download, Zap, Plus, Calendar as CalendarIcon } from "lucide-react";
import { Page, Product } from "../types";
import { FEATURES, CATEGORIES } from "../data/constants";
import { ProductCard } from "../components/ProductCard";
import doctorImage from "../Assets/landing.png";

interface HomePageProps {
    setPage: (p: Page) => void;
    onProductSelect: (p: Product) => void;
    onAddToCart: (p: Product) => void;
    allProducts: Product[];
}

export const HomePage = ({ setPage, onProductSelect, onAddToCart, allProducts }: HomePageProps) => (
    <main>
        {/* Hero Section */}
        <section className="relative bg-white overflow-hidden py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <ShieldCheck className="w-4 h-4" />
                            <span>100% Genuine Medicines</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                            Order Medicines Online, <span className="text-blue-600">Delivered Safely</span>
                        </h1>
                        <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                            Fast Delivery | Verified Pharmacists | Secure Payments. Get your prescriptions and healthcare essentials delivered to your doorstep.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => setPage("shop")}
                                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2 group"
                            >
                                Shop Now
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => setPage("booking")}
                                className="bg-white text-blue-600 border-2 border-blue-100 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center gap-2 shadow-sm"
                            >
                                <CalendarIcon className="w-5 h-5" />
                                Book Appointment
                            </button>
                            {/* <button
                                onClick={() => setPage("prescriptions")}
                                className="bg-emerald-50 text-emerald-700 border-2 border-emerald-100 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-all flex items-center gap-2"
                            >
                                <Upload className="w-5 h-5" />
                                Upload Prescription
                            </button> */}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl">
                            <img
                                src={doctorImage}
                                alt="Medical Professional"
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-60" />
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-100 rounded-full blur-3xl opacity-60" />
                    </motion.div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURES.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center"
                        >
                            <div className="bg-blue-50 p-3 rounded-xl mb-4">
                                <feature.icon className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                            <p className="text-sm text-slate-500">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Shop by Category</h2>
                        <p className="text-slate-500">Find exactly what you need from our wide range</p>
                    </div>
                    <button onClick={() => setPage("shop")} className="text-blue-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                        View All <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {CATEGORIES.map((cat, idx) => (
                        <motion.button
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setPage("shop")}
                            className="group flex flex-col items-center"
                        >
                            <div className={`w-24 h-24 ${cat.color} rounded-3xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-3`}>
                                <cat.icon className="w-10 h-10" />
                            </div>
                            <span className="font-bold text-slate-700">{cat.name}</span>
                        </motion.button>
                    ))}
                </div>
            </div>
        </section>

        {/* Best Sellers Section */}
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Best Selling Medicines</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">Top-rated and most trusted healthcare products chosen by our customers.</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {allProducts.slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} onDetails={onProductSelect} onAddToCart={onAddToCart} />
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <button
                        onClick={() => setPage("shop")}
                        className="text-blue-600 font-bold border-2 border-blue-600 px-8 py-3 rounded-2xl hover:bg-blue-600 hover:text-white transition-all"
                    >
                        View All Products
                    </button>
                </div>
            </div>
        </section>
        {/* Stats Section */}
        <section className="py-20 bg-blue-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {[
                        { label: "Happy Customers", value: "2M+" },
                        { label: "Verified Pharmacists", value: "500+" },
                        { label: "Medicines Available", value: "25k+" },
                        { label: "Cities Covered", value: "150+" },
                    ].map((stat, idx) => (
                        <div key={idx} className="text-white">
                            <div className="text-4xl lg:text-5xl font-black mb-2">{stat.value}</div>
                            <div className="text-blue-100 text-sm font-bold uppercase tracking-widest">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">Real stories from people who trust MediMart for their healthcare needs.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { name: "Sarah Johnson", role: "Regular Customer", text: "MediMart has completely changed how I manage my monthly medications. The delivery is always on time!", image: "https://i.pravatar.cc/150?u=sarah" },
                        { name: "David Chen", role: "Parent", text: "Finding pediatric medicines late at night was a nightmare until I found MediMart. Their 24/7 support is life-saving.", image: "https://i.pravatar.cc/150?u=david" },
                        { name: "Emma Wilson", role: "Fitness Enthusiast", text: "I love their range of wellness products and vitamins. The discounts make it so affordable to stay healthy.", image: "https://i.pravatar.cc/150?u=emma" },
                    ].map((t, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="bg-slate-50 p-8 rounded-[2.5rem] relative"
                        >
                            <Quote className="absolute top-8 right-8 w-12 h-12 text-blue-100" />
                            <div className="flex items-center gap-4 mb-6">
                                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-2xl object-cover shadow-md" />
                                <div>
                                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                                    <p className="text-xs text-blue-600 font-bold">{t.role}</p>
                                </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed italic">"{t.text}"</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* App Promo Section */}
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-[3rem] overflow-hidden relative">
                    <div className="grid lg:grid-cols-2 items-center">
                        <div className="p-12 lg:p-20 text-white relative z-10">
                            <div className="inline-flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full text-xs font-bold mb-8 uppercase tracking-widest">
                                <Smartphone className="w-4 h-4" />
                                Mobile App Available
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Manage Your Health <span className="text-blue-500">On The Go</span></h2>
                            <p className="text-slate-400 text-lg mb-10">Download the MediMart app for faster checkout, personalized health tips, and exclusive app-only offers.</p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all flex items-center gap-3">
                                    <Download className="w-6 h-6" />
                                    App Store
                                </button>
                                <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-3">
                                    <Zap className="w-6 h-6" />
                                    Google Play
                                </button>
                            </div>
                        </div>
                        <div className="relative h-[400px] lg:h-full overflow-hidden">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[600px] bg-blue-600/20 rounded-full blur-[100px]" />
                            <motion.div
                                initial={{ y: 100 }}
                                whileInView={{ y: 0 }}
                                transition={{ duration: 1 }}
                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 lg:w-80 shadow-2xl rounded-t-[3rem] overflow-hidden border-x-[12px] border-t-[12px] border-slate-800"
                            >
                                <img src="https://picsum.photos/seed/app/400/800" alt="App interface" className="w-full" />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                    <p className="text-slate-500">Everything you need to know about our services.</p>
                </div>
                <div className="space-y-4">
                    {[
                        { q: "How long does delivery take?", a: "Most orders are delivered within 2-4 hours in major cities. Prescription medicines might take up to 24 hours depending on verification." },
                        { q: "Is a prescription required for all medicines?", a: "No, only for Schedule H and H1 drugs as per government regulations. OTC products do not require a prescription." },
                        { q: "How do I return an order?", a: "You can initiate a return through the 'My Orders' section within 7 days of delivery for eligible items." },
                        { q: "Are your pharmacists verified?", a: "Yes, every order is reviewed and packaged by a licensed and verified pharmacist." },
                    ].map((faq, idx) => (
                        <details key={idx} className="group bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-slate-900 list-none">
                                {faq.q}
                                <Plus className="w-5 h-5 text-blue-600 transition-transform group-open:rotate-45" />
                            </summary>
                            <div className="px-6 pb-6 text-slate-500 leading-relaxed text-sm">
                                {faq.a}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    </main>
);
