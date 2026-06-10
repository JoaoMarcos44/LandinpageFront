import { useState, useEffect } from "react";

export function useCountUp(targetValue: number, durationMs: number = 1500) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    // Avoid division by zero and handle instant finish if target is 0
    if (targetValue === 0) {
      setCurrentValue(0);
      return;
    }

    const stepTime = Math.max(Math.floor(durationMs / targetValue), 10);
    const increment = Math.max(Math.ceil(targetValue / (durationMs / stepTime)), 1);

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetValue) {
        setCurrentValue(targetValue);
        clearInterval(timer);
      } else {
        setCurrentValue(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [targetValue, durationMs]);

  return currentValue;
}
