"use client";

import { useEffect, useState } from "react";
import CustomButton from "../Button/Button";

const THEMES = {
  light: {
    name: 'lara-light-blue',
    icon: 'pi pi-moon'
  },
  dark: {
    name: 'lara-dark-blue',
    icon: 'pi pi-sun'
  }
};

const ThemeSwitcher = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setDarkMode(true);
      applyTheme(true);
    }
  }, []);

  const applyTheme = (isDark: boolean) => {
    const themeName = isDark ? THEMES.dark.name : THEMES.light.name;

    const linkElement = document.getElementById('theme-link') as HTMLLinkElement;
    
    if (linkElement) {
      linkElement.href = `/themes/${themeName}/theme.css`;
      localStorage.setItem("theme", isDark ? "dark" : "light");
    }
  };

  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    applyTheme(newDarkMode);
  };

  return (
    <CustomButton
      icon={darkMode ? THEMES.dark.icon : THEMES.light.icon}
      onClick={toggleTheme}
      className="p-button-text p-button-rounded"
      tooltip={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    />
  );
};

export default ThemeSwitcher;