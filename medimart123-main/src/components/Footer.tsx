import React from "react";
import { Cross, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export const Footer = () => (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div>
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Cross className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">MediMart</span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                        Your trusted partner for all healthcare needs. We provide genuine medicines and healthcare products with fast delivery.
                    </p>
                    <div className="flex gap-4">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <button key={i} className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all">
                                <Icon className="w-5 h-5" />
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><button className="hover:text-blue-600 transition-colors">About Us</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Our Pharmacists</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Health Blogs</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Contact Us</button></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Policies</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><button className="hover:text-blue-600 transition-colors">Privacy Policy</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Terms & Conditions</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Return Policy</button></li>
                        <li><button className="hover:text-blue-600 transition-colors">Shipping Policy</button></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Newsletter</h4>
                    <p className="text-sm text-slate-500 mb-4">Subscribe to get health tips and exclusive offers.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="flex-1 bg-slate-50 border-none rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-blue-500/20"
                        />
                        <button className="bg-blue-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-slate-400">© 2026 MediMart Online Pharmacy. All rights reserved.</p>
                <div className="flex gap-6">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale" />
                </div>
            </div>
        </div>
    </footer>
);
