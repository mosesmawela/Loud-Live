import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface TextCarouselProps {
  words: string[];
  interval?: number;
  className?: string;
}

export function TextCarousel({ words, interval = 3000, className = "" }: TextCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <div className={`relative inline-block overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{
            type: "spring" as const,
            stiffness: 300,
            damping: 20,
            mass: 1,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {words[index]}
        </motion.div>
      </AnimatePresence>
      {/* Invisible placeholder to maintain width based on the longest word */}
      <div className="invisible" aria-hidden="true">
        {words.reduce((a, b) => (a.length > b.length ? a : b))}
      </div>
    </div>
  );
}
