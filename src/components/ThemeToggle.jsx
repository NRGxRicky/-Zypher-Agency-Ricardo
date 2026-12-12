import React, { useEffect, useState, useRef } from "react";
import { Sun, Moon } from "lucide-react";
import gsap from "gsap";

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState("light");
  const buttonRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      const initialTheme = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      setTheme(initialTheme);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");

    // GSAP tween on click: simple rotation & scale pop
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { rotate: 0, scale: 0.8 },
        { rotate: 360, scale: 1, duration: 0.5, ease: "back.out(1.5)" }
      );
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      className={`grid place-items-center w-9 h-9 rounded-full border border-border bg-card text-foreground hover:bg-muted cursor-pointer transition-colors ${className}`}
    >
      {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
