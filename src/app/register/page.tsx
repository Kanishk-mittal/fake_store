"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "../../components/ThemeToggle";
import { Form, FormFieldConfig } from "../../components/Form";
import { register } from "../../services/api";
import Link from "next/link";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();

  // Form submit handler that receives the validated key-value data
  const handleFormSubmit = async (formData: Record<string, string>) => {
    setLoading(true);
    setError(null);

    const success = await register(
      formData.username,
      formData.email,
      formData.password
    );

    if (success) {
      // Redirect to login page with query parameter to display success instruction
      router.push("/?registered=true");
    } else {
      setError("Registration failed. Please try again.");
      setLoading(false);
    }
  };

  // Reusable Form Config Object mapping field names to states, types, and validation rules
  const formFields: Record<string, FormFieldConfig> = {
    username: {
      type: "text",
      value: username,
      setValue: setUsername,
      placeholder: "e.g. johnd_doe",
      validator: (val: string) => {
        if (!val.trim()) {
          return "Username is required.";
        }
        return null;
      },
    },
    email: {
      type: "email",
      value: email,
      setValue: setEmail,
      placeholder: "e.g. john@example.com",
      validator: (val: string) => {
        if (!val.trim()) {
          return "Email is required.";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
          return "Please enter a valid email address.";
        }
        return null;
      },
    },
    password: {
      type: "password",
      value: password,
      setValue: setPassword,
      placeholder: "••••••••",
      validator: (val: string) => {
        if (!val) {
          return "Password is required.";
        }
        if (val.length < 4) {
          return "Password must be at least 4 characters.";
        }
        return null;
      },
    },
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4 bg-ocean-5 dark:bg-ocean-1 transition-colors duration-300 font-sans selection:bg-ocean-3 dark:selection:bg-sage-3 selection:text-white">
      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Register Card */}
        <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 p-8 sm:p-10 transition-all duration-300">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-ocean-1 dark:text-sage-1">
              Create an Account
            </h1>
            <p className="mt-2 text-sm text-ocean-2/60 dark:text-sage-2/70">
              Sign up to get started
            </p>
          </div>

          {/* Dynamic Reusable Form Component */}
          <Form
            fields={formFields}
            onSubmit={handleFormSubmit}
            submitLabel="Sign Up"
            loading={loading}
          />

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-ocean-9/5 dark:bg-sage-10/10 border border-ocean-9/30 text-ocean-9 dark:text-sage-1 text-sm font-medium">
              <div className="font-bold mb-1">Error</div>
              <div className="text-xs opacity-90">{error}</div>
            </div>
          )}

          {/* Navigation to Login Page */}
          <div className="mt-6 text-center text-xs text-ocean-2/60 dark:text-sage-2/70">
            Already have an account?{" "}
            <Link 
              href="/"
              className="font-bold text-ocean-9 dark:text-sage-1 hover:underline ml-1"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
