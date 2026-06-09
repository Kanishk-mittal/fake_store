"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ThemeToggle } from "../components/ThemeToggle";
import { Form, FormFieldConfig } from "../components/Form";
import { login } from "../services/api";
import Link from "next/link";

function LoginCardContent() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const isRegistered = searchParams.get("registered") === "true";

  // Form submit handler that receives the validated key-value data
  const handleFormSubmit = async (formData: Record<string, string>) => {
    setLoading(true);
    setError(null);
    setToken(null);

    const result = await login(formData.username, formData.password);

    if (result.success) {
      setToken(result.data);
      router.push("/dashboard");
    } else {
      setError(result.data);
    }
    setLoading(false);
  };

  // Reusable Form Config Object mapping field names to states, types, and validation rules
  const formFields: Record<string, FormFieldConfig> = {
    username: {
      type: "text",
      value: username,
      setValue: setUsername,
      placeholder: "e.g. johnd",
      validator: (val: string) => {
        if (!val.trim()) {
          return "Username is required.";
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
    <div className="relative z-10 w-full max-w-md">
      {/* Login Card */}
      <div className="bg-white dark:bg-sage-5 border border-ocean-4/40 dark:border-sage-3/40 rounded-2xl shadow-xl shadow-ocean-1/5 dark:shadow-black/40 p-8 sm:p-10 transition-all duration-300">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-ocean-1 dark:text-sage-1">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-ocean-2/60 dark:text-sage-2/70">
            Sign in to your account
          </p>
        </div>

        {/* Successful Registration Callout */}
        {isRegistered && !token && (
          <div className="mb-6 p-4 rounded-xl bg-sage-2/20 border border-sage-3/50 text-sage-5 dark:text-sage-1 text-sm font-semibold">
            🎉 Registration successful! Please sign in with your credentials.
          </div>
        )}

        {/* Dynamic Reusable Form Component */}
        <Form
          fields={formFields}
          onSubmit={handleFormSubmit}
          submitLabel="Sign In"
          loading={loading}
        />

        {/* Success Message */}
        {token && (
          <div className="mt-6 p-4 rounded-xl bg-ocean-4/15 dark:bg-sage-5 border border-ocean-3/30 dark:border-sage-3/40 text-ocean-2 dark:text-sage-1 text-sm break-all font-mono">
            <div className="font-bold mb-1 flex items-center gap-2 text-ocean-9 dark:text-sage-2">
              <span className="h-2 w-2 rounded-full bg-ocean-9 dark:bg-sage-2 animate-pulse"></span>
              Login Successful!
            </div>
            <div className="text-xs opacity-90 mt-1 select-all">
              Token: {token}
            </div>
            <div className="text-xs text-ocean-2/50 dark:text-sage-2/50 mt-2 italic">
              Token has been saved to localStorage.
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 rounded-xl bg-ocean-9/5 dark:bg-sage-10/10 border border-ocean-9/30 text-ocean-9 dark:text-sage-1 text-sm font-medium">
            <div className="font-bold mb-1">Error</div>
            <div className="text-xs opacity-90">{error}</div>
          </div>
        )}

        {/* Navigation to Registration Page */}
        <div className="mt-6 text-center text-xs text-ocean-2/60 dark:text-sage-2/70">
          {"Don't have an account?"}{" "}
          <Link 
            href="/register"
            className="font-bold text-ocean-9 dark:text-sage-1 hover:underline ml-1"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* Demo Credentials Tip */}
      <div className="mt-6 text-center text-xs text-ocean-2/50 dark:text-sage-2/60">
        Demo username: <code className="text-ocean-9 dark:text-sage-2 font-mono">johnd</code> | Password: <code className="text-ocean-9 dark:text-sage-2 font-mono">m38384*</code>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4 bg-ocean-5 dark:bg-ocean-1 transition-colors duration-300 font-sans selection:bg-ocean-3 dark:selection:bg-sage-3 selection:text-white">
      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <Suspense fallback={
        <div className="text-ocean-2 dark:text-sage-2 text-sm font-medium">
          Loading login...
        </div>
      }>
        <LoginCardContent />
      </Suspense>
    </div>
  );
}
