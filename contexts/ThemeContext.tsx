import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";

import { colors } from "@/consts/colors";

const ThemeContext = createContext<
  | {
      theme: typeof colors.light;
      colorScheme: "light" | "dark";
      toggleTheme: () => void;
    }
  | undefined
>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");
        if (savedTheme === "dark" || savedTheme === "light") {
          setColorScheme(savedTheme);
        }
      } catch (e) {
        console.error("Failed to load theme", e);
      } finally {
        setLoaded(true);
      }
    })();
  }, [setColorScheme]);

  const toggleTheme = () => {
    const newTheme = colorScheme === "dark" ? "light" : "dark";
    setColorScheme(newTheme);
    AsyncStorage.setItem("theme", newTheme);
  };

  const activeTheme = colorScheme === "dark" ? colors.dark : colors.light;

  if (!loaded) return null;

  return (
    <ThemeContext.Provider
      value={{
        theme: activeTheme,
        colorScheme: colorScheme ?? "light",
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
