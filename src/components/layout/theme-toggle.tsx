"use client";

import {Moon, Sun} from "lucide-react";
import {useTranslations} from "next-intl";
import {useEffect, useState} from "react";
import {useTheme} from "@/components/layout/theme-provider";

export function ThemeToggle() {
  const {resolvedTheme, setTheme} = useTheme();
  const t = useTranslations();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? t("common.switchToLight") : t("common.switchToDark")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-text shadow-soft transition hover:-translate-y-0.5 hover:bg-surface focus-visible:ring-4 focus-visible:ring-accent/20"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </button>
  );
}
