"use client";

import { useEffect, useState } from "react";

function torontoTime() {
  return new Date().toLocaleTimeString("en-CA", {
    timeZone: "America/Toronto",
    hour12: false,
  });
}

export default function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(torontoTime());
    const id = setInterval(() => setTime(torontoTime()), 1000);
    return () => clearInterval(id);
  }, []);

  return <b style={{ fontVariantNumeric: "tabular-nums" }}>{time ?? "--:--:--"} ET</b>;
}