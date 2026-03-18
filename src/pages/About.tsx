import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";
import { TextCarousel } from "@/components/ui/text-carousel";

export default function About() {
  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20 flex flex-col items-center"
        >
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 text-foreground flex flex-col items-center gap-4">
            <span>About Loud Live</span>
            <span className="bg-accent text-accent-foreground shadow-sm px-6 py-2 rounded-full text-3xl md:text-5xl">
              <TextCarousel words={["DISTRIBUTION", "MANAGEMENT", "DIGITAL PR", "TOURING", "BRANDING", "SYNC LICENSING", "PUBLISHING", "A&R"]} interval={2500} />
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-6">
            Scaling Independent Artists into Commercial Brands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, rotateY: 90, filter: "blur(10px)" }}
            animate={{ opacity: 1, rotateY: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center items-center p-12 bg-card/30 rounded-3xl border border-border/50 shadow-xl aspect-square"
          >
            <img 
              src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
              alt="Loud Live Logo" 
              className="w-2/3 max-w-md h-auto dark:invert transition-all duration-300"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-medium tracking-tight">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Loud Live Ent. is an independent music services and artist development company based in South Africa. Established in 2020, we specialize in scaling independent artists and DJs into structured, commercially viable brands through strategic rollout planning, distribution, and audience development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe in the power of independence. Our goal is to provide artists with the tools, resources, and strategies they need to succeed on their own terms, without signing away their rights.
            </p>
            
            <div className="pt-6">
              <h3 className="text-xl font-medium mb-2 text-foreground">Manasseh Siyé Kunda</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Director & Founder</p>
            </div>

            <div className="flex gap-4 pt-4">
              <Link to="/contact">
                <Button className="rounded-full px-8 bg-foreground text-background hover:bg-foreground/90 transition-all">
                  Contact Us
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" className="rounded-full px-8 border-border text-foreground hover:bg-muted transition-all">
                  View Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
