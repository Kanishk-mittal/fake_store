import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import { getCarts, getProduct, Product } from "../../../services/api";

export default async function CartPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Fetch current user's cart
  const cart = await getCarts(token);

  if (!cart || cart.products.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl p-8 sm:p-10 text-center transition-all duration-300">
          <h2 className="text-2xl font-bold text-ocean-1 dark:text-sage-1 mb-4">
            Your Cart is Empty
          </h2>
          <p className="text-sm text-ocean-2/60 dark:text-sage-2/70 mb-8">
            You don{"'"}t have any products in your cart yet. Explore our catalog to find items you like.
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-6 py-3 rounded-xl font-semibold text-sm text-white bg-ocean-9 dark:bg-sage-2 hover:bg-ocean-10 dark:hover:bg-sage-1 transition-all"
          >
            🛒 Go Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Fetch details for each product in the cart in parallel
  const productPromises = cart.products.map(async (cartItem) => {
    const detail = await getProduct(cartItem.productId);
    return {
      productId: cartItem.productId,
      quantity: cartItem.quantity,
      detail,
    };
  });

  const cartItemsDetailed = await Promise.all(productPromises);

  // Filter out any products that failed to load
  const validItems = cartItemsDetailed.filter(
    (item): item is { productId: number; quantity: number; detail: Product } =>
      item.detail !== null
  );

  // Compute total aggregates
  const totalItems = validItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = validItems.reduce(
    (acc, item) => acc + item.detail.price * item.quantity,
    0
  );

  return (
    <div className="w-full max-w-5xl mx-auto">
      <h1 className="text-3xl font-extrabold tracking-tight text-ocean-1 dark:text-sage-1 mb-8">
        Your Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 overflow-hidden transition-all duration-300 p-6 sm:p-8">
            <div className="flow-root">
              <ul className="-my-6 divide-y divide-ocean-4/10 dark:divide-sage-4/30">
                {validItems.map((item) => (
                  <li key={item.productId} className="flex py-6">
                    {/* Item Image Container */}
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-white p-2 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.detail.image}
                        alt={item.detail.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    {/* Item Information */}
                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-bold text-ocean-1 dark:text-sage-1">
                          <h3 className="line-clamp-2 pr-4 text-sm sm:text-base hover:text-ocean-9 dark:hover:text-sage-2 transition-colors">
                            <Link href={`/product/${item.productId}`}>
                              {item.detail.title}
                            </Link>
                          </h3>
                          <p className="ml-4 text-sm sm:text-base text-ocean-9 dark:text-sage-1">
                            ${(item.detail.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <p className="mt-1 text-xs uppercase font-bold tracking-wider text-ocean-2/70 dark:text-sage-2/70">
                          {item.detail.category}
                        </p>
                      </div>

                      <div className="flex flex-1 items-end justify-between text-xs sm:text-sm">
                        <div className="text-ocean-2/70 dark:text-sage-2/70 font-semibold">
                          Unit Price: ${item.detail.price.toFixed(2)}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-ocean-2/70 dark:text-sage-2/70 font-medium">
                            Qty:
                          </span>
                          <span className="font-bold text-ocean-1 dark:text-sage-1 bg-zinc-100 dark:bg-ocean-1 border border-zinc-200 dark:border-sage-4 px-3 py-1 rounded-lg">
                            {item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 p-6 sm:p-8 transition-all duration-300">
            <h2 className="text-xl font-bold text-ocean-1 dark:text-sage-1 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between text-sm text-ocean-2/70 dark:text-sage-2/70 font-semibold">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-ocean-2/70 dark:text-sage-2/70 font-semibold">
                <span>Shipping</span>
                <span className="text-emerald-600 dark:text-emerald-400">Free</span>
              </div>
              <div className="flex justify-between text-sm text-ocean-2/70 dark:text-sage-2/70 font-semibold">
                <span>Tax</span>
                <span>$0.00</span>
              </div>

              <hr className="border-ocean-4/10 dark:border-sage-4/20" />

              <div className="flex justify-between text-lg font-black text-ocean-1 dark:text-sage-1">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full mt-8 py-3 px-4 rounded-xl font-bold text-sm text-white dark:text-sage-5 bg-ocean-9 dark:bg-sage-2 hover:bg-ocean-10 dark:hover:bg-sage-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ocean-9 dark:focus:ring-sage-2 active:scale-[0.98] transition-all duration-150 cursor-pointer shadow-md shadow-ocean-9/10 dark:shadow-black/20 text-center">
              💳 Proceed to Checkout
            </button>

            <div className="mt-4 text-center">
              <Link
                href="/dashboard"
                className="text-xs font-bold text-ocean-9 dark:text-sage-2 hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
