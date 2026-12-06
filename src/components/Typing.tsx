"use client";

import { useEffect, useState } from "react";
import styles from "./Typing.module.css";

const ROLES = [
  "front-end in React + TypeScript",
  "full-stack apps on Supabase",
  "projects from idea to launch",
  "software that fits how a business works",
];

export default function Typing() {
  const [text, setText] = useState(ROLES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let roleIndex = 0;
    let charCount = ROLES[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    function step() {
      const word = ROLES[roleIndex];
      if (deleting) {
        charCount--;
        setText(word.slice(0, charCount));
        if (charCount === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
        }
        timer = setTimeout(step, 28);
      } else {
        charCount++;
        setText(word.slice(0, charCount));
        if (charCount === word.length) {
          deleting = true;
          timer = setTimeout(step, 2200); // pause on the full phrase
        } else {
          timer = setTimeout(step, 55);
        }
      }
    }

    timer = setTimeout(step, 2400);
    return () => clearTimeout(timer); // cleanup: stop the loop when the component goes away
  }, []);

  return (
    <span className={styles.line}>
      &gt; <span className={styles.text}>{text}</span>
      <span className={styles.caret} aria-hidden="true" />
    </span>
  );
}