// src/view/components/Header.tsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getCart } from "../../services/cartService";

type Props = {
  onSearch?: (q: string) => void;
  placeholder?: string;
};

export default function Header({ onSearch, placeholder = "Search products..." }: Props) {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const initialQ = params.get("q") ?? "";

  const [query, setQuery] = useState<string>(initialQ);
  const [debounced, setDebounced] = useState<string>(initialQ);

  // 🔹 Cart state inside component
  const [cartCount, setCartCount] = useState(getCart().length);

  // 🔹 Update cart count when cartUpdated event fires
  useEffect(() => {
    const updateCart = () => setCartCount(getCart().length);

    window.addEventListener("cartUpdated", updateCart);
    updateCart(); // run once on mount

    return () => window.removeEventListener("cartUpdated", updateCart);
  }, []);

  // 🔹 Search debounce
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (onSearch) onSearch(debounced);

    const sp = new URLSearchParams(location.search);
    if (debounced) sp.set("q", debounced);
    else sp.delete("q");

    navigate({ pathname: location.pathname, search: sp.toString() }, { replace: true });

  }, [debounced]);

  return (
    <header className="shadow sticky top-0 z-50">
      <div className="max-w-8xl mx-auto flex bg-gray-100 items-center justify-between px-4 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          <span className="text-xl sm:text-2xl font-bold">E-Cart</span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-2xl mx-4 hidden sm:block">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {query ? "✕" : "🔍"}
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-black font-medium">Home</Link>

          <Link to="/Cart" className="relative text-gray-700 hover:text-black">
            🛍️
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">
              {cartCount}
            </span>
          </Link>
        </nav>

      </div>
    </header>
  );
}
