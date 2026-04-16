import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronRight, ShieldCheck, Star, Minus, Plus, ShoppingCart, XCircle } from "lucide-react";
import { Product } from "../types";

interface ProductDetailPageProps {
    product: Product;
    onBack: () => void;
    onAddToCart: (p: Product, q: number) => void;
}

export const ProductDetailPage = ({ product, onBack, onAddToCart }: ProductDetailPageProps) => {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-500 font-bold mb-8 hover:text-blue-600 transition-colors"
            >
                <ChevronRight className="w-5 h-5 rotate-180" />
                Back to Shop
            </button>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm p-8"
                >
                    <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                {product.category}
                            </span>
                            {product.category === "Tablets" || product.category === "Injections" ? (
                                <div className="bg-rose-50 text-rose-600 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
                                    <ShieldCheck className="w-4 h-4" />
                                    Prescription Required
                                </div>
                            ) : null}
                        </div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">{product.name}</h1>
                        <p className="text-slate-400 font-medium">Manufactured by <span className="text-slate-900">{product.manufacturer}</span></p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className={`w-5 h-5 ${s <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />
                            ))}
                            <span className="font-bold text-slate-900 ml-2">{product.rating}</span>
                        </div>
                        <div className="h-4 w-px bg-slate-200" />
                        <span className="text-slate-500 font-medium">1.2k+ Reviews</span>
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                        <div className="flex items-baseline gap-4 mb-6">
                            <span className="text-4xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
                            {product.discount > 0 && (
                                <>
                                    <span className="text-xl text-slate-400 line-through">
                                        ${(product.price * (1 + product.discount / 100)).toFixed(2)}
                                    </span>
                                    <span className="bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                                        {product.discount}% OFF
                                    </span>
                                </>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-6 mb-8">
                            <div className="flex items-center border border-slate-200 rounded-2xl p-1">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 rounded-xl transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 rounded-xl transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <span className={`font-bold text-sm ${product.availability ? "text-emerald-500" : "text-rose-500"}`}>
                                {product.availability ? "In Stock & Ready to Ship" : "Currently Out of Stock"}
                            </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <button
                                onClick={() => onAddToCart(product, quantity)}
                                disabled={!product.availability}
                                className="bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                            <button
                                disabled={!product.availability}
                                className="bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="border-b border-slate-100 pb-6">
                            <h3 className="font-bold text-slate-900 mb-3">Description</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                This high-quality medicine is formulated to provide effective relief. It is manufactured under strict quality controls to ensure safety and efficacy for all patients.
                            </p>
                        </div>
                        <div className="border-b border-slate-100 pb-6">
                            <h3 className="font-bold text-slate-900 mb-3">Usage Instructions</h3>
                            <ul className="text-slate-500 text-sm space-y-2 list-disc pl-4">
                                <li>Take as directed by your healthcare professional.</li>
                                <li>Do not exceed the recommended daily dosage.</li>
                                <li>Store in a cool, dry place away from direct sunlight.</li>
                            </ul>
                        </div>
                        <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
                            <h3 className="font-bold text-rose-900 mb-2 flex items-center gap-2">
                                <XCircle className="w-5 h-5" />
                                Side Effects & Warnings
                            </h3>
                            <p className="text-rose-700 text-xs leading-relaxed">
                                May cause drowsiness or mild nausea in some patients. Consult your doctor immediately if you experience any severe allergic reactions, persistent headaches, or unusual symptoms. Keep out of reach of children.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
