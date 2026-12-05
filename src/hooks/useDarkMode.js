import { useEffect, useState } from "react";

const STORAGE_KEY = "darkMode";

function getInitialMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return JSON.parse(saved) === true;
  } catch (e) {
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialMode);

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(isDarkMode));
    } catch (e) {
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  return [isDarkMode, toggleDarkMode];
}

export default useDarkMode;
