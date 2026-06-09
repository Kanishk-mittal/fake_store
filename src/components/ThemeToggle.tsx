"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted) {
    return (
      <button 
        disabled
        className="px-4 py-2 rounded-xl text-xs font-medium border border-zinc-200 bg-white text-zinc-400 dark:border-sage-3 dark:bg-sage-5 transition-all cursor-not-allowed"
      >
        Loading Theme...
      </button>
    );
  }

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <button
      onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
      className="px-4 py-2 rounded-xl text-xs font-semibold border border-zinc-200 bg-white text-zinc-800 dark:border-sage-3 dark:bg-sage-5 dark:text-sage-1 hover:bg-zinc-50 dark:hover:bg-sage-4 transition-all cursor-pointer shadow-sm"
    >
      {currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
