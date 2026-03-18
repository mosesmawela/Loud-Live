import { motion } from "motion/react";

export function AnimatedBeam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path 
        d="M0,50 Q50,0 100,50" 
        fill="none" 
        stroke="rgba(255,255,255,0.1)" 
        strokeWidth="2" 
      />
      <motion.path 
        d="M0,50 Q50,0 100,50" 
        fill="none" 
        stroke="#CCFF00" 
        strokeWidth="2"
        initial={{ strokeDasharray: "0 100", strokeDashoffset: 0 }}
        animate={{ strokeDasharray: "20 100", strokeDashoffset: -100 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}
