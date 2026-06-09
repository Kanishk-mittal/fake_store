import React from "react";
import Link from "next/link";
import { getProduct } from "../../../../services/api";
import { AddToCartButton } from "../../../../components/AddToCartButton";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className="w-full max-w-xl mx-auto">
        <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl p-8 text-center transition-all duration-300">
          <h2 className="text-xl font-bold text-ocean-9 dark:text-rose-400 mb-2">
            Product Not Found
          </h2>
          <p className="text-sm text-ocean-2/60 dark:text-sage-2/70 mb-6">
            {"We couldn't retrieve details for product"} #{id}. {"It may have been deleted or the API is unavailable."}
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-5 py-2 rounded-xl text-xs font-semibold text-white bg-ocean-9 dark:bg-sage-2 hover:bg-ocean-10 dark:hover:bg-sage-1 transition-all"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Back navigation link */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-xs font-bold text-ocean-9 dark:text-sage-2 hover:underline inline-flex items-center gap-1.5"
        >
          <span>←</span> Back to Products
        </Link>
      </div>

      {/* Main product card */}
      <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 overflow-hidden transition-all duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-10">
          
          {/* Left Column: Product Image container */}
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-ocean-4/10 dark:border-sage-4/20 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[320px] max-w-full object-contain"
            />
          </div>

          {/* Right Column: Info Details & Actions */}
          <div className="flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-ocean-4/15 text-ocean-9 dark:text-sage-1 mb-2">
                  {product.category}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-ocean-1 dark:text-sage-1 tracking-tight leading-tight">
                  {product.title}
                </h1>
              </div>

              {/* Rating metrics */}
              <div className="flex items-center gap-3 text-sm font-semibold">
                <div className="flex items-center text-amber-500 gap-1">
                  <span>⭐</span>
                  <span>{product.rating.rate}</span>
                </div>
                <span className="text-zinc-300 dark:text-sage-4">|</span>
                <span className="text-ocean-2/70 dark:text-sage-2/70">
                  {product.rating.count} ratings
                </span>
              </div>

              {/* Pricing */}
              <div className="text-3xl font-black text-ocean-9 dark:text-sage-1">
                ${product.price.toFixed(2)}
              </div>

              <hr className="border-ocean-4/10 dark:border-sage-4/20" />

              {/* Description paragraph */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-ocean-2 dark:text-sage-2 mb-2">
                  Description
                </h3>
                <p className="text-sm text-ocean-2/75 dark:text-sage-2/80 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Action wrapper displaying the AddToCartButton component */}
            <div className="mt-8 pt-6 border-t border-ocean-4/10 dark:border-sage-4/20">
              <AddToCartButton productId={product.id} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
