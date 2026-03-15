"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/theme.store";
import { useAppStore } from "@/stores/app.store";
import { Loader } from "../ui";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useAppStore((s) => s.hydrated);
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");

    if (theme === "system") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.add(isDark ? "dark" : "light");
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  if (!isHydrated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader />
      </div>
    );
  }

  return <>{children}</>;
}
