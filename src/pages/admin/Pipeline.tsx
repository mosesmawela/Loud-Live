import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RetroWindow } from "@/components/ui/retro-window";
import { Users, Music, Calendar, TrendingUp, DollarSign } from "lucide-react";

export default function AdminPipeline() {
  const [artists, setArtists] = useState<any[]>([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setArtists([
        { id: 1, name: "Neon Dreams", genre: "Synthwave", location: "Johannesburg", commercial_score: 8.5, stage: "New Submission" },
        { id: 2, name: "Echo Valley", genre: "Indie Rock", location: "Cape Town", commercial_score: 6.2, stage: "Under Review" },
        { id: 3, name: "Luna Flow", genre: "Hip Hop", location: "Durban", commercial_score: 9.1, stage: "Shortlisted" },
        { id: 4, name: "The Midnight", genre: "Electronic", location: "Pretoria", commercial_score: 4.5, stage: "Strategy Meeting" },
        { id: 5, name: "Solar Flare", genre: "Pop", location: "Johannesburg", commercial_score: 7.8, stage: "Offer Stage" },
        { id: 6, name: "Cosmic Wave", genre: "R&B", location: "Cape Town", commercial_score: 8.9, stage: "Signed" },
        { id: 7, name: "Urban Echo", genre: "Hip Hop", location: "Johannesburg", commercial_score: 7.2, stage: "New Submission" },
      ]);
    }, 1000);
  }, []);

  const stages = [
    "New Submission",
    "Under Review",
    "Shortlisted",
    "Strategy Meeting",
    "Offer Stage",
    "Signed"
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black uppercase tracking-tight mb-8">Artist Pipeline</h1>

      <div className="flex gap-4 overflow-x-auto pb-8">
        {stages.map((stage) => (
          <div key={stage} className="min-w-[300px] flex-1">
            <div className="bg-black text-white p-3 font-bold uppercase text-xs tracking-wider mb-4 border-b-4 border-[#CCFF00]">
              {stage}
            </div>
            <div className="space-y-4">
              {artists.filter((a: any) => a.stage === stage).map((artist: any) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
              {artists.filter((a: any) => a.stage === stage).length === 0 && (
                <div className="text-center py-8 text-zinc-400 text-xs font-mono border-2 border-dashed border-zinc-200">
                  No Artists
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArtistCard({ artist }: any) {
  return (
    <motion.div 
      layoutId={artist.id?.toString()}
      className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[4px_4px_0px_0px_#CCFF00] transition-all cursor-grab active:cursor-grabbing"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-sm">{artist.name}</h3>
        <span className="text-[10px] bg-zinc-100 px-2 py-1 rounded-full font-mono text-zinc-500">
          {artist.genre}
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
        <span className="truncate">{artist.location}</span>
      </div>
      
      <div className="border-t border-zinc-100 pt-2 flex justify-between items-center">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#CCFF00]"></div>
          <span className="text-[10px] font-bold">Score: {artist.commercial_score}/10</span>
        </div>
        <button className="text-[10px] uppercase font-bold hover:text-[#CCFF00] transition-colors">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
