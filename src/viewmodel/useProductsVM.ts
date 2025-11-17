// src/viewmodel/useProductsVM.ts
import { useEffect, useMemo, useState } from "react";
import type { Product } from "../model/Product";
import { getProducts } from "../services/Api";

export default function useProductsVM() {
  const [raw, setRaw] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // UI state inside VM
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>(""); // empty = all
  const [sort, setSort] = useState<"price_asc" | "price_desc" | "none">("none");

  // New: price & rating filters
  const [priceMin, setPriceMin] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState<number | "">("");
  const [ratingMin, setRatingMin] = useState<number | "">("");

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts();
      setRaw(data);
    } catch (err: any) {
      setError(err?.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const visible = useMemo(() => {
    let list = raw.slice();

    // search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // category
    if (category) {
      list = list.filter((p) => p.category === category);
    }

    // price range
    if (priceMin !== "" && !Number.isNaN(Number(priceMin))) {
      list = list.filter((p) => p.price >= Number(priceMin));
    }
    if (priceMax !== "" && !Number.isNaN(Number(priceMax))) {
      list = list.filter((p) => p.price <= Number(priceMax));
    }

    // rating
    if (ratingMin !== "" && !Number.isNaN(Number(ratingMin))) {
      list = list.filter((p) => (p.rating?.rate ?? 0) >= Number(ratingMin));
    }

    // sorting
    if (sort === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [raw, search, category, priceMin, priceMax, ratingMin, sort]);

  // categories derived
  const categories = useMemo(() => {
    const s = new Set<string>();
    raw.forEach((p) => s.add(p.category));
    return Array.from(s);
  }, [raw]);

  return {
    raw,
    products: visible,
    categories,
    loading,
    error,
    // UI controls
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
    priceMin,
    setPriceMin,
    priceMax,
    setPriceMax,
    ratingMin,
    setRatingMin,
    refresh: fetchAll,
  } as const;
}
