import { useEffect, useState, useRef } from "react";
import { useInView } from "motion/react";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

export function RetroTextEffect({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) {
  const [display, setDisplay] = useState(text.split("").map(() => chars[Math.floor(Math.random() * chars.length)]).join(""));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isInView || hasAnimated) return;

    const startTimeout = setTimeout(() => {
      let iteration = 0;
      const interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setHasAnimated(true);
        }

        iteration += 1 / 3;
      }, 30);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [text, isInView, hasAnimated, delay]);

  return <span ref={ref} className={className}>{display}</span>;
}
