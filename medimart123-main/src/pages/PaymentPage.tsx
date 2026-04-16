import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin, CreditCard, Wallet, Banknote, ShieldCheck, Lock } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { CartItem } from "../types";
import { CheckoutForm } from "../components/CheckoutForm";
import axios from "axios";

const stripePromise = loadStripe("pk_test_51T632lP8SpoOjgkheJxMYmxUsmhvN5bctAUACZmPFJyNryI51duHz5503grVBu3yyxXTSEpqUBOPOGF0MDNEd69c002et0MJlI");

interface PaymentPageProps {
    items: CartItem[];
    onComplete: (orderId?: string) => void;
}

export const PaymentPage = ({
    items,
    onComplete
}: PaymentPageProps) => {
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        phone: "",
        email: "",
        street: "",
        city: "",
        zip: ""
    });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharges = subtotal > 50 ? 0 : 5;
    const total = subtotal + deliveryCharges;

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCustomerInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleOrderComplete = async () => {
        const orderData = {
            items,
            customer: {
                name: customerInfo.name,
                email: customerInfo.email,
                street: customerInfo.street,
                'postal-code': customerInfo.zip,
                city: customerInfo.city,
                phone: customerInfo.phone
            }
        };

        try {
            console.log("Submitting order to http://localhost:5000/orders...");
            const response = await axios.post("http://localhost:5000/orders", { order: orderData });
            console.log("Order success:", response.data);
            onComplete(response.data.orderId);
        } catch (error: any) {
            console.error("Order error status:", error.response?.status);
            console.error("Order error data:", error.response?.data);

            const message = error.response?.data?.message || error.message || "Please check your network connection";
            alert(`ORDER FAILED: ${message}\n\nMake sure to fill in Name, Phone, Email (@), Street, City, and Zip.`);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-12">Checkout</h1>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Left Column: Form & Payment */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Address Form */}
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            Delivery Address
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                <input name="name" type="text" placeholder="John Doe" value={customerInfo.name} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                                <input name="phone" type="tel" placeholder="+1 234 567 890" value={customerInfo.phone} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <input name="email" type="email" placeholder="john@example.com" value={customerInfo.email} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Street Address</label>
                                <input name="street" type="text" placeholder="123 Health St, Medical District" value={customerInfo.street} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">City</label>
                                <input name="city" type="text" placeholder="New York" value={customerInfo.city} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Zip Code</label>
                                <input name="zip" type="text" placeholder="10001" value={customerInfo.zip} onChange={handleFormChange} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-blue-600" />
                            Payment Method
                        </h2>
                        <div className="space-y-4">
                            {[
                                { id: "card", title: "Stripe Card Payment", icon: CreditCard, desc: "Safe & Secure card payment" },
                                { id: "upi", title: "UPI Payment", icon: Wallet, desc: "Pay using any UPI app" },
                                { id: "cod", title: "Cash on Delivery", icon: Banknote, desc: "Pay when you receive" },
                            ].map((method) => (
                                <button
                                    key={method.id}
                                    onClick={() => setPaymentMethod(method.id)}
                                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${paymentMethod === method.id ? "border-blue-600 bg-blue-50" : "border-slate-100 hover:border-slate-200"}`}
                                >
                                    <div className={`p-3 rounded-xl ${paymentMethod === method.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"}`}>
                                        <method.icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-slate-900">{method.title}</p>
                                        <p className="text-xs text-slate-500">{method.desc}</p>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? "border-blue-600 bg-blue-600" : "border-slate-200"}`}>
                                        {paymentMethod === method.id && <div className="w-2 h-2 bg-white rounded-full" />}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {paymentMethod === "card" && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mt-6 p-6 bg-slate-50 rounded-2xl space-y-4"
                            >
                                <Elements stripe={stripePromise}>
                                    <CheckoutForm amount={total} onSuccess={handleOrderComplete} />
                                </Elements>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Right Column: Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm sticky top-32">
                        <h2 className="text-xl font-bold text-slate-900 mb-8">Order Summary</h2>
                        <div className="space-y-4 mb-8">
                            {items.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-slate-500">{item.name} x {item.quantity}</span>
                                    <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                            <div className="h-px bg-slate-100 my-4" />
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
                            <div className="h-px bg-slate-100 my-4" />
                            <div className="flex justify-between text-lg font-bold text-slate-900">
                                <span>Total Amount</span>
                                <span className="text-blue-600">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        {paymentMethod !== "card" && (
                            <button
                                type="button"
                                onClick={handleOrderComplete}
                                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                            >
                                <ShieldCheck className="w-5 h-5" />
                                Pay Securely
                            </button>
                        )}
                        <p className="text-center text-[10px] text-slate-400 mt-4 flex items-center justify-center gap-1">
                            <Lock className="w-3 h-3" />
                            SSL Encrypted Secure Payment
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

