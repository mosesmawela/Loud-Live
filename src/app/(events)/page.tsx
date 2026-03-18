import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TextCarousel } from "@/components/ui/text-carousel";
import { ArrowLeft } from "lucide-react";

export default function Events() {
  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20 flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight mb-6 text-foreground flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-muted-foreground">EVENTS</span>
            <span className="bg-accent text-accent-foreground shadow-sm px-8 py-2 md:py-4 rounded-full">
              <TextCarousel words={["COMING SOON", "TBA", "LOADING..."]} interval={2500} />
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mt-8">
            We are currently curating our upcoming events and shows. Stay tuned for announcements.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/">
            <Button variant="outline" className="rounded-full px-8 h-14 text-lg border-border hover:bg-muted transition-all">
              <ArrowLeft className="mr-2 w-5 h-5" /> Back to Home
            </Button>
          </Link>
        </motion.div>
        
        {/* Coming Soon Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 px-6"
        >
          <p className="text-muted-foreground text-sm">
            <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs">COMING SOON</span> 
            Check back regularly for updates on our upcoming events, shows, and industry appearances.
          </p>
        </motion.div>
      </div>
    </div>
  );
}