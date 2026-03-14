import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0 opacity-20" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="z-10 text-center max-w-4xl border-2 border-border bg-card p-12 shadow-[8px_8px_0px_0px_var(--color-accent)]"
      >
        <div className="inline-block bg-accent text-accent-foreground px-4 py-1 font-mono text-sm font-bold mb-8 border-2 border-foreground">
          SYSTEM ONLINE v1.0
        </div>
        
        <img 
          src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
          alt="LOUD LIVE" 
          className="h-32 md:h-48 w-auto mx-auto mb-8 dark:invert transition-all duration-300"
        />
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 font-mono tracking-tight border-y-2 border-border py-4">
          ARTIST OPERATING SYSTEM
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link to="/submit">
            <Button className="w-64 h-16 text-lg bg-accent text-accent-foreground border-2 border-accent hover:bg-transparent hover:text-accent font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:shadow-none transition-all">
              Artist Submission
            </Button>
          </Link>
          
          <Link to="/admin">
            <Button variant="outline" className="w-64 h-16 text-lg border-2 border-border text-foreground hover:border-accent hover:text-accent font-bold uppercase tracking-wider hover:bg-background">
              Internal Dashboard
            </Button>
          </Link>
        </div>

        <div className="mt-8">
          <Link to="/about">
            <Button variant="ghost" className="text-muted-foreground hover:text-accent font-mono text-sm uppercase tracking-widest hover:bg-transparent">
              [ SYSTEM INFO / ABOUT US ]
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full border-t-2 border-border bg-background p-4 flex justify-between items-center text-xs font-mono uppercase text-muted-foreground">
        <div>Loud Live Inc.</div>
        <div className="flex gap-4">
          <span>Johannesburg</span>
          <span>Cape Town</span>
        </div>
        <div>© 2026</div>
      </div>
    </div>
  );
}
