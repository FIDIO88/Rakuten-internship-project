"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { setThemeCookie } from "@lib/set-theme-cookie";
import { system } from "@/styles/chakra-theme";

export type Theme = "light" | "dark";

interface ThemeContextType {
  theme?: Theme;
  setTheme: (theme: Theme) => void;
}

const updateTheme = (newTheme: Theme) => {
  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(newTheme);
  document.documentElement.dataset.theme = newTheme;
  setThemeCookie(newTheme);
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({
  children,
  serverTheme,
  shouldSetCookie, // プロパティ名を変更
}: {
  children: ReactNode;
  serverTheme?: Theme;
  shouldSetCookie: boolean; // 型をbooleanに変更
}) => {
  const [theme, setThemeState] = useState<Theme | undefined>(
    serverTheme ? serverTheme : undefined
  );

  useEffect(() => {
    const clientTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : ("light" as Theme);
    setThemeState(clientTheme);
    if (shouldSetCookie && theme) {
      setThemeCookie(theme);
    }

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const newTheme = e.matches ? "dark" : "light";
      if (newTheme !== theme) {
        setThemeState(newTheme);
        updateTheme(newTheme);
      }
    };
    return () => {
      mql.removeEventListener("change", handleChange);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    if (newTheme === theme) {
      return;
    }
    setThemeState(newTheme);
    updateTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ChakraProvider value={system}>{children}</ChakraProvider>
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
