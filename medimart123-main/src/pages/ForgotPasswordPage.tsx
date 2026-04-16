import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Mail, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Page } from "../types";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";

interface ForgotPasswordPageProps {
    setPage: (p: Page) => void;
}

export const ForgotPasswordPage = ({ setPage }: ForgotPasswordPageProps) => {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            await sendPasswordResetEmail(auth, email);
            setIsSubmitted(true);
        } catch (err: any) {
            console.error("Password Reset Error:", err);
            setError(err.message || "Failed to send reset link. Please check your email and try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12 bg-slate-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-[2.5rem] p-8 sm:p-12 border border-slate-100 shadow-xl shadow-slate-200/50"
            >
                <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                        >
                            <div className="text-center mb-10">
                                <div className="inline-flex bg-blue-50 text-blue-600 p-4 rounded-2xl mb-6">
                                    <Lock className="w-8 h-8" />
                                </div>
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">Forgot Password?</h1>
                                <p className="text-slate-500">No worries! Enter your email and we'll send you a reset link.</p>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex gap-3 text-rose-600 text-sm font-medium"
                                >
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <p>{error}</p>
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="name@example.com"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 disabled:opacity-70"
                                >
                                    {isLoading ? (
                                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        "Send Reset Link"
                                    )}
                                </button>
                            </form>

                            <button
                                onClick={() => setPage("login")}
                                className="w-full text-slate-500 font-bold py-2 mt-6 hover:text-blue-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <ChevronRight className="w-4 h-4 rotate-180" />
                                Back to Login
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="bg-emerald-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-100">
                                <CheckCircle2 className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Reset Link Sent!</h2>
                            <p className="text-slate-500 mb-10">
                                We've sent a password reset link to <span className="text-slate-900 font-bold">{email}</span>. Please check your inbox.
                            </p>
                            <button
                                onClick={() => setPage("login")}
                                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                            >
                                Return to Login
                            </button>
                            <p className="text-slate-400 text-xs mt-6">
                                Didn't receive the email? <button onClick={() => setIsSubmitted(false)} className="text-blue-600 font-bold">Try again</button>
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

