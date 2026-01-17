"use client";

import { useTheme } from "next-themes";


const ModeToggle = () => {
  const { setTheme, theme } = useTheme();

  return (
    <button
      className="absolute top-11 right-50"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

export default ModeToggle
