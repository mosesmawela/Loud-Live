import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";

export default function Roster() {
  const artists = [
    {
      name: "Kamo Mphela",
      genre: "Amapiano",
      location: "Soweto",
      image: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Deep London",
      genre: "Afro House",
      location: "East London",
      image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=1780&auto=format&fit=crop"
    },
    {
      name: "Uncle Waffles",
      genre: "Amapiano",
      location: "Swaziland",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
    },
    {
      name: "Major League DJz",
      genre: "Amapiano",
      location: "Johannesburg",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop"
    },
    {
      name: "Blxckie",
      genre: "Hip Hop",
      location: "Durban",
      image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1887&auto=format&fit=crop"
    },
    {
      name: "Musa Keys",
      genre: "Amapiano",
      location: "Polokwane",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Artist <span className="text-[#CCFF00]">Roster</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Representing the future of African music.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map((artist, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-white/10 overflow-hidden group relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-3xl font-black uppercase mb-1">{artist.name}</h3>
                <p className="text-[#CCFF00] font-mono text-sm uppercase tracking-wider mb-4">
                  {artist.genre} • {artist.location}
                </p>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <Button size="sm" className="bg-[#CCFF00] text-black hover:bg-white border-none w-full">
                    View Profile
                  </Button>
                  <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black w-full">
                    Book Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
