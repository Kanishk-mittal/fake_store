import React from "react";
import { getProducts } from "../../../services/api";
import { ProductCard } from "../../../components/ProductCard";

export default async function DashboardPage() {
  const products = await getProducts();

  return (
    <div className="w-full">
      <h1 className="text-3xl font-extrabold tracking-tight text-ocean-1 dark:text-sage-1 mb-8">
        Products Catalog
      </h1>
      
      {products.length === 0 ? (
        <div className="p-8 text-center text-ocean-2/65 dark:text-sage-2/70 bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
