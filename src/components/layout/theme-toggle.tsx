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
      className="header-theme"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </button>
  );
}
