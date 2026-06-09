"use client";

import React, { useState } from "react";
import { Input } from "./Input";

export interface FormFieldConfig {
  type: string;
  value: string;
  setValue: (val: string) => void;
  validator?: (val: string) => string | null;
  placeholder?: string;
}

export interface FormProps {
  fields: Record<string, FormFieldConfig>;
  onSubmit: (data: Record<string, string>) => void | Promise<void>;
  submitLabel: string;
  loading?: boolean;
}

export function Form({ fields, onSubmit, submitLabel, loading }: FormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    const submitData: Record<string, string> = {};

    // Validate fields and build submit payload
    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      submitData[key] = field.value;

      if (field.validator) {
        const errorMsg = field.validator(field.value);
        if (errorMsg) {
          newErrors[key] = errorMsg;
        }
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear any previous validation errors and submit
    setErrors({});
    await onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {Object.keys(fields).map((key) => {
        const field = fields[key];
        return (
          <div key={key}>
            <Input
              name={key}
              value={field.value}
              setValue={(val) => {
                field.setValue(val);
                // Clear validation error on change
                if (errors[key]) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next[key];
                    return next;
                  });
                }
              }}
              type={field.type}
              placeholder={field.placeholder}
              error={errors[key]}
            />
          </div>
        );
      })}

      <button
        type="submit"
        disabled={loading}
        className="relative w-full py-3 px-4 rounded-xl font-semibold text-sm text-white dark:text-sage-5 bg-ocean-9 dark:bg-sage-2 hover:bg-ocean-10 dark:hover:bg-sage-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ocean-9 dark:focus:ring-sage-2 active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Submitting...</span>
          </div>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
}
