import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            About <span className="text-[#CCFF00]">Loud Live</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Scaling Independent Artists into Commercial Brands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop" 
              alt="Loud Live Team" 
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-black uppercase tracking-tight">Our Mission</h2>
            <p className="text-zinc-400 leading-relaxed">
              Loud Live Ent. is an independent music services and artist development company based in South Africa. Established in 2020, we specialize in scaling independent artists and DJs into structured, commercially viable brands through strategic rollout planning, distribution, and audience development.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              We believe in the power of independence. Our goal is to provide artists with the tools, resources, and strategies they need to succeed on their own terms, without signing away their rights.
            </p>
            
            <div className="pt-6">
              <h3 className="text-xl font-bold uppercase mb-2 text-[#CCFF00]">Manasseh Siyé Kunda</h3>
              <p className="text-sm text-zinc-500 uppercase tracking-wider">Director & Founder</p>
            </div>

            <div className="flex gap-4 pt-4">
              <Link to="/contact">
                <Button className="bg-[#CCFF00] text-black hover:bg-white border-none">
                  Contact Us
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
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
