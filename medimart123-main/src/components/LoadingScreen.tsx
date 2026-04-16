import React from "react";
import { motion } from "motion/react";
import { Cross, ShoppingCart } from "lucide-react";

export const LoadingScreen = () => (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-white flex items-center justify-center overflow-hidden">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
        >
            <div className="relative inline-block mb-6">
                <motion.div
                    animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="bg-white p-6 rounded-3xl shadow-xl shadow-blue-100/50 relative z-10"
                >
                    <div className="flex items-center justify-center relative">
                        <Cross className="w-16 h-16 text-blue-600" strokeWidth={2.5} />
                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-full border-4 border-white shadow-lg">
                            <ShoppingCart className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 bg-blue-400 rounded-3xl -z-0"
                />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">
                Medi<span className="text-blue-600">Mart</span>
            </h1>
            <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">
                Your Trusted Online Pharmacy
            </p>
        </motion.div>
    </div>
);
