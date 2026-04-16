import React from "react";
import { motion } from "motion/react";
import { Star, ShoppingCart, CheckCircle2, XCircle, Eye } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
    product: Product;
    onDetails?: (p: Product) => void;
    onAddToCart?: (p: Product) => void;
}

export const ProductCard = ({ product, onDetails, onAddToCart }: ProductCardProps) => (
    <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -10 }}
        className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm group h-full flex flex-col"
    >
        <div className="relative aspect-square overflow-hidden bg-slate-50">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 flex flex-col gap-2">
                {product.discount > 0 && (
                    <div className="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
                        {product.discount}% OFF
                    </div>
                )}
                <div className={`px-2 py-1 rounded-full text-[10px] font-bold shadow-lg flex items-center gap-1 ${product.availability ? "bg-emerald-500 text-white" : "bg-slate-400 text-white"}`}>
                    {product.availability ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {product.availability ? "In Stock" : "Out of Stock"}
                </div>
            </div>
        </div>
        <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{product.category}</span>
                <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-slate-700">{product.rating}</span>
                </div>
            </div>
            <h3 className="font-bold text-slate-900 mb-1 line-clamp-1">{product.name}</h3>
            <p className="text-xs text-slate-400 mb-4">{product.manufacturer}</p>

            <div className="mt-auto">
                <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
                    {product.discount > 0 && (
                        <span className="text-sm text-slate-400 line-through">
                            ${(product.price * (1 + product.discount / 100)).toFixed(2)}
                        </span>
                    )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => onAddToCart?.(product)}
                        disabled={!product.availability}
                        className="bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Add
                    </button>
                    <button
                        onClick={() => onDetails?.(product)}
                        className="bg-slate-50 text-slate-600 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                    >
                        <Eye className="w-4 h-4" />
                        Details
                    </button>
                </div>
            </div>
        </div>
    </motion.div>
);
