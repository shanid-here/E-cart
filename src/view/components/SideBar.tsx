// src/view/components/Sidebar.tsx
import React, { useEffect, useState } from "react";

type Props = {
  categories: string[];
  category: string;
  setCategory: (c: string) => void;
  priceMin: number | "";
  setPriceMin: (v: number | "") => void;
  priceMax: number | "";
  setPriceMax: (v: number | "") => void;
  ratingMin: number | "";
  setRatingMin: (v: number | "") => void;
  // NEW: sort props
  sort: "none" | "price_asc" | "price_desc";
  setSort: (s: "none" | "price_asc" | "price_desc") => void;
  onApply?: () => void;
  onClear?: () => void;
};

const Sidebar: React.FC<Props> = ({
  categories,
  category,
  setCategory,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  ratingMin,
  setRatingMin,
  sort,
  setSort,
  onApply,
  onClear,
}) => {
  // Local (temporary) filter values
  const [localCategory, setLocalCategory] = useState<string | null>(null);
  const [localPriceMin, setLocalPriceMin] = useState<number | "">(priceMin);
  const [localPriceMax, setLocalPriceMax] = useState<number | "">(priceMax);
  const [localRatingMin, setLocalRatingMin] = useState<number | "">(ratingMin);

  // NEW: local sort state ("" means placeholder / none)
  const [localSort, setLocalSort] = useState<"none" | "price_asc" | "price_desc">(
    sort ?? "none"
  );

  // Track if user has changed any filter
  const [hasChanges, setHasChanges] = useState(false);

  // Sync local state when VM updates (external)
  useEffect(() => {
    if (category !== "") setLocalCategory(category);
    else setLocalCategory(null);
  }, [category]);

  useEffect(() => setLocalPriceMin(priceMin), [priceMin]);
  useEffect(() => setLocalPriceMax(priceMax), [priceMax]);
  useEffect(() => setLocalRatingMin(ratingMin), [ratingMin]);

  // Sync sort from VM -> local
  useEffect(() => {
    setLocalSort(sort ?? "none");
  }, [sort]);

  // markChanged helper
  const markChanged = () => setHasChanges(true);

  // Apply: write local values into VM via setters
  const handleApply = () => {
    setCategory(localCategory || "");
    setPriceMin(localPriceMin);
    setPriceMax(localPriceMax);
    setRatingMin(localRatingMin);
    setSort(localSort ?? "none");
    setHasChanges(false);
    if (onApply) onApply();
  };

  // Clear both local and VM
  const handleClear = () => {
    setLocalCategory(null);
    setLocalPriceMin("");
    setLocalPriceMax("");
    setLocalRatingMin("");
    setLocalSort("none");

    setCategory("");
    setPriceMin("");
    setPriceMax("");
    setRatingMin("");
    setSort("none");

    setHasChanges(false);
    if (onClear) onClear();
  };

  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm">
      <h3 className="text-lg font-bold mb-3">Filters</h3>

      {/* Category */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Category</h4>
        <div className="flex flex-col gap-2 text-sm">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                checked={localCategory === cat}
                onChange={() => {
                  setLocalCategory(cat);
                  markChanged();
                }}
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Price</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            value={localPriceMin === "" ? "" : localPriceMin}
            onChange={(e) => {
              const v = e.target.value;
              setLocalPriceMin(v === "" ? "" : Number(v));
              markChanged();
            }}
            placeholder="Min"
            className="w-1/2 border rounded px-2 py-1 text-sm"
          />
          <input
            type="number"
            min={0}
            value={localPriceMax === "" ? "" : localPriceMax}
            onChange={(e) => {
              const v = e.target.value;
              setLocalPriceMax(v === "" ? "" : Number(v));
              markChanged();
            }}
            placeholder="Max"
            className="w-1/2 border rounded px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Rating</h4>
        <select
          value={localRatingMin === "" ? "" : localRatingMin}
          onChange={(e) => {
            const v = e.target.value;
            setLocalRatingMin(v === "" ? "" : Number(v));
            markChanged();
          }}
          className={`w-full border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-gray-400 focus:outline-none text-gray-700 ${
            localRatingMin === "" ? "italic text-gray-400" : "not-italic text-gray-800"
          }`}
        >
          <option value="" disabled hidden>
            Select rating
          </option>
          <option value="4">★★★★</option>
          <option value="3">★★★</option>
          <option value="2">★★</option>
          <option value="1">★</option>
        </select>
      </div>

      {/* NEW: Sorting */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Sort</h4>
        <select
          value={localSort}
          onChange={(e) => {
            const v = e.target.value as "none" | "price_asc" | "price_desc";
            setLocalSort(v);
            markChanged();
          }}
  className={`w-full border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-gray-400 focus:outline-none text-gray-700 ${
            localRatingMin === "" ? "italic text-gray-400" : "not-italic text-gray-800"
          }`}        >
          <option value="none">Select</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mb-4">
        <button
          className={`flex-1 px-3 py-2 rounded text-white transition ${
            hasChanges ? "bg-black hover:bg-gray-800" : "bg-gray-400 cursor-not-allowed"
          }`}
          onClick={handleApply}
          disabled={!hasChanges}
        >
          Apply
        </button>

        <button
          className="flex-1 border rounded px-3 py-2 hover:bg-gray-50"
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
