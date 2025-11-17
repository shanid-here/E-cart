// src/view/pages/Cart.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCart,
  clearCart,
  removeFromCart,
  updateQuantity,
} from "../../services/cartService";
import type { Product } from "../../model/Product";
import { Link } from "react-router-dom";

const Cart: React.FC = () => {
  const [items, setItems] = useState<Product[]>([]);

  // Load cart items from localStorage
  const loadCart = () => setItems(getCart());

  useEffect(() => {
    loadCart();
  }, []);

  // Subtotal calculation (price × qty)
  const subtotal = items.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const navigate = useNavigate();


  return (
    <div className="min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {items.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 mb-4">Your cart is empty 🛍️</p>
          <button
            onClick={() => navigate("/")}
            className="text-blue-600  font-medium"
          >
           Continue Shopping →
          </button>

        </div>
      ) : (
        <>
          {/* Items List */}
          <div className="flex flex-col gap-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white p-4 rounded-lg shadow"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />

                {/* Title & Price */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                  <p className="font-semibold">₹{item.price.toFixed(2)}</p>
                </div>

                {/* Quantity Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    className="w-6 h-6 bg-gray-200 rounded"
                    onClick={() => {
                      updateQuantity(index, (item.qty || 1) - 1);
                      loadCart();
                    }}
                  >
                    −
                  </button>

                  <span className="font-semibold">{item.qty || 1}</span>

                  <button
                    className="w-6 h-6 bg-gray-200 rounded"
                    onClick={() => {
                      updateQuantity(index, (item.qty || 1) + 1);
                      loadCart();
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  className="text-red-500 text-sm hover:underline"
                  onClick={() => {
                    removeFromCart(index);
                    loadCart();
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-8 bg-white p-5 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Order Summary</h3>
            <div className="flex justify-between text-sm mb-4">
              <span>Subtotal:</span>
              <span className="font-bold">₹{subtotal.toFixed(2)}</span>
            </div>




            <button
              className="w-full border py-2 rounded hover:bg-gray-50"
              onClick={() => {
                clearCart();
                loadCart();
              }}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
