"use client";

import { useRef } from "react";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export default function TiltCard({ className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const card = ref.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;   // 0 = left edge, 1 = right edge
    const y = (e.clientY - box.top) / box.height;   // 0 = top, 1 = bottom

    card.style.transform = `rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
    card.style.setProperty("--gx", `${x * 100}%`);  // where the light reflection sits
    card.style.setProperty("--gy", `${y * 100}%`);
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div ref={ref} className={className} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {children}
    </div>
  );
}