// src/views/components/ProductCard.tsx
import React from "react";
import type { Product } from "../../model/Product";
import { addToCart } from "../../services/cartService";

type Props = {
  product: Product;
  onAdd?: (p: Product) => void;
};

const ProductCard: React.FC<Props> = ({ product, onAdd }) => {
  return (
    <article className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <div className="h-44 md:h-40 w-full bg-gray-50 rounded-md overflow-hidden flex items-center justify-center mb-3">
        <img src={product.image} alt={product.title} className="object-contain h-full w-full" />
      </div>

      <div className="flex-1">
        <h3 className="text-sm md:text-base font-semibold text-gray-800 mb-1 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-black">₹{product.price}</span>
            {product.rating && (
              <span className="ml-2 text-sm text-yellow-500">★ {product.rating.rate}</span>
            )}
          </div>
          <button
            onClick={() => {
              addToCart(product);
              alert("Added to Cart!");
            }}
            className="bg-black text-white px-3 py-1 rounded text-sm hover:bg-gray-800"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
