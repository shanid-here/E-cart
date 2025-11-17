// src/view/pages/ProductListPage.tsx
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Sidebar from "../components/SideBar"; // ensure exact casing & path
import ProductCard from "../components/ProductCard";
import useProductsVM from "../../viewmodel/useProductsVM"; // adjust path if needed

const ProductListPage: React.FC = () => {
  const vm = useProductsVM();
  const location = useLocation();

  // Sync initial URL q -> VM on mount or when location.search changes (so bookmarks work)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q") ?? "";
    vm.setSearch(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* main content area */}
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:gap-8">
          {/* Sidebar: controlled via VM props */}
          <aside className="w-full md:w-64 lg:w-72 flex-shrink-0 mb-6 md:mb-0">
            <Sidebar
              categories={vm.categories}
              category={vm.category}
              setCategory={vm.setCategory}
              priceMin={vm.priceMin}
              setPriceMin={vm.setPriceMin}
              priceMax={vm.priceMax}
              setPriceMax={vm.setPriceMax}
              ratingMin={vm.ratingMin}
              setRatingMin={vm.setRatingMin}
              sort={vm.sort}
              setSort={vm.setSort}
            />

          </aside>

          {/* Product grid */}
          <section className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">All Products</h2>
              <div className="text-sm text-gray-600">
                {vm.loading ? "Loading..." : `${vm.products.length} products`}
              </div>
            </div>

            {vm.error && (
              <div className="bg-red-50 text-red-700 p-3 rounded mb-4">{vm.error}</div>
            )}

            {vm.loading ? (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 animate-pulse h-56" />
                ))}
              </div>
            ) : (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {vm.products.map((p) => (
                  <ProductCard key={p.id} product={p} onAdd={() => alert(`${p.title} added`)} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProductListPage;
