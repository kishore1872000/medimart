import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, ShieldCheck, Clock } from "lucide-react";

interface SuccessPageProps {
    onHome: () => void;
    onTrack: () => void;
}

export const SuccessPage = ({ onHome, onTrack }: SuccessPageProps) => {


    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl mx-auto bg-white rounded-[3rem] shadow-2xl shadow-blue-500/10 border border-slate-100 overflow-hidden">
                {/* Header Decoration */}
                <div className="h-4 bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-600" />

                <div className="p-8 sm:p-12 text-center">
                    {/* Main Icon */}
                    <div className="relative inline-block mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", damping: 12, stiffness: 200 }}
                            className="bg-emerald-500 w-24 h-24 rounded-full flex items-center justify-center relative z-10"
                        >
                            <CheckCircle2 className="w-12 h-12 text-white" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: [0, 0.2, 0], scale: [1, 1.5, 2] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-emerald-500 rounded-full"
                        />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900">
                            Order Confirmed!
                        </h1>

                        <p className="text-slate-500 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
                            Thank you for choosing <span className="text-blue-600 font-bold">MediMart</span>.
                            Your medical supplies are being prepared by our professional pharmacists.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <button
                                onClick={onTrack}
                                className="group bg-blue-600 text-white px-10 py-5 rounded-[1.5rem] font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-95"
                            >
                                Track My Order
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={onHome}
                                className="bg-white text-slate-600 px-10 py-5 rounded-[1.5rem] font-bold border-2 border-slate-100 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95"
                            >
                                <Clock className="w-5 h-5" />
                                Back to Home
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Helpful Note */}
            <p className="text-center text-slate-400 text-sm mt-12 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                Verified Professional Pharmacy Service
            </p>
        </div>
    );
};
