"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "../services/api";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navLinks = [
    { name: "Products", href: "/dashboard" },
    { name: "About", href: "/about" },
    { name: "Cart", href: "/cart" },
  ];

  return (
    <nav className="w-full bg-white dark:bg-sage-5 border-b border-ocean-4/20 dark:border-sage-3/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Side: Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/dashboard" 
              className="text-xl font-bold tracking-tight text-ocean-1 dark:text-sage-1"
            >
              FakeStore
            </Link>
          </div>

          {/* Middle: Navigation Links */}
          <div className="hidden sm:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-ocean-9 dark:text-sage-1 border-b-2 border-ocean-9 dark:border-sage-1 pb-1"
                      : "text-ocean-2/70 dark:text-sage-2/70 hover:text-ocean-1 dark:hover:text-sage-1"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Side: Theme Toggle & Logout Button */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 active:scale-[0.98] transition-all cursor-pointer shadow-sm shadow-rose-600/20"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links (visible on small screens) */}
        <div className="flex sm:hidden justify-center space-x-6 pb-3 border-t border-ocean-4/10 dark:border-sage-4/30 pt-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-ocean-9 dark:text-sage-1"
                    : "text-ocean-2/70 dark:text-sage-2/70"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
