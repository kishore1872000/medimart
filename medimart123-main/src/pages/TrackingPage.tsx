import React from "react";
import { CheckCircle2, Package, Truck, Navigation, Phone, Mail, Map } from "lucide-react";
import { motion } from "motion/react";

interface TrackingPageProps {
    onHome: () => void;
    orderId?: string | null;
}

export const TrackingPage = ({ onHome, orderId }: TrackingPageProps) => {
    const displayOrderId = orderId ? `#MM-${orderId.substring(0, 6).toUpperCase()}` : '#MM-829341';

    const steps = [
        { title: "Order Placed", status: "completed", time: "10:30 AM, Feb 24", icon: CheckCircle2 },
        { title: "Packed", status: "completed", time: "11:45 AM, Feb 24", icon: Package },
        { title: "Shipped", status: "current", time: "In Transit", icon: Truck },
        { title: "Out for Delivery", status: "upcoming", time: "Expected by 5 PM", icon: Navigation },
        { title: "Delivered", status: "upcoming", time: "Pending", icon: CheckCircle2 },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Track Your Order</h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        Order ID: <span className="text-blue-600 font-bold">{displayOrderId}</span>
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-xs text-emerald-500 font-bold uppercase tracking-wider">Live Tracking</span>
                    </p>
                </div>
                <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Estimated Delivery</p>
                    <p className="text-xl font-bold text-slate-900">Today, Feb 24, 2026</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Timeline */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-slate-100 shadow-sm">
                        <div className="relative">
                            {/* Vertical Line */}
                            <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-100 rounded-full" />

                            <div className="space-y-12">
                                {steps.map((step, idx) => (
                                    <div key={idx} className="relative flex gap-8 items-start">
                                        <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${step.status === "completed" ? "bg-emerald-500 text-white" :
                                            step.status === "current" ? "bg-blue-600 text-white scale-110 ring-4 ring-blue-50/50" :
                                                "bg-white text-slate-300 border-2 border-slate-100"
                                            }`}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <h3 className={`font-bold text-lg ${step.status === "upcoming" ? "text-slate-400" : "text-slate-900"}`}>
                                                {step.title}
                                            </h3>
                                            <p className={`text-sm font-medium ${step.status === "current" ? "text-blue-600" : "text-slate-400"}`}>
                                                {step.time}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-6">Delivery Partner</h3>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100">
                                <img src="https://picsum.photos/seed/driver/100/100" alt="Driver" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">Alex Johnson</p>
                                <p className="text-xs text-slate-500">Verified Professional</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                                <Phone className="w-4 h-4" />
                                Call Partner
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                                <Mail className="w-4 h-4" />
                                Message
                            </button>
                        </div>
                    </div>

                    <div className="bg-blue-600 rounded-[2rem] p-8 text-white shadow-xl shadow-blue-100">
                        <Map className="w-8 h-8 mb-4 opacity-50" />
                        <h3 className="font-bold text-xl mb-2">Live Map</h3>
                        <p className="text-sm text-blue-100 mb-6">Your delivery partner is currently 2.4 miles away from your location.</p>
                        <button className="w-full bg-white/20 backdrop-blur-md text-white py-3 rounded-xl font-bold hover:bg-white/30 transition-colors">
                            View on Map
                        </button>
                    </div>

                    <button
                        onClick={onHome}
                        className="w-full text-slate-500 font-bold py-2 hover:text-blue-600 transition-colors"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};
