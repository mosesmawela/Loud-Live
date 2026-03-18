import { motion } from "motion/react";

interface LineMaskRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

export function LineMaskReveal({ text, delay = 0, className = "" }: LineMaskRevealProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 0.8,
          delay: delay,
          ease: [0.16, 1, 0.3, 1], // Custom easing for a smooth, cinematic feel
        }}
      >
        {text}
      </motion.div>
    </div>
  );
}
