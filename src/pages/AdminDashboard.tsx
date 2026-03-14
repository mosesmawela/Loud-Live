import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, Users, Music, TrendingUp, 
  Search, Filter, MoreHorizontal, Play, Star,
  ArrowRight, CheckCircle, XCircle, Settings, LogOut, Bell, Plus, FileText, DollarSign, Sparkles, Activity
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { DiscoveryView } from "@/components/admin/DiscoveryView";
import { CampaignGenerator } from "@/components/admin/CampaignGenerator";
import { ArtistDetail } from "@/components/admin/ArtistDetail";
import { BookingAgentView } from "@/components/admin/BookingAgentView";
import { Artist } from "@/types";

const PIPELINE_STAGES = [
  "New Submission",
  "Under Review",
  "Shortlisted",
  "Strategy Meeting",
  "Offer Stage",
  "Signed"
];

export default function AdminDashboard() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"overview" | "pipeline" | "discovery" | "campaigns" | "booking">("overview");
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = () => {
    // Mock data for now since we don't have a real backend yet
    const mockArtists: Artist[] = [
      { 
        id: 1, 
        name: "Kamo Mphela", 
        type: "Vocalist", 
        city: "Soweto", 
        genre: "Amapiano", 
        stage: "New Submission", 
        developmentLevel: "Raw Talent",
        commercial_potential: 8.5, 
        overall_fit: "HIGH", 
        brand_snapshot: { lane: "Viral Dance", audience: "Gen Z" },
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Placeholder
      },
      { 
        id: 2, 
        name: "Deep London", 
        type: "Producer", 
        city: "East London", 
        genre: "Afro House", 
        stage: "New Submission", 
        developmentLevel: "Structured Brand",
        commercial_potential: 7.2, 
        overall_fit: "MEDIUM", 
        brand_snapshot: { lane: "Club", audience: "House Heads" },
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" // Placeholder
      },
      { id: 3, name: "Uncle Waffles", type: "DJ", city: "Swaziland", genre: "Amapiano", stage: "Under Review", developmentLevel: "Touring Asset", commercial_potential: 9.8, overall_fit: "HIGH", brand_snapshot: { lane: "Global Icon", audience: "Mass Market" } },
      { id: 4, name: "Major League DJz", type: "Duo", city: "JHB", genre: "Amapiano", stage: "Signed", developmentLevel: "Touring Asset", commercial_potential: 9.5, overall_fit: "HIGH", brand_snapshot: { lane: "Touring", audience: "Global" } },
      { id: 5, name: "Blxckie", type: "Rapper", city: "Durban", genre: "Hip Hop", stage: "Shortlisted", developmentLevel: "Commercial Rollout Ready", commercial_potential: 8.9, overall_fit: "HIGH", brand_snapshot: { lane: "Street", audience: "Youth" } },
    ];
    setArtists(mockArtists);
    setLoading(false);
  };

  const updateStage = async (id: number, newStage: string) => {
    // Optimistic update
    setArtists(prev => prev.map(a => a.id === id ? { ...a, stage: newStage } : a));
    
    // In a real app, we would call the API here
    // await fetch(`/api/artists/${id}/pipeline`, ...);
  };

  const stats = [
    { label: "Total Submissions", value: artists.length, change: "+12%", icon: Users },
    { label: "High Potential", value: artists.filter(a => a.overall_fit === 'HIGH').length, change: "+5%", icon: FileText, highlight: true },
    { label: "Signed Artists", value: artists.filter(a => a.stage === 'Signed').length, change: "0%", icon: TrendingUp },
    { label: "Avg. Commercial Score", value: (artists.reduce((acc, curr) => acc + (curr.commercial_potential || 0), 0) / (artists.length || 1)).toFixed(1), change: "+0.4", icon: DollarSign },
  ];

  const filteredArtists = filter === "All" 
    ? artists 
    : artists.filter(a => a.genre.includes(filter) || a.overall_fit === filter);

  if (selectedArtist) {
    return <ArtistDetail artist={selectedArtist} onBack={() => setSelectedArtist(null)} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex font-sans overflow-hidden relative transition-colors duration-300">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0 pointer-events-none opacity-20" />

      {/* Sidebar */}
      <div className="w-72 border-r-2 border-border p-6 flex flex-col hidden md:flex bg-card z-10">
        <div className="mb-12">
          <Link to="/" className="block group">
            <img 
              src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
              alt="LOUD LIVE" 
              className="h-12 w-auto group-hover:opacity-80 transition-opacity dark:invert transition-all duration-300"
            />
          </Link>
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-4">/// Internal OS v1.0</p>
        </div>

        <nav className="space-y-4 flex-1">
          <NavItem 
            icon={<LayoutDashboard />} 
            label="Overview" 
            active={view === "overview"} 
            onClick={() => setView("overview")}
          />
          <NavItem 
            icon={<Activity />} 
            label="Discovery Mode" 
            active={view === "discovery"} 
            onClick={() => setView("discovery")}
          />
          <NavItem 
            icon={<TrendingUp />} 
            label="Pipeline Board" 
            active={view === "pipeline"} 
            onClick={() => setView("pipeline")}
          />
          <NavItem 
            icon={<Sparkles />} 
            label="Campaign AI" 
            active={view === "campaigns"} 
            onClick={() => setView("campaigns")}
          />
          <NavItem 
            icon={<Users />} 
            label="AI Booking Agent" 
            active={view === "booking"} 
            onClick={() => setView("booking")}
          />
          <NavItem icon={<Users />} label="Artists Database" />
        </nav>

        <div className="mt-auto pt-6 border-t-2 border-border">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-accent border-2 border-foreground flex items-center justify-center text-accent-foreground font-bold">
              AD
            </div>
            <div>
              <p className="text-sm font-bold uppercase">Admin User</p>
              <p className="text-xs text-muted-foreground font-mono">HEAD OF A&R</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-12 border-b-2 border-border pb-6">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tight">
              {view === "overview" ? "Dashboard Overview" : 
               view === "discovery" ? "Discovery Mode" :
               view === "pipeline" ? "Artist Pipeline" :
               view === "booking" ? "Booking Agent" :
               "Campaign Generator"}
            </h2>
            <p className="text-muted-foreground font-mono text-sm mt-2">/// {
              view === "overview" ? "SYSTEM METRICS & ROSTER" : 
              view === "discovery" ? "AI-POWERED A&R SCANNING" :
              view === "pipeline" ? "WORKFLOW MANAGEMENT" :
              view === "booking" ? "AUTOMATED OUTREACH" :
              "STRATEGY ENGINE"
            }</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground hover:bg-card">
              <Search className="w-4 h-4 mr-2" /> SEARCH
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-transparent hover:text-accent border-2 border-transparent hover:border-accent font-bold shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:shadow-none">
              + NEW ENTRY
            </Button>
          </div>
        </div>

        {view === "overview" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className={`bg-card border-2 border-border p-6 shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all ${stat.highlight ? 'border-accent shadow-[4px_4px_0px_0px_var(--color-accent)]' : ''}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 border-2 ${stat.highlight ? 'bg-accent text-accent-foreground border-accent-foreground' : 'bg-background border-border text-muted-foreground'}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <span className={`text-xs font-mono font-bold ${stat.change.includes('+') ? 'text-green-500' : 'text-muted-foreground'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-3xl font-black mb-1">{stat.value}</div>
                  <div className="text-xs font-mono uppercase text-muted-foreground tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="flex gap-4 overflow-x-auto pb-4 border-b-2 border-border">
              {["All", "HIGH", "Amapiano", "Hip Hop", "Afro House"].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-6 py-3 text-sm font-bold transition-all whitespace-nowrap border-2 uppercase tracking-wider",
                    filter === f 
                      ? "bg-accent text-accent-foreground border-accent shadow-[4px_4px_0px_0px_var(--color-foreground)]" 
                      : "bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground"
                  )}
                >
                  {f === "HIGH" ? "🔥 HIGH POTENTIAL" : f}
                </button>
              ))}
            </div>

            {/* Artist Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                <p className="text-muted-foreground font-mono">LOADING DATA...</p>
              ) : filteredArtists.length === 0 ? (
                <p className="text-muted-foreground col-span-full text-center py-12 font-mono">NO RECORDS FOUND.</p>
              ) : (
                filteredArtists.map((artist) => (
                  <ArtistCard 
                    key={artist.id} 
                    artist={artist} 
                    onUpdateStage={updateStage} 
                    onClick={() => setSelectedArtist(artist)}
                  />
                ))
              )}
            </div>
          </motion.div>
        )}

        {view === "discovery" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            <DiscoveryView artists={artists} onUpdateStage={updateStage} />
          </motion.div>
        )}

        {view === "campaigns" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            <CampaignGenerator />
          </motion.div>
        )}

        {view === "booking" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            <BookingAgentView artists={artists} />
          </motion.div>
        )}

        {view === "pipeline" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="h-[calc(100vh-16rem)] overflow-x-auto pb-4"
          >
            <div className="flex gap-8 min-w-max h-full">
              {PIPELINE_STAGES.map((stage) => {
                const stageArtists = artists.filter(a => a.stage === stage);
                return (
                  <div key={stage} className="w-80 flex flex-col h-full border-2 border-border bg-card/50">
                    <div className="flex items-center justify-between p-4 border-b-2 border-border bg-background">
                      <h3 className="font-black text-sm uppercase tracking-wider text-foreground">{stage}</h3>
                      <span className="bg-accent text-accent-foreground text-xs font-bold px-2 py-1 border border-foreground">{stageArtists.length}</span>
                    </div>
                    <div className="p-4 flex-1 overflow-y-auto space-y-4">
                      {stageArtists.map(artist => (
                        <div 
                          key={artist.id} 
                          onClick={() => setSelectedArtist(artist)}
                          className="bg-card border-2 border-border p-4 shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:border-accent transition-colors group cursor-pointer"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-bold text-foreground uppercase">{artist.name}</h4>
                            {artist.overall_fit === 'HIGH' && <span className="text-[10px] bg-accent text-accent-foreground px-1 py-0.5 font-bold border border-foreground">🔥</span>}
                          </div>
                          <p className="text-xs text-muted-foreground mb-4 font-mono uppercase">{artist.genre}</p>
                          
                          <div className="flex justify-between items-center pt-3 border-t-2 border-border">
                            <div className="flex gap-2">
                               {/* Move Buttons */}
                               <button 
                                 onClick={() => {
                                   const currentIndex = PIPELINE_STAGES.indexOf(stage);
                                   if (currentIndex > 0) updateStage(artist.id, PIPELINE_STAGES[currentIndex - 1]);
                                 }}
                                 disabled={PIPELINE_STAGES.indexOf(stage) === 0}
                                 className="p-1 hover:bg-background border border-border disabled:opacity-30 text-foreground"
                               >
                                 <ArrowRight className="w-3 h-3 rotate-180" />
                               </button>
                               <button 
                                 onClick={() => {
                                   const currentIndex = PIPELINE_STAGES.indexOf(stage);
                                   if (currentIndex < PIPELINE_STAGES.length - 1) updateStage(artist.id, PIPELINE_STAGES[currentIndex + 1]);
                                 }}
                                 disabled={PIPELINE_STAGES.indexOf(stage) === PIPELINE_STAGES.length - 1}
                                 className="p-1 hover:bg-background border border-border disabled:opacity-30 text-foreground"
                               >
                                 <ArrowRight className="w-3 h-3" />
                               </button>
                            </div>
                            <span className="text-xs font-mono text-accent">
                              {artist.commercial_potential ? artist.commercial_potential.toFixed(1) : '-'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 w-full px-6 py-4 text-sm font-bold transition-all text-left uppercase tracking-wider border-l-4",
        active 
          ? "bg-accent/10 text-accent border-accent" 
          : "text-muted-foreground border-transparent hover:text-foreground hover:bg-card hover:border-border"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function ArtistCard({ artist, onUpdateStage, onClick }: { artist: Artist, onUpdateStage: (id: number, stage: string) => void | Promise<void>, onClick?: () => void }) {
  return (
    <div onClick={onClick} className="bg-card border-2 border-border hover:border-accent transition-all group cursor-pointer h-full flex flex-col shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:shadow-[4px_4px_0px_0px_var(--color-accent)] hover:-translate-y-1">
      <div className="h-32 bg-background relative border-b-2 border-border p-6 flex flex-col justify-end">
        <div className="absolute top-0 right-0 p-2">
           <span className={cn(
             "px-2 py-1 text-xs font-bold uppercase border-2",
             artist.overall_fit === 'HIGH' ? "bg-accent text-accent-foreground border-accent-foreground" : "bg-card text-muted-foreground border-border"
           )}>
             {artist.overall_fit} FIT
           </span>
        </div>
        <h3 className="text-2xl font-black text-foreground uppercase leading-none mb-1">{artist.name}</h3>
        <p className="text-muted-foreground text-xs font-mono uppercase">{artist.city} // {artist.type}</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 flex flex-col">
        <div className="flex justify-between items-center text-sm border-b-2 border-border pb-4">
          <span className="text-muted-foreground font-bold uppercase text-xs">Commercial Score</span>
          <div className="flex items-center gap-2 text-foreground font-black text-xl">
            <Star className="w-4 h-4 text-accent fill-current" />
            {artist.commercial_potential || "-"}
          </div>
        </div>
        
        <div className="space-y-3 flex-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">AI Brand Snapshot</p>
          <div className="flex flex-wrap gap-2">
            {artist.brand_snapshot?.lane && (
              <span className="bg-background text-foreground px-3 py-1 text-xs border border-border font-mono uppercase">
                {artist.brand_snapshot.lane}
              </span>
            )}
            {artist.brand_snapshot?.audience && (
              <span className="bg-background text-foreground px-3 py-1 text-xs border border-border font-mono uppercase">
                {artist.brand_snapshot.audience}
              </span>
            )}
          </div>
        </div>

        <div className="pt-4 border-t-2 border-border flex justify-between items-center mt-auto">
          <span className="text-xs text-muted-foreground font-mono uppercase">Stage: <span className="text-accent">{artist.stage}</span></span>
          
          {/* Simple Stage Mover for Card View */}
          <div className="flex gap-1">
             {artist.stage !== "Signed" && (
               <Button 
                 size="sm" 
                 variant="ghost" 
                 className="h-8 px-3 text-xs hover:bg-accent hover:text-accent-foreground border-2 border-border uppercase font-bold"
                 onClick={(e) => {
                   e.stopPropagation();
                   const currentIndex = PIPELINE_STAGES.indexOf(artist.stage);
                   if (currentIndex < PIPELINE_STAGES.length - 1) {
                     onUpdateStage(artist.id, PIPELINE_STAGES[currentIndex + 1]);
                   }
                 }}
               >
                 Advance
               </Button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
