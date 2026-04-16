import React from "react";
import { motion } from "motion/react";
import { ShoppingCart, Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "../types";

interface CartPageProps {
    items: CartItem[];
    onUpdateQuantity: (id: number, q: number) => void;
    onRemove: (id: number) => void;
    onContinueShopping: () => void;
    onCheckout: () => void;
}

export const CartPage = ({
    items,
    onUpdateQuantity,
    onRemove,
    onContinueShopping,
    onCheckout
}: CartPageProps) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharges = subtotal > 50 ? 0 : 5;
    const total = subtotal + deliveryCharges;

    if (items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
                <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                    <ShoppingCart className="w-10 h-10 text-slate-400" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mb-4">Your cart is empty</h1>
                <p className="text-slate-500 mb-10 max-w-md mx-auto">Looks like you haven't added any medicines yet. Start exploring our shop to find what you need.</p>
                <button
                    onClick={onContinueShopping}
                    className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                >
                    Start Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-12">Shopping Cart</h1>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center gap-6"
                        >
                            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1 text-center sm:text-left">
                                <h3 className="font-bold text-slate-900 text-lg mb-1">{item.name}</h3>
                                <p className="text-sm text-slate-400 mb-4">{item.manufacturer}</p>
                                <div className="flex items-center justify-center sm:justify-start gap-4">
                                    <div className="flex items-center border border-slate-200 rounded-xl p-1">
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
                                        >
                                            <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="w-10 text-center font-bold text-slate-900 text-sm">{item.quantity}</span>
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => onRemove(item.id)}
                                        className="text-rose-500 hover:text-rose-600 transition-colors p-2"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xl font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                                <p className="text-xs text-slate-400">${item.price.toFixed(2)} each</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm sticky top-32">
                        <h2 className="text-xl font-bold text-slate-900 mb-8">Order Summary</h2>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-slate-500">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-500">
                                <span>Delivery Charges</span>
                                <span className="font-bold text-emerald-500">
                                    {deliveryCharges === 0 ? "FREE" : `$${deliveryCharges.toFixed(2)}`}
                                </span>
                            </div>
                            {deliveryCharges > 0 && (
                                <p className="text-[10px] text-slate-400">Add ${(50 - subtotal).toFixed(2)} more for FREE delivery</p>
                            )}
                            <div className="h-px bg-slate-100 my-4" />
                            <div className="flex justify-between text-lg font-bold text-slate-900">
                                <span>Total Amount</span>
                                <span className="text-blue-600">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button
                            onClick={onCheckout}
                            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 mb-4"
                        >
                            Proceed to Checkout
                        </button>
                        <button
                            onClick={onContinueShopping}
                            className="w-full text-slate-500 font-bold py-2 hover:text-blue-600 transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
