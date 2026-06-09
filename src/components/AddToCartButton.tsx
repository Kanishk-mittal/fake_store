"use client";

import React, { useState } from "react";
import { addToCart } from "../services/api";

export interface AddToCartButtonProps {
  productId: number;
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddToCart = async () => {
    setLoading(true);
    setError(null);
    setAdded(false);

    const success = await addToCart(productId);

    if (success) {
      setAdded(true);
      // Reset success indicator after 3 seconds
      setTimeout(() => {
        setAdded(false);
      }, 3000);
    } else {
      setError("Could not add item to cart. Please try again.");
    }
    setLoading(false);
  };

  if (added) {
    return (
      <div className="w-full">
        <button
          disabled
          className="w-full bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 cursor-default flex items-center justify-center gap-2"
        >
          <span>✓</span> Added to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <button
        onClick={handleAddToCart}
        disabled={loading}
        className="w-full bg-ocean-9 dark:bg-sage-2 hover:bg-ocean-10 dark:hover:bg-sage-1 text-white dark:text-sage-5 font-semibold py-3 px-6 rounded-xl transition-all duration-150 active:scale-[0.98] cursor-pointer shadow-md shadow-ocean-9/10 dark:shadow-black/20 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Adding to Cart...</span>
          </>
        ) : (
          <span>🛒 Add to Cart</span>
        )}
      </button>

      {error && (
        <p className="text-xs text-rose-500 mt-2 font-medium text-center">
          {error}
        </p>
      )}
    </div>
  );
}
