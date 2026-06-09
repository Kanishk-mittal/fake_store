"use client";

import React from "react";

export interface InputProps {
  name: string;
  value: string;
  setValue: (val: string) => void;
  type: string;
  placeholder?: string;
  error?: string;
}

export function Input({
  name,
  value,
  setValue,
  type,
  placeholder,
  error,
}: InputProps) {
  // Generate a user-friendly label from the field name (e.g. "username" -> "Username")
  const labelText = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-bold uppercase tracking-wider text-ocean-2 dark:text-sage-2 mb-2"
      >
        {labelText}
      </label>
      <input
        id={name}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-ocean-1 border text-sm text-ocean-1 dark:text-sage-1 placeholder-zinc-400 dark:placeholder-sage-3/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
          error
            ? "border-rose-500 focus:ring-rose-500"
            : "border-zinc-200 dark:border-sage-4 focus:ring-ocean-3 dark:focus:ring-sage-2"
        }`}
      />
      {error && (
        <p className="text-xs text-rose-500 mt-1.5 font-medium">{error}</p>
      )}
    </div>
  );
}
