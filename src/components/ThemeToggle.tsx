"use client";

import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button className={styles.toggle} onClick={toggle} aria-label="Switch between light and dark theme">
      <svg className={styles.sun} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="9" r="3.5" />
        <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4" />
      </svg>
      <svg className={styles.moon} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15.5 11A7 7 0 017 2.5a7 7 0 108.5 8.5z" />
      </svg>
    </button>
  );
}