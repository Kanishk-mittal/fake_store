import React from "react";

export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 p-8 sm:p-10 transition-all duration-300">
        <h1 className="text-3xl font-extrabold tracking-tight text-ocean-1 dark:text-sage-1 mb-4">
          About FakeStore
        </h1>
        <div className="p-6 rounded-xl bg-ocean-4/15 dark:bg-ocean-1 border border-ocean-3/30 dark:border-sage-3/40 text-ocean-2 dark:text-sage-2 text-sm mb-6">
          <p className="font-semibold">Our Mission</p>
          <p className="mt-2 text-xs opacity-80">
            FakeStore is an e-commerce platform prototype leveraging Next.js Server Components, strict TypeScript type safety, custom color themes, and secure cookie route guarding.
          </p>
        </div>
        <p className="text-sm text-ocean-2/60 dark:text-sage-2/70">
          This is a placeholder page for the about section. In a production build, this will detail our company story, engineering stack, and customer services.
        </p>
      </div>
    </div>
  );
}
