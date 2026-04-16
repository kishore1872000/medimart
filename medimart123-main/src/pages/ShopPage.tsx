import React, { useState, useMemo } from "react";
import { Filter, Search, ArrowUpDown } from "lucide-react";
import { Product } from "../types";
import { CATEGORIES } from "../data/constants";
import { ProductCard } from "../components/ProductCard";

interface ShopPageProps {
    onProductSelect: (p: Product) => void;
    onAddToCart: (p: Product) => void;
    allProducts: Product[];
}

export const ShopPage = ({ onProductSelect, onAddToCart, allProducts }: ShopPageProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [priceRange, setPriceRange] = useState(500);
    const [sortBy, setSortBy] = useState("popularity");
    const [showInStockOnly, setShowInStockOnly] = useState(false);

    const filteredProducts = useMemo(() => {
        return allProducts
            .filter(p => {
                const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
                const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
                const matchesPrice = p.price <= priceRange;
                const matchesStock = !showInStockOnly || p.availability;
                return matchesSearch && matchesCategory && matchesPrice && matchesStock;
            })
            .sort((a, b) => {
                if (sortBy === "priceLow") return a.price - b.price;
                if (sortBy === "priceHigh") return b.price - a.price;
                return b.popularity - a.popularity;
            });
    }, [searchQuery, selectedCategory, priceRange, sortBy, showInStockOnly]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="sticky top-32 space-y-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Filter className="w-5 h-5 text-blue-600" />
                                Filters
                            </h3>
                            <div className="space-y-6">
                                {/* Category Filter */}
                                <div>
                                    <label className="text-sm font-bold text-slate-700 mb-3 block">Category</label>
                                    <div className="space-y-2">
                                        {["All", ...CATEGORIES.map(c => c.name)].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${selectedCategory === cat ? "bg-blue-600 text-white font-bold" : "text-slate-500 hover:bg-slate-100"}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range Filter */}
                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <label className="text-sm font-bold text-slate-700">Max Price</label>
                                        <span className="text-sm font-bold text-blue-600">${priceRange}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="500"
                                        value={priceRange}
                                        onChange={(e) => setPriceRange(Number(e.target.value))}
                                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                </div>

                                {/* Availability Filter */}
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-bold text-slate-700">In Stock Only</label>
                                    <button
                                        onClick={() => setShowInStockOnly(!showInStockOnly)}
                                        className={`w-10 h-6 rounded-full transition-all relative ${showInStockOnly ? "bg-blue-600" : "bg-slate-200"}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${showInStockOnly ? "left-5" : "left-1"}`} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Top Bar */}
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
                        <div className="relative w-full md:max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search medicines, brands..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/20 shadow-sm outline-none"
                            />
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <ArrowUpDown className="w-5 h-5 text-slate-400" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-white border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold text-slate-700 shadow-sm outline-none flex-1 md:flex-none"
                            >
                                <option value="popularity">Popularity</option>
                                <option value="priceLow">Price: Low to High</option>
                                <option value="priceHigh">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* Results Info */}
                    <div className="mb-6">
                        <p className="text-slate-500 text-sm">
                            Showing <span className="font-bold text-slate-900">{filteredProducts.length}</span> products
                        </p>
                    </div>

                    {/* Product Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} onDetails={onProductSelect} onAddToCart={onAddToCart} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
                            <p className="text-slate-500">Try adjusting your filters or search query.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery("");
                                    setSelectedCategory("All");
                                    setPriceRange(500);
                                    setShowInStockOnly(false);
                                }}
                                className="mt-6 text-blue-600 font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
