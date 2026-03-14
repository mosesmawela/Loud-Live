import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RetroWindow } from "@/components/ui/retro-window";
import { ArrowRight, Music, Users, TrendingUp, Globe, Terminal, Folder } from "lucide-react";
import { RetroTextEffect } from "@/components/ui/retro-text-effect";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden retro-grid">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl z-10"
        >
          <RetroWindow title="WELCOME.EXE" className="bg-black/80 backdrop-blur-sm border-white shadow-[8px_8px_0px_0px_#CCFF00]">
            <div className="p-8 md:p-12 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-[#CCFF00] text-black px-2 py-1 font-mono text-xs font-bold uppercase mb-4 border-2 border-black shadow-[4px_4px_0px_0px_white]"
              >
                System Online: v2.0.26
              </motion.div>

              <div className="flex justify-center mb-8">
                <img 
                  src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
                  alt="LOUD LIVE" 
                  className="h-24 md:h-32 w-auto dark:invert transition-all duration-300"
                />
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <RetroTextEffect text="Scaling Independent" delay={500} /> <br/>
                <span className="text-[#CCFF00] text-stroke-black">
                  <RetroTextEffect text="Artists" delay={1500} />
                </span> <br/>
                <RetroTextEffect text="into Commercial Brands" delay={2500} />
              </h1>
              
              <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto font-mono border-l-4 border-[#CCFF00] pl-4 text-left bg-zinc-900/50 p-4">
                <span className="text-[#CCFF00] mr-2">$</span>
                Loud Live Ent. is the premier artist development and music services company in South Africa. We build careers, not just hype.
                <span className="animate-pulse inline-block w-2 h-4 bg-[#CCFF00] ml-1 align-middle"></span>
              </p>

              <div className="flex flex-col md:flex-row gap-4 justify-center items-center pt-8">
                <Link to="/submit">
                  <Button variant="retro" size="lg" className="w-full md:w-auto text-lg h-14 px-8 bg-[#CCFF00] text-black border-black hover:bg-white hover:shadow-[4px_4px_0px_0px_black]">
                    Initialize Artist Submission <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/submit-release">
                  <Button variant="retro" size="lg" className="w-full md:w-auto text-lg h-14 px-8 border-white text-white hover:bg-white hover:text-black">
                    <Folder className="mr-2 w-5 h-5" /> Submit Release
                  </Button>
                </Link>
              </div>
            </div>
          </RetroWindow>
        </motion.div>

        {/* Floating Icons / Decor */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 hidden lg:block"
        >
          <div className="w-16 h-16 bg-white border-2 border-black shadow-[4px_4px_0px_0px_#CCFF00] flex items-center justify-center">
            <Music className="text-black w-8 h-8" />
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 hidden lg:block"
        >
          <div className="w-16 h-16 bg-[#CCFF00] border-2 border-black shadow-[4px_4px_0px_0px_white] flex items-center justify-center">
            <Terminal className="text-black w-8 h-8" />
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b-4 border-white pb-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-2 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#CCFF00]"></div>
                Core_Services.dll
              </h2>
              <p className="text-zinc-400 font-mono text-sm">Loading modules...</p>
            </div>
            <Link to="/services">
              <Button variant="retro" className="hidden md:flex text-xs h-8">View All Services</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceWindow 
              icon={<Music className="w-6 h-6" />}
              title="Distribution"
              desc="Global reach across Spotify, Apple Music, and 150+ stores."
              delay={0}
            />
            <ServiceWindow 
              icon={<Users className="w-6 h-6" />}
              title="Management"
              desc="Strategic career planning and brand development."
              delay={0.1}
            />
            <ServiceWindow 
              icon={<TrendingUp className="w-6 h-6" />}
              title="Digital_PR"
              desc="Campaign execution that cuts through the noise."
              delay={0.2}
            />
            <ServiceWindow 
              icon={<Globe className="w-6 h-6" />}
              title="Touring"
              desc="Logistics and booking for local and international tours."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <RetroWindow title="SYSTEM_ALERT" className="max-w-4xl mx-auto bg-[#CCFF00] border-black shadow-[12px_12px_0px_0px_white]">
          <div className="p-12 text-center space-y-8">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none text-black">
              Ready to <br/>Level Up?
            </h2>
            <p className="text-xl font-bold font-mono text-black max-w-2xl mx-auto">
              Join the roster of South Africa's most exciting independent talent.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
              <Link to="/book">
                <Button variant="retro" size="lg" className="bg-black text-white border-black w-full md:w-auto h-14 px-10 text-lg hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_0px_black]">
                  Book an Artist
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="retro" size="lg" className="bg-transparent border-black text-black w-full md:w-auto h-14 px-10 text-lg hover:bg-black hover:text-[#CCFF00]">
                  Work With Us
                </Button>
              </Link>
            </div>
          </div>
        </RetroWindow>
      </section>
    </div>
  );
}

function ServiceWindow({ icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <RetroWindow title={title} icon={icon} className="h-full hover:-translate-y-1 transition-transform duration-200">
        <div className="flex flex-col h-full justify-between gap-4">
          <p className="text-zinc-400 text-sm font-mono leading-relaxed border-l-2 border-zinc-800 pl-3">
            {desc}
          </p>
          <div className="flex justify-end">
            <div className="w-4 h-4 bg-[#CCFF00] animate-pulse"></div>
          </div>
        </div>
      </RetroWindow>
    </motion.div>
  );
}
