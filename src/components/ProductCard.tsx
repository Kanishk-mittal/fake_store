import React from "react";
import Link from "next/link";
import { Product } from "../services/api";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group bg-white dark:bg-sage-5 border border-ocean-4/20 dark:border-sage-3/40 rounded-2xl overflow-hidden hover:shadow-xl hover:border-ocean-3/30 dark:hover:border-sage-2/30 transition-all duration-300 flex flex-col justify-between h-full shadow-md shadow-ocean-1/5"
    >
      {/* Product Image Container */}
      <div className="relative w-full h-48 bg-white p-4 flex items-center justify-center border-b border-ocean-4/10 dark:border-sage-4/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Product Details Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-block text-[10px] uppercase font-bold tracking-wider text-ocean-2 dark:text-sage-2 mb-2">
            {product.category}
          </span>
          <h3 className="text-sm font-bold text-ocean-1 dark:text-sage-1 line-clamp-2 mb-2 group-hover:text-ocean-9 dark:group-hover:text-sage-1 transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-base font-extrabold text-ocean-9 dark:text-sage-1">
            ${product.price.toFixed(2)}
          </span>
          
          <div className="flex items-center text-xs text-amber-500 font-semibold gap-1">
            <span>⭐</span>
            <span>{product.rating.rate}</span>
            <span className="text-ocean-2/50 dark:text-sage-2/50 font-normal">
              ({product.rating.count})
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
