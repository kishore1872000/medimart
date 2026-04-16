/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

// Types
import { Product, CartItem, Page } from "./types";
import { useProducts } from "./hooks/useProducts";

// Components
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";

// Pages
import { HomePage } from "./pages/HomePage";
import { ShopPage } from "./pages/ShopPage";
import { PrescriptionsPage } from "./pages/PrescriptionsPage";
import { LabTestsPage } from "./pages/LabTestsPage";
import { InsurancePage } from "./pages/InsurancePage";
import { HealthTipsPage } from "./pages/HealthTipsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { PaymentPage } from "./pages/PaymentPage";
import { SuccessPage } from "./pages/SuccessPage";
import { TrackingPage } from "./pages/TrackingPage";
import { LoginPage } from "./pages/LoginPage";
import { SignUpPage } from "./pages/SignUpPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { BookingPage } from "./pages/BookingPage";
import { AddProductPage } from "./pages/AddProductPage";
import { HealthTipDetailPage } from "./pages/HealthTipDetailPage";

import { useAuth } from "./hooks/useAuth";
import { HealthTip } from "./types";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const routeToPage = (pathname: string): Page => {
    switch (pathname) {
      case "/": return "home";
      case "/shop": return "shop";
      case "/lab-tests": return "lab-tests";
      case "/health-insurance": return "health-insurance";
      case "/tips": return "tips";
      case "/tips/detail": return "health-tip-detail";
      case "/product": return "product-detail";
      case "/cart": return "cart";
      case "/payment": return "payment";
      case "/success": return "SuccessPage";
      case "/tracking": return "tracking";
      case "/login": return "login";
      case "/signup": return "signup";
      case "/forgot-password": return "forgot-password";
      case "/prescriptions": return "prescriptions";
      case "/add-product": return "add-product";
      case "/account": return "account";
      case "/booking": return "booking";
      default: return "home";
    }
  };

  const pageToRoute = (p: Page): string => {
    switch (p) {
      case "home": return "/";
      case "shop": return "/shop";
      case "lab-tests": return "/lab-tests";
      case "health-insurance": return "/health-insurance";
      case "tips": return "/tips";
      case "health-tip-detail": return "/tips/detail";
      case "product-detail": return "/product";
      case "cart": return "/cart";
      case "payment": return "/payment";
      case "SuccessPage": return "/success";
      case "tracking": return "/tracking";
      case "login": return "/login";
      case "signup": return "/signup";
      case "forgot-password": return "/forgot-password";
      case "prescriptions": return "/prescriptions";
      case "add-product": return "/add-product";
      case "account": return "/account";
      case "booking": return "/booking";
      default: return "/";
    }
  };

  const [isLoadingApp, setIsLoadingApp] = useState(true);
  const page = routeToPage(location.pathname);
  const setPage = (p: Page) => navigate(pageToRoute(p));
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedHealthTip, setSelectedHealthTip] = useState<HealthTip | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const { products: allProducts, loading: productsLoading } = useProducts();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoadingApp(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    console.log("PAGE CHANGED TO:", page);
  }, [page]);

  useEffect(() => {
    if (user && (page === "login" || page === "signup")) {
      console.log("REDIRECTING TO HOME FROM AUTH EFFECT - page was:", page);
      setPage("home");
    }
  }, [user, page]);

  // Combined loading state
  const isGlobalLoading = isLoadingApp || authLoading;

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedProduct]);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setPage("product-detail");
  };

  const handleHealthTipSelect = (tip: HealthTip) => {
    setSelectedHealthTip(tip);
    setPage("health-tip-detail");
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (id: number, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence mode="wait">
      {isGlobalLoading ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-slate-50 font-sans text-slate-900"
        >
          <Navbar setPage={setPage} currentPage={page} cartCount={cartCount} user={user} />

          <div className="relative">
            {page === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <HomePage
                  setPage={setPage}
                  onProductSelect={handleProductSelect}
                  onAddToCart={(p) => addToCart(p)}
                  allProducts={allProducts}
                />
              </motion.div>
            )}
            {page === "shop" && (
              <motion.div
                key="shop"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <ShopPage
                  onProductSelect={handleProductSelect}
                  onAddToCart={(p) => addToCart(p)}
                  allProducts={allProducts}
                />
              </motion.div>
            )}
            {page === "prescriptions" && (
              <motion.div
                key="prescriptions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <PrescriptionsPage />
              </motion.div>
            )}
            {page === "lab-tests" && (
              <motion.div
                key="lab-tests"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <LabTestsPage setPage={setPage} />
              </motion.div>
            )}
            {page === "health-insurance" && (
              <motion.div
                key="health-insurance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <InsurancePage />
              </motion.div>
            )}
            {page === "tips" && (
              <motion.div
                key="tips"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <HealthTipsPage onTipSelect={handleHealthTipSelect} />
              </motion.div>
            )}
            {page === "health-tip-detail" && selectedHealthTip && (
              <motion.div
                key="tip-detail"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <HealthTipDetailPage tip={selectedHealthTip} onBack={() => setPage("tips")} />
              </motion.div>
            )}
            {page === "product-detail" && selectedProduct && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <ProductDetailPage
                  product={selectedProduct}
                  onBack={() => setPage("shop")}
                  onAddToCart={addToCart}
                />
              </motion.div>
            )}
            {page === "cart" && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <CartPage
                  items={cart}
                  onUpdateQuantity={updateCartQuantity}
                  onRemove={removeFromCart}
                  onContinueShopping={() => setPage("shop")}
                  onCheckout={() => setPage("payment")}
                />
              </motion.div>
            )}
            {page === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <PaymentPage
                  items={cart}
                  onComplete={(orderId) => {
                    console.log("PAYMENT SUCCESSFULL - NAVIGATING TO SUCCESS PAGE", orderId);
                    if (orderId) setCurrentOrderId(orderId);
                    setPage("SuccessPage");
                  }}
                />
              </motion.div>
            )}
            {page === "SuccessPage" && (
              <motion.div
                key="SuccessPage"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <SuccessPage
                  onHome={() => {
                    setCart([]);
                    setPage("home");
                  }}
                  onTrack={() => {
                    setCart([]);
                    setPage("tracking");
                  }}
                />
              </motion.div>
            )}
            {page === "tracking" && (
              <motion.div
                key="tracking"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <TrackingPage onHome={() => setPage("home")} orderId={currentOrderId} />
              </motion.div>
            )}
            {page === "login" && (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <LoginPage setPage={setPage} />
              </motion.div>
            )}
            {page === "signup" && (
              <motion.div
                key="signup"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <SignUpPage setPage={setPage} />
              </motion.div>
            )}
            {page === "forgot-password" && (
              <motion.div
                key="forgot-password"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <ForgotPasswordPage setPage={setPage} />
              </motion.div>
            )}
            {page === "account" && (
              <motion.div
                key="account"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Account Page</h1>
                    <p className="text-slate-500">Welcome, {user?.displayName || user?.email}</p>
                    <button onClick={() => setPage("home")} className="mt-6 text-blue-600 font-bold">Back to Home</button>
                  </div>
                </div>
              </motion.div>
            )}
            {page === "booking" && (
              <motion.div
                key="booking"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <BookingPage onBack={() => setPage("home")} />
              </motion.div>
            )}
            {page === "add-product" && (
              <motion.div
                key="add-product"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AddProductPage setPage={setPage} />
              </motion.div>
            )}
          </div>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
