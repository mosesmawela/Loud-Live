import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AsyncButton } from "@/components/ui/async-button";
import { ArrowRight, Music, Upload, User, Play, CheckCircle, TrendingUp } from "lucide-react";

export default function SubmitArtist() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    realName: "",
    email: "",
    phone: "",
    location: "",
    genre: "",
    spotify: "",
    soundcloud: "",
    instagram: "",
    demoUrl: "", // In a real app, this would be the result of a file upload
    biggestShow: "",
    crowdSize: "",
    goals: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    // Basic validation could go here
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      const payload = {
        name: formData.name,
        realName: formData.realName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        genre: formData.genre,
        links: {
          spotify: formData.spotify,
          soundcloud: formData.soundcloud,
          instagram: formData.instagram
        },
        demoUrl: "https://example.com/demo.mp3", // Mock for now
        goals: `${formData.goals} (Biggest Show: ${formData.biggestShow}, Crowd: ${formData.crowdSize})`
      };

      const res = await fetch("/api/submissions/artist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        setAiFeedback({ score: data.aiScore, summary: data.brandSummary });
        setSuccess(true);
      } else {
        alert("Submission failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("System error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-black text-white font-sans flex items-center justify-center pt-20 retro-grid">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 max-w-md px-6 bg-zinc-900/90 p-8 border-2 border-[#CCFF00] shadow-[8px_8px_0px_0px_white]"
        >
          <div className="w-20 h-20 bg-[#CCFF00] rounded-full flex items-center justify-center mx-auto text-black border-2 border-black">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">Submission Received</h2>
          
          <div className="bg-black/50 p-4 border border-white/10 text-left space-y-2">
            <p className="text-xs font-bold uppercase text-zinc-500">AI Analysis Result</p>
            <div className="flex justify-between items-center">
              <span className="font-mono text-sm">Commercial Score</span>
              <span className="text-[#CCFF00] font-bold">{aiFeedback?.score}/10</span>
            </div>
            <p className="text-xs text-zinc-400 italic">"{aiFeedback?.summary}"</p>
          </div>

          <p className="text-zinc-400 text-sm">
            Your profile is now under review by our A&R team. You will receive a status update via email within 7-14 days.
          </p>
          <Button onClick={() => window.location.href = '/'} className="bg-white text-black hover:bg-[#CCFF00] border-2 border-black w-full font-bold uppercase h-12 shadow-[4px_4px_0px_0px_black]">
            Return Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20 retro-grid">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              Artist <span className="text-[#CCFF00]">Submission</span>
            </h1>
            <span className="text-zinc-500 font-mono">STEP {step}/3</span>
          </div>
          <div className="h-2 bg-zinc-900 w-full border border-zinc-800 overflow-hidden">
            <motion.div 
              className="h-full bg-[#CCFF00]" 
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-zinc-900/80 backdrop-blur-md border-2 border-white/20 p-8 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]"
        >
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold uppercase flex items-center gap-2 border-b border-zinc-800 pb-2">
                <User className="text-[#CCFF00]" /> Identity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Artist Name</label>
                  <Input name="name" value={formData.name} onChange={handleChange} placeholder="Stage Name" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Real Name</label>
                  <Input name="realName" value={formData.realName} onChange={handleChange} placeholder="Legal Name" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Email</label>
                  <Input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="contact@artist.com" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Phone</label>
                  <Input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+27..." className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Location</label>
                  <Input name="location" value={formData.location} onChange={handleChange} placeholder="City, Country" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Genre</label>
                  <Input name="genre" value={formData.genre} onChange={handleChange} placeholder="Primary Genre" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
              </div>
              <Button onClick={handleNext} className="w-full bg-white text-black hover:bg-[#CCFF00] border-2 border-transparent hover:border-black font-bold uppercase h-12 mt-6 shadow-[4px_4px_0px_0px_black]">
                Continue <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold uppercase flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Music className="text-[#CCFF00]" /> Music & Content
              </h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Spotify Link</label>
                  <Input name="spotify" value={formData.spotify} onChange={handleChange} placeholder="https://open.spotify.com/artist/..." className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">SoundCloud Link</label>
                  <Input name="soundcloud" value={formData.soundcloud} onChange={handleChange} placeholder="https://soundcloud.com/..." className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Instagram Handle</label>
                  <Input name="instagram" value={formData.instagram} onChange={handleChange} placeholder="@username" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                
                <div className="border-2 border-dashed border-zinc-800 rounded-lg p-8 text-center hover:border-[#CCFF00] transition-colors cursor-pointer bg-black/50 group">
                  <Upload className="mx-auto h-8 w-8 text-zinc-500 mb-2 group-hover:text-[#CCFF00]" />
                  <p className="text-sm text-zinc-400 font-bold uppercase group-hover:text-white">Upload Best Demo (MP3)</p>
                  <p className="text-xs text-zinc-600 mt-1">Max 10MB</p>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 border-white/20 text-white hover:bg-white/10">Back</Button>
                <Button onClick={handleNext} className="flex-[2] bg-white text-black hover:bg-[#CCFF00] border-2 border-transparent hover:border-black font-bold uppercase h-12 shadow-[4px_4px_0px_0px_black]">
                  Analyze & Continue <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold uppercase flex items-center gap-2 border-b border-zinc-800 pb-2">
                <TrendingUp className="text-[#CCFF00]" /> Career Info
              </h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Biggest Show to Date</label>
                  <Input name="biggestShow" value={formData.biggestShow} onChange={handleChange} placeholder="Venue / Event Name" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Average Crowd Size</label>
                  <Input name="crowdSize" value={formData.crowdSize} onChange={handleChange} placeholder="e.g. 500 - 1000" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Career Goals</label>
                  <Textarea name="goals" value={formData.goals} onChange={handleChange} placeholder="What do you want to achieve in the next 12 months?" className="bg-black border-zinc-700 focus:border-[#CCFF00] min-h-[100px]" />
                </div>
              </div>
              
              <div className="bg-[#CCFF00]/10 border border-[#CCFF00]/20 p-4 rounded mt-6">
                <p className="text-[#CCFF00] text-sm font-mono uppercase flex items-center gap-2">
                  <Play className="w-4 h-4" /> AI Analysis Ready
                </p>
                <p className="text-zinc-400 text-xs mt-1">
                  Our system has analyzed your links and generated a preliminary brand score.
                </p>
              </div>

              <div className="flex gap-4 mt-6">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 border-white/20 text-white hover:bg-white/10">Back</Button>
                <AsyncButton 
                  isLoading={loading} 
                  onClick={handleSubmit} 
                  className="flex-[2] bg-[#CCFF00] text-black hover:bg-white border-2 border-black font-bold uppercase h-12 shadow-[4px_4px_0px_0px_white] hover:shadow-[4px_4px_0px_0px_black]"
                >
                  Submit Profile
                </AsyncButton>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
