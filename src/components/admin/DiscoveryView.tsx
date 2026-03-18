import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Play, Pause, SkipForward, ThumbsUp, ThumbsDown, 
  Activity, BarChart3, Globe, Share2, Info
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Artist {
  id: number;
  name: string;
  type: string;
  city: string;
  genre: string;
  stage: string;
  commercial_potential: number;
  overall_fit: string;
  brand_snapshot: {
    lane: string;
    audience: string;
  };
  audioUrl?: string;
}

interface DiscoveryViewProps {
  artists: Artist[];
  onUpdateStage: (id: number, stage: string) => void;
}

export function DiscoveryView({ artists, onUpdateStage }: DiscoveryViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Filter for new submissions only
  const discoveryQueue = artists.filter(a => a.stage === "New Submission");
  const currentArtist = discoveryQueue[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentArtist]);

  useEffect(() => {
    // Reset state when artist changes
    setIsPlaying(false);
    setProgress(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  }, [currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % discoveryQueue.length);
  };

  const handleApprove = () => {
    if (currentArtist) {
      onUpdateStage(currentArtist.id, "Under Review");
      // Don't increment index, let the list re-render and the next item will naturally take its place
      // But we might need to handle empty list case if it was the last one
    }
  };

  const handleReject = () => {
    // In a real app, this might move to "Rejected" or "Archived"
    handleNext();
  };

  if (!currentArtist) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
          <Activity className="w-10 h-10 text-muted-foreground" />
        </div>
        <div>
          <h3 className="text-2xl font-medium tracking-tight text-foreground mb-2">Queue Empty</h3>
          <p className="text-muted-foreground">No new submissions to review.</p>
        </div>
        <Button variant="outline" onClick={() => window.location.reload()} className="rounded-full">
          Refresh Data
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-medium tracking-tight flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Discovery Mode
          </h2>
          <p className="text-muted-foreground text-sm mt-1">AI-Powered A&R Scanning</p>
        </div>
        <div className="text-sm font-medium text-muted-foreground bg-muted px-4 py-1.5 rounded-full">
          {currentIndex + 1} / {discoveryQueue.length} Queued
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 flex-1">
        {/* Left: Visualizer & Controls */}
        <div className="space-y-8 flex flex-col">
          <div className="aspect-square bg-card border border-border rounded-3xl relative overflow-hidden group shadow-sm flex-1">
            {/* Audio Element */}
            {currentArtist.audioUrl && (
              <audio 
                ref={audioRef}
                src={currentArtist.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
              />
            )}

            {/* Subtle Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-muted/20 to-transparent" />

            {/* Minimalist Visualizer */}
            <div className="absolute inset-0 flex items-center justify-center gap-1.5 p-8 opacity-40">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-foreground rounded-full"
                  animate={{ 
                    height: isPlaying ? [10, Math.random() * 80 + 20, 10] : 10 
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.8, 
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
            
            {/* Artist Image Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-5xl font-medium text-muted-foreground/20 tracking-tighter -rotate-12">
                {currentArtist.name}
              </h1>
            </div>

            {/* Play Button Overlay */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/20 backdrop-blur-sm"
            >
              <div className="w-20 h-20 bg-foreground rounded-full flex items-center justify-center text-background hover:scale-105 transition-transform shadow-xl">
                {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
              </div>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-foreground rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-medium text-muted-foreground">
              <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
              <span>{audioRef.current ? formatTime(audioRef.current.duration) : "-:--"}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-16 rounded-2xl border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-all"
              onClick={handleReject}
            >
              <ThumbsDown className="w-6 h-6" />
            </Button>
            <Button 
              variant="outline" 
              className="h-16 rounded-2xl border-border hover:bg-muted transition-all"
              onClick={handleNext}
            >
              <SkipForward className="w-6 h-6" />
            </Button>
            <Button 
              className="h-16 rounded-2xl bg-foreground text-background hover:bg-foreground/90 font-medium transition-all shadow-md"
              onClick={handleApprove}
            >
              <ThumbsUp className="w-6 h-6 mr-2" /> Approve
            </Button>
          </div>
        </div>

        {/* Right: Data & Metrics */}
        <div className="space-y-8 overflow-y-auto pr-4 pb-8">
          <div>
            <h3 className="text-4xl font-medium tracking-tight mb-4">{currentArtist.name}</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">{currentArtist.genre}</span>
              <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">{currentArtist.city}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              "Emerging talent from {currentArtist.city} blending {currentArtist.genre} with unique local sounds. 
              Strong potential for viral growth on TikTok."
            </p>
          </div>

          {/* AI Metrics */}
          <div className="space-y-6 border-t border-border pt-8">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-muted-foreground" /> AI Analysis
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-5 rounded-2xl border border-border">
                <div className="text-xs text-muted-foreground font-medium mb-2">Commercial Score</div>
                <div className="text-3xl font-medium text-foreground">{currentArtist.commercial_potential}<span className="text-lg text-muted-foreground">/10</span></div>
              </div>
              <div className="bg-card p-5 rounded-2xl border border-border">
                <div className="text-xs text-muted-foreground font-medium mb-2">Virality</div>
                <div className="text-3xl font-medium text-emerald-500">High</div>
              </div>
            </div>

            <div className="space-y-3 bg-card p-5 rounded-2xl border border-border">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-muted-foreground">Production Quality</span>
                <span className="text-foreground">85%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-foreground w-[85%] rounded-full" />
              </div>
            </div>

            <div className="space-y-3 bg-card p-5 rounded-2xl border border-border">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-muted-foreground">Brand Readiness</span>
                <span className="text-foreground">60%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-foreground w-[60%] rounded-full" />
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="space-y-6 border-t border-border pt-8">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" /> Digital Footprint
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-card rounded-2xl border border-border">
                <div className="text-xs text-muted-foreground font-medium mb-1">Insta</div>
                <div className="font-medium text-lg">12.5K</div>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl border border-border">
                <div className="text-xs text-muted-foreground font-medium mb-1">TikTok</div>
                <div className="font-medium text-lg">45K</div>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl border border-border">
                <div className="text-xs text-muted-foreground font-medium mb-1">Spotify</div>
                <div className="font-medium text-lg">2.1K</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (!seconds) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
