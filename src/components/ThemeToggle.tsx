import sun from "../assets/images/sun.png";
import moon from "../assets/images/moon.png";

import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "dark";
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <img src={sun} className="sun" alt="sun" />
      <img src={moon} className="moon" alt="moon" />
    </button>
  );
};
