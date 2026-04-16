import React, { useState } from "react";
import { Page } from "../types";
import { Package, ArrowLeft, Upload, CheckCircle } from "lucide-react";
import { ref, push, set } from "firebase/database";
import { rtdb } from "../firebase";

interface AddProductPageProps {
    setPage: (p: Page) => void;
}

export const AddProductPage = ({ setPage }: AddProductPageProps) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [formData, setFormData] = useState({
        id: "m" + Date.now().toString().slice(-4),
        name: "",
        price: "",
        description: "",
        image: "image/placeholder.png",
        manufacturer: "",
        category: "Tablets",
        rating: "4.5",
        availability: true,
        popularity: "50",
        discount: "0",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        // @ts-ignore
        const checked = type === "checkbox" ? e.target.checked : undefined;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let uploadedImageUrl = formData.image;

            if (imageFile) {
                const uploadData = new FormData();
                uploadData.append('image', imageFile);

                const uploadRes = await fetch('http://localhost:5000/upload', {
                    method: 'POST',
                    body: uploadData,
                });

                if (!uploadRes.ok) {
                    const errorResponse = await uploadRes.json();
                    throw new Error(errorResponse.message || 'Image upload failed');
                }

                const uploadJson = await uploadRes.json();
                uploadedImageUrl = uploadJson.imageUrl;
            }

            // Format the data properly according to the DB schema
            const newProduct = {
                ...formData,
                image: uploadedImageUrl,
                price: formData.price.toString(),
                rating: parseFloat(formData.rating.toString()),
                popularity: parseInt(formData.popularity.toString()),
                discount: parseInt(formData.discount.toString()),
            };

            const mealsRef = ref(rtdb, 'meals');
            const newMealRef = push(mealsRef);
            await set(newMealRef, newProduct);

            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);

            // Reset form partially
            setImageFile(null);
            const fileInput = document.getElementById('image-upload') as HTMLInputElement;
            if (fileInput) fileInput.value = '';

            setFormData(prev => ({
                ...prev,
                id: "m" + Date.now().toString().slice(-4),
                name: "",
                price: "",
                description: "",
                manufacturer: "",
            }));

        } catch (error) {
            console.error("Error adding product: ", error);
            alert("Failed to add product.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <button
                onClick={() => setPage("shop")}
                className="flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-6"
            >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Shop
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-100 px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2.5 rounded-lg text-blue-600">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Add New Product</h1>
                            <p className="text-slate-500 mt-1">Fill in the details to list a new medical product</p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-8">
                    {success && (
                        <div className="mb-6 bg-emerald-50 text-emerald-700 p-4 rounded-xl flex items-center gap-3 border border-emerald-100 font-medium">
                            <CheckCircle className="w-5 h-5" />
                            Product added successfully to Realtime Database!
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Paracetamol 500mg"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Internal ID</label>
                            <input
                                type="text"
                                name="id"
                                required
                                value={formData.id}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700"
                            >
                                <option value="Tablets">Tablets</option>
                                <option value="Syrups">Syrups</option>
                                <option value="Medical Devices">Medical Devices</option>
                                <option value="Personal Care">Personal Care</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Price ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                name="price"
                                required
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="11.99"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Discount (%)</label>
                            <input
                                type="number"
                                name="discount"
                                value={formData.discount}
                                onChange={handleChange}
                                placeholder="0"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Manufacturer</label>
                            <input
                                type="text"
                                name="manufacturer"
                                required
                                value={formData.manufacturer}
                                onChange={handleChange}
                                placeholder="e.g. Sun Pharma"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Product Image (Max 2MB)</label>
                            <input
                                type="file"
                                id="image-upload"
                                accept="image/*"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        const file = e.target.files[0];
                                        if (file.size > 2 * 1024 * 1024) {
                                            alert("File size exceeds 2MB limit!");
                                            e.target.value = '';
                                            return;
                                        }
                                        setImageFile(file);
                                    }
                                }}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                        </div>

                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                            <textarea
                                name="description"
                                required
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Detailed description of the product..."
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                            />
                        </div>

                        <div className="flex items-center gap-8 col-span-1 md:col-span-2">
                            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 flex-1">
                                <input
                                    type="checkbox"
                                    id="availability"
                                    name="availability"
                                    checked={formData.availability}
                                    onChange={handleChange}
                                    className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                />
                                <label htmlFor="availability" className="font-semibold text-slate-700 cursor-pointer">
                                    Available in Stock
                                </label>
                            </div>

                            <div className="flex-1">
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Popularity (0-100)</label>
                                <input
                                    type="number"
                                    name="popularity"
                                    min="0"
                                    max="100"
                                    value={formData.popularity}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                        <button
                            type="button"
                            onClick={() => setPage("shop")}
                            className="px-6 py-3 font-semibold text-slate-600 hover:text-slate-900 transition-colors mr-2"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`px-8 py-3 rounded-xl font-semibold text-white transition-all shadow-sm ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
                                }`}
                        >
                            {loading ? "Adding Product..." : "Add Product"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
