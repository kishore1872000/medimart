import React from "react";
import { ShieldCheck, CheckCircle2, Phone } from "lucide-react";
import { INSURANCE_PLANS } from "../data/constants";

export const InsurancePage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden mb-20">
            <div className="relative z-10 max-w-3xl">
                <h1 className="text-5xl font-bold mb-6">Comprehensive <span className="text-blue-500">Health Insurance</span> for You & Your Family</h1>
                <p className="text-xl text-slate-400 mb-10 leading-relaxed">Protect your family against rising medical costs with plans that offer 100% bill payment and lifetime renewals.</p>
                <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                        <span className="font-bold">10,000+ Hospitals</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                        <span className="font-bold">99.5% Claim Settlement</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                        <span className="font-bold">24x7 Support</span>
                    </div>
                </div>
            </div>
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Plan</h2>
            <p className="text-slate-500">Select a plan that best fits your needs and budget.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {INSURANCE_PLANS.map((plan) => (
                <div key={plan.id} className={`rounded-[2.5rem] p-10 border-2 flex flex-col transition-all hover:shadow-xl ${plan.color}`}>
                    <div className="mb-8">
                        {plan.popular && <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">Best Value</span>}
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                        <p className="text-slate-500 font-medium">Sum Insured: <span className="text-slate-900">{plan.coverage}</span></p>
                    </div>

                    <div className="mb-8">
                        <span className="text-4xl font-bold text-slate-900">{plan.premium}</span>
                    </div>

                    <ul className="space-y-4 mb-10 flex-1">
                        {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <button className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg ${plan.popular ? "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200" : "bg-white text-slate-900 hover:bg-slate-50 shadow-slate-100"}`}>
                        Get Free Quote
                    </button>
                </div>
            ))}
        </div>

        <div className="mt-20 bg-emerald-50 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm">
                <Phone className="w-10 h-10 text-emerald-600 mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">Need Expert Help?</h4>
                <p className="text-slate-500 text-sm mb-6">Our insurance experts are here to help you choose the best plan.</p>
                <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-sm">Call 1-800-MEDIMART</button>
            </div>
            <div className="flex-1">
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Why Buy Health Insurance?</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                    In today's world, medical costs are escalating rapidly. A single hospitalization can wipe out a family's savings. Health insurance provides a financial safety net, ensuring you get the best treatment without worrying about the bills.
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-2xl font-bold text-emerald-600">Tax Benefit</span>
                        <span className="text-sm text-slate-500">Save up to $1,500 on annual taxes</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-2xl font-bold text-emerald-600">No Checkup</span>
                        <span className="text-sm text-slate-500">For applicants below age 45</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
