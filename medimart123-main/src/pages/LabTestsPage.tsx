import React from "react";
import { Home, Microscope, Activity, Package, ChevronRight } from "lucide-react";
import { LAB_TESTS } from "../data/constants";
import image1 from "../Assets/one.png";
import image2 from "../Assets/second.png";
import image3 from "../Assets/thrid.png";
import image4 from "../Assets/fourth.png";

import { Page } from "../types";

interface LabTestsPageProps {
    setPage: (p: Page) => void;
}

export const LabTestsPage = ({ setPage }: LabTestsPageProps) => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">Diagnostics & <span className="text-blue-600">Lab Tests</span></h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Get accurate health insights from the comfort of your home. Certified labs, fast reports, and expert consultations.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
                { icon: Home, title: "Home Collection", desc: "Sample collection from your doorstep at your preferred time." },
                { icon: Microscope, title: "Certified Labs", desc: "Reports processed in NABL certified, state-of-the-art laboratories." },
                { icon: Activity, title: "Digital Reports", desc: "Receive your reports within 24-48 hours directly on your phone." },
            ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                    <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                        <feature.icon className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
            ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
            {LAB_TESTS.map((test, index) => {
                const images = [image1, image2, image3, image4];
                const imageSrc = images[index] || test.image;
                // Style variants based on image index
                const cardStyles = [
                    "bg-blue-50 border-blue-200",
                    "bg-emerald-50 border-emerald-200",
                    "bg-yellow-50 border-yellow-200",
                    "bg-pink-50 border-pink-200"
                ];
                const cardStyle = cardStyles[index] || "bg-white border-slate-100";
                return (
                    <div key={test.id} className={`rounded-[2.5rem] overflow-hidden border shadow-sm flex flex-col group ${cardStyle}`}>
                        <div className="w-full aspect-square overflow-hidden bg-white">
                            <img
                                src={imageSrc}
                                alt={test.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    {test.popular && <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">Most Popular</span>}
                                    <h3 className="text-xl font-bold text-slate-900">{test.name}</h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-blue-600">${test.price}</p>
                                    <p className="text-sm text-slate-400 line-through">${test.originalPrice}</p>
                                </div>
                            </div>
                            <p className="text-slate-500 text-sm mb-6 flex items-center gap-2">
                                <Package className="w-4 h-4 text-slate-300" />
                                {test.tests}
                            </p>
                            <div className="mt-auto flex gap-3">
                                <button onClick={() => setPage("booking")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">Book Now</button>
                                <button className="px-4 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-colors">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
);
