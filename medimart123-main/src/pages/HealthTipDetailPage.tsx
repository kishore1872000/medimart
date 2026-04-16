import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Calendar, User, Share2, Bookmark } from "lucide-react";
import { HealthTip } from "../types";

interface HealthTipDetailPageProps {
    tip: HealthTip;
    onBack: () => void;
}

export const HealthTipDetailPage: React.FC<HealthTipDetailPageProps> = ({ tip, onBack }) => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Image Section */}
            <div className="relative h-[60vh] w-full">
                <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="absolute top-8 left-8 p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/20 transition-all border border-white/20 group"
                >
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>

                {/* Floating Actions */}
                <div className="absolute top-8 right-8 flex gap-3">
                    <button className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/20 transition-all border border-white/20">
                        <Bookmark className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/20 transition-all border border-white/20">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <span className="px-4 py-1.5 bg-blue-600/90 backdrop-blur text-white text-xs font-bold rounded-full uppercase tracking-widest leading-none">
                            {tip.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            {tip.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-white/80 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-blue-400" />
                                {tip.date}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-blue-400" />
                                {tip.readTime}
                            </div>
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-blue-400" />
                                Dr. Sarah Mitchell
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-[1fr_250px] gap-16">
                    <div className="prose prose-slate lg:prose-xl">
                        <p className="text-xl text-slate-600 leading-relaxed font-medium mb-12">
                            {tip.desc}
                        </p>

                        <div className="space-y-8 text-slate-800 leading-relaxed">
                            {tip.content ? (
                                <p className="whitespace-pre-wrap">{tip.content}</p>
                            ) : (
                                <p>
                                    Maintaining optimal health is a journey that starts with understanding what your body needs.
                                    In today's fast-paced world, it's easy to overlook the simple things that contribute to long-term wellness.
                                </p>
                            )}

                            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Key Takeaways</h2>
                            <p>
                                Whether it's the vitamins you consume or the stress management techniques you employ,
                                every small step counts towards a healthier you.
                            </p>

                            <div className="my-12 p-8 bg-slate-50 rounded-3xl border border-slate-100 italic text-slate-600 text-lg">
                                "Health is a state of complete physical, mental and social well-being and not merely the absence of disease or infirmity."
                                <span className="block mt-4 font-bold text-slate-900 not-italic text-sm">— World Health Organization</span>
                            </div>

                            <p>
                                Our team of medical experts has carefully curated this guide to provide you with actionable insights.
                                By incorporating these tips into your daily routine, you can build a stronger foundation for your future health.
                            </p>

                            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Conclusion</h3>
                            <p>
                                Remember that consistency is key. Don't try to change everything overnight.
                                Start with one or two habits and build from there. Your future self will thank you.
                            </p>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-12">
                        <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
                            <h4 className="font-bold text-slate-900 mb-4">Need Expert Advice?</h4>
                            <p className="text-sm text-slate-600 mb-6">Speak with our certified doctors for personalized health guidance.</p>
                            <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                                Book Consultation
                            </button>
                        </div>

                        <div className="space-y-6">
                            <h4 className="font-bold text-slate-900 text-lg">Top Related Topics</h4>
                            <div className="flex flex-wrap gap-2">
                                {["Health", "Wellness", "Advice", "Doctors", "Lifestyle"].map(tag => (
                                    <span key={tag} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-500 hover:bg-blue-100 hover:text-blue-600 cursor-pointer transition-colors">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Subscription Section */}
            <div className="bg-slate-50 py-20 border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Enjoyed this article?</h2>
                    <p className="text-slate-500 mb-10">Subscribe to our newsletter for more health and wellness tips delivered to your inbox.</p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                        <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all">
                            Join Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
