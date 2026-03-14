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
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center border-2 border-accent">
          <Activity className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-2xl font-black uppercase text-foreground">Queue Empty</h3>
        <p className="text-muted-foreground font-mono">No new submissions to review.</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Refresh Data
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            Discovery Mode
          </h2>
          <p className="text-muted-foreground font-mono text-xs">AI-POWERED A&R SCANNING</p>
        </div>
        <div className="font-mono text-sm text-accent">
          {currentIndex + 1} / {discoveryQueue.length} QUEUED
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        {/* Left: Visualizer & Controls */}
        <div className="space-y-6">
          <div className="aspect-square bg-black border-2 border-border relative overflow-hidden group">
            {/* Audio Element */}
            {currentArtist.audioUrl && (
              <audio 
                ref={audioRef}
                src={currentArtist.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
              />
            )}

            {/* Mock Visualizer */}
            <div className="absolute inset-0 flex items-end justify-center gap-1 p-4 opacity-50">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 bg-accent"
                  animate={{ 
                    height: isPlaying ? [20, Math.random() * 100 + 20, 20] : 20 
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.5, 
                    delay: i * 0.05 
                  }}
                />
              ))}
            </div>
            
            {/* Artist Image Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-6xl font-black text-white/10 uppercase rotate-[-45deg]">
                {currentArtist.name}
              </h1>
            </div>

            {/* Play Button Overlay */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40"
            >
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-accent-foreground hover:scale-110 transition-transform">
                {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
              </div>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="h-2 bg-card border border-border overflow-hidden">
              <motion.div 
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
              <span>{audioRef.current ? formatTime(audioRef.current.duration) : "-:--"}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-14 border-border hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
              onClick={handleReject}
            >
              <ThumbsDown className="w-6 h-6" />
            </Button>
            <Button 
              variant="outline" 
              className="h-14 border-border hover:bg-card"
              onClick={handleNext}
            >
              <SkipForward className="w-6 h-6" />
            </Button>
            <Button 
              className="h-14 bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
              onClick={handleApprove}
            >
              <ThumbsUp className="w-6 h-6 mr-2" /> APPROVE
            </Button>
          </div>
        </div>

        {/* Right: Data & Metrics */}
        <div className="space-y-6 overflow-y-auto pr-2">
          <div>
            <h3 className="text-4xl font-black uppercase leading-none mb-2">{currentArtist.name}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-card border border-border text-xs font-bold uppercase">{currentArtist.genre}</span>
              <span className="px-2 py-1 bg-card border border-border text-xs font-bold uppercase">{currentArtist.city}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              "Emerging talent from {currentArtist.city} blending {currentArtist.genre} with unique local sounds. 
              Strong potential for viral growth on TikTok."
            </p>
          </div>

          {/* AI Metrics */}
          <div className="space-y-4 border-t-2 border-border pt-6">
            <h4 className="font-bold uppercase text-sm flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-accent" /> AI Analysis
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 border border-border">
                <div className="text-xs text-muted-foreground uppercase mb-1">Commercial Score</div>
                <div className="text-2xl font-black text-accent">{currentArtist.commercial_potential}/10</div>
              </div>
              <div className="bg-card p-4 border border-border">
                <div className="text-xs text-muted-foreground uppercase mb-1">Virality</div>
                <div className="text-2xl font-black text-green-500">High</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase">
                <span>Production Quality</span>
                <span className="text-accent">85%</span>
              </div>
              <div className="h-2 bg-card border border-border">
                <div className="h-full bg-accent w-[85%]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase">
                <span>Brand Readiness</span>
                <span className="text-accent">60%</span>
              </div>
              <div className="h-2 bg-card border border-border">
                <div className="h-full bg-accent w-[60%]" />
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="space-y-4 border-t-2 border-border pt-6">
            <h4 className="font-bold uppercase text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent" /> Digital Footprint
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 bg-card border border-border">
                <div className="text-xs text-muted-foreground uppercase">Insta</div>
                <div className="font-bold">12.5K</div>
              </div>
              <div className="text-center p-2 bg-card border border-border">
                <div className="text-xs text-muted-foreground uppercase">TikTok</div>
                <div className="font-bold">45K</div>
              </div>
              <div className="text-center p-2 bg-card border border-border">
                <div className="text-xs text-muted-foreground uppercase">Spotify</div>
                <div className="font-bold">2.1K</div>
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
