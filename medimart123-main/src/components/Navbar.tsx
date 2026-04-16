import React from "react";
import { Cross, ShoppingCart, User as UserIcon, PlusCircle, LogOut } from "lucide-react";
import { Page } from "../types";
import { User } from "firebase/auth";
import { auth } from "../firebase";

interface NavbarProps {
    setPage: (p: Page) => void;
    currentPage: Page;
    cartCount: number;
    user: User | null;
}

export const Navbar = ({ setPage, currentPage, cartCount, user }: NavbarProps) => {
    const handleLogout = async () => {
        try {
            await auth.signOut();
            setPage("login");
        } catch (err) {
            console.error("Logout Error:", err);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <button onClick={() => setPage("home")} className="flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Cross className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900">Medi<span className="text-blue-600">Mart</span></span>
                    </button>

                    <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
                        <button onClick={() => setPage("home")} className={`${currentPage === "home" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Home</button>
                        <button onClick={() => setPage("shop")} className={`${currentPage === "shop" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Shop</button>
                        {/* <button onClick={() => setPage("booking")} className={`${currentPage === "booking" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Doctor Consultation</button> */}
                        <button onClick={() => setPage("lab-tests")} className={`${currentPage === "lab-tests" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Lab Tests</button>
                        <button onClick={() => setPage("health-insurance")} className={`${currentPage === "health-insurance" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Insurance</button>
                        <button onClick={() => setPage("tips")} className={`${currentPage === "tips" ? "text-blue-600" : "hover:text-blue-600"} transition-colors`}>Health Tips</button>
                    </div>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setPage("add-product")}
                            className={`text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1.5 font-medium ${currentPage === "add-product" ? "text-blue-600" : ""}`}
                        >
                            <PlusCircle className="w-5 h-5" />
                            <span className="hidden sm:inline">Add Product</span>
                        </button>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setPage("account")} // Assuming there might be an account page later
                                    className="text-slate-600 flex items-center gap-2 font-medium"
                                >
                                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">
                                        {user.displayName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden sm:inline">{user.displayName || "Account"}</span>
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="text-slate-400 hover:text-rose-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setPage("login")}
                                className={`text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 font-medium ${currentPage === "login" || currentPage === "signup" ? "text-blue-600" : ""}`}
                            >
                                <UserIcon className="w-5 h-5" />
                                <span className="hidden sm:inline">Login</span>
                            </button>
                        )}

                        <button onClick={() => setPage("cart")} className="relative group">
                            <ShoppingCart className={`w-6 h-6 transition-colors ${currentPage === "cart" ? "text-blue-600" : "text-slate-600 group-hover:text-blue-600"}`} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

