/* eslint-disable react-refresh/only-export-components */
 
import { createContext, use, useEffect } from "react";
import { useLocalStorageState } from "./../hooks/useLocalStorageState";

const DarkModeContext = createContext();

function DarkModeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useLocalStorageState(
    window.matchMedia("(prefers-color-scheme: dark)").matches,
    "darkMode",
  );

  useEffect(
    function () {
      if (isDarkMode) {
        document.documentElement.classList.add("dark-mode");
        document.documentElement.classList.remove("light-mode");
      } else {
        document.documentElement.classList.remove("dark-mode");
        document.documentElement.classList.add("light-mode");
      }
    },
    [isDarkMode],
  );

  function toggleDarkMode() {
    setIsDarkMode((isDark) => !isDark);
  }

  return (
    <DarkModeContext value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext>
  );
}

function useDarkMode() {
  const context = use(DarkModeContext);

  if (context === undefined) {
    throw new Error("useDarkMode must be used within a DarkModeToggle");
  }

  return context;
}

export { DarkModeProvider, useDarkMode };
