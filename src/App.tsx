import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./view/components/Header";
import Footer from "./view/components/Footer";
import ProductListPage from "./view/pages/ProductListPage";
import Cart from "./view/pages/Cart"; // 👈 Import Cart Page

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 🔹 Header stays always visible */}
      <Header />

      {/* 🔹 Page Content changes based on route */}
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/Cart" element={<Cart />} /> {/* 👈 Cart Page Route */}
        </Routes>
      </main>

      {/* 🔹 Footer stays always visible */}
      <Footer />
    </div>
  );
}

export default App;
