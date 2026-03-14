import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Get in <span className="text-[#CCFF00]">Touch</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Ready to take your career to the next level?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Contact Info</h3>
              <p className="text-zinc-400 flex items-center gap-2">
                <span className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center text-[#CCFF00]"><Users size={14} /></span>
                Manasseh Siyé Kunda
              </p>
              <p className="text-zinc-400 flex items-center gap-2">
                <span className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center text-[#CCFF00]"><Users size={14} /></span>
                +2781 596 3781
              </p>
              <p className="text-zinc-400 flex items-center gap-2">
                <span className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center text-[#CCFF00]"><Users size={14} /></span>
                manassehkunda@gmail.com / loudlivemag@gmail.com
              </p>
              <p className="text-zinc-400 flex items-center gap-2">
                <span className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center text-[#CCFF00]"><Users size={14} /></span>
                @loudlivegram
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Location</h3>
              <p className="text-zinc-400">
                South Africa
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Company Details</h3>
              <p className="text-zinc-400">
                Registered Company Name: Loud Live Ent.
              </p>
              <p className="text-zinc-400">
                Directors: Manasseh Siyé Kunda
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-zinc-400">Name</label>
                  <Input placeholder="Your Name" className="bg-black border-white/10 text-white placeholder:text-zinc-600 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-zinc-400">Email</label>
                  <Input placeholder="your@email.com" type="email" className="bg-black border-white/10 text-white placeholder:text-zinc-600 focus:border-[#CCFF00]" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-zinc-400">Subject</label>
                <Input placeholder="What's this about?" className="bg-black border-white/10 text-white placeholder:text-zinc-600 focus:border-[#CCFF00]" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-zinc-400">Message</label>
                <Textarea placeholder="Tell us more..." className="bg-black border-white/10 text-white placeholder:text-zinc-600 focus:border-[#CCFF00] min-h-[150px]" />
              </div>

              <Button className="w-full bg-[#CCFF00] text-black hover:bg-white border-none font-bold uppercase tracking-wider h-12">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
