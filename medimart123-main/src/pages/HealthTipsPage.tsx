import React from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { HEALTH_TIPS } from "../data/constants";
import { HealthTip } from "../types";

interface HealthTipsPageProps {
    onTipSelect: (tip: HealthTip) => void;
}

export const HealthTipsPage: React.FC<HealthTipsPageProps> = ({ onTipSelect }) => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
                <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">Health & <span className="text-blue-600">Wellness</span></h1>
                <p className="text-lg text-slate-500 leading-relaxed">
                    Expert advice, health tips, and wellness guides to help you live your healthiest life.
                </p>
            </div>
            <div className="flex gap-2">
                {["All", "Nutrition", "Mental Health", "Wellness"].map((cat) => (
                    <button key={cat} className="px-4 py-2 rounded-full text-sm font-bold border border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all">
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
            {HEALTH_TIPS.map((tip) => (
                <motion.article
                    key={tip.id}
                    whileHover={{ y: -10 }}
                    className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm group"
                >
                    <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                            src={tip.image}
                            alt={tip.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                            {tip.category}
                        </div>
                    </div>
                    <div className="p-8">
                        <div className="flex items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">
                            <span>{tip.date}</span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span>{tip.readTime}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                            {tip.title}
                        </h3>
                        <p className="text-slate-500 mb-8 line-clamp-2 leading-relaxed">
                            {tip.desc}
                        </p>
                        <button
                            onClick={() => onTipSelect(tip as HealthTip)}
                            className="flex items-center gap-2 font-bold text-blue-600 group/btn"
                        >
                            Read Full Article
                            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.article>
            ))}
        </div>

        {/* Newsletter Banner */}
        <div className="mt-20 bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Get Health Tips in Your Inbox</h2>
                <p className="text-slate-400 mb-10 text-lg">Join 50,000+ subscribers and stay updated with the latest health news and exclusive offers.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 bg-white/10 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 outline-none"
                    />
                    <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">
                        Subscribe Now
                    </button>
                </div>
            </div>
            {/* Decorative Blur */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-600/20 rounded-full blur-[100px]" />
        </div>
    </div>
);
