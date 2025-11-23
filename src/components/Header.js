import React from "react";
import ThemeToggle from "./ThemeToggle";
import { useWeather } from "../hooks/useWeather";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { dark } = useTheme();
  return (
    <header className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">Weather & Notes</h1>
        <p className="text-sm opacity-80">Your daily forecast with a personal ouch</p>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </header>
  );
}
