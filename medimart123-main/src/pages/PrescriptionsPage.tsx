import React, { useState } from "react";
import { Upload, CheckCircle2, ShieldCheck } from "lucide-react";

export const PrescriptionsPage = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Upload Your Prescription</h1>
                <p className="text-slate-500 max-w-xl mx-auto">
                    Our verified pharmacists will review your prescription and prepare your order for safe delivery.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                    { step: "01", title: "Upload", desc: "Upload a clear photo of your prescription" },
                    { step: "02", title: "Verify", desc: "Our pharmacists will verify the details" },
                    { step: "03", title: "Deliver", desc: "Get your medicines at your doorstep" },
                ].map((item, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
                        <span className="absolute -top-4 -right-2 text-6xl font-black text-slate-50 opacity-50">{item.step}</span>
                        <h3 className="font-bold text-slate-900 mb-2 relative z-10">{item.title}</h3>
                        <p className="text-sm text-slate-500 relative z-10">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div
                className={`bg-white border-2 border-dashed rounded-[2.5rem] p-12 text-center transition-all ${isDragging ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-400"}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
            >
                <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload className={`w-8 h-8 ${isDragging ? "text-blue-600 animate-bounce" : "text-blue-400"}`} />
                </div>

                {file ? (
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-3 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-bold">
                            <CheckCircle2 className="w-5 h-5" />
                            {file.name}
                        </div>
                        <p className="text-sm text-slate-400">File size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <button
                            onClick={() => setFile(null)}
                            className="text-rose-500 font-bold text-sm hover:underline"
                        >
                            Remove and try again
                        </button>
                    </div>
                ) : (
                    <>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Drag and drop your prescription</h3>
                        <p className="text-slate-500 mb-8">Supports JPG, PNG, and PDF up to 10MB</p>
                        <label className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-lg shadow-blue-100">
                            Browse Files
                            <input type="file" className="hidden" onChange={(e) => e.target.files && setFile(e.target.files[0])} />
                        </label>
                    </>
                )}
            </div>

            <div className="mt-12 bg-blue-600 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-2xl">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg">Privacy Guaranteed</h4>
                        <p className="text-blue-100 text-sm">Your medical data is encrypted and secure.</p>
                    </div>
                </div>
                <button className={`px-10 py-4 rounded-2xl font-bold transition-all ${file ? "bg-white text-blue-600 hover:bg-blue-50" : "bg-white/10 text-white/50 cursor-not-allowed"}`}>
                    Submit Prescription
                </button>
            </div>
        </div>
    );
};
