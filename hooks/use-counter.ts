"use client";

import { useState, useEffect } from "react";
import { easeInOutQuart } from "@/lib/utils";

export function useCounter(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();

    const update = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.floor(easeInOutQuart(progress) * target));
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, [target, duration, start]);

  return value;
}
