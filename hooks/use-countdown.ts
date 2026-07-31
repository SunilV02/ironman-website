"use client";

import { useState, useEffect } from "react";
import { getCountdownDays } from "@/lib/utils";

export function useCountdown(targetDate: string) {
  const [countdown, setCountdown] = useState(getCountdownDays(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getCountdownDays(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return countdown;
}
