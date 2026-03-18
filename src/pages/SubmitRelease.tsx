import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AsyncButton } from "@/components/ui/async-button";
import { ArrowRight, Music, Upload, User, Play, CheckCircle, Disc, DollarSign, Radio } from "lucide-react";
import { toast } from "sonner";

export default function SubmitRelease() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [readinessScore, setReadinessScore] = useState(0);

  const [formData, setFormData] = useState({
    artistName: "",
    title: "",
    type: "Single",
    genre: "",
    date: "",
    distributor: "",
    isrc: "",
    lyrics: "",
    budget: "",
    targetMarket: "",
    needs: [] as string[]
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckbox = (service: string) => {
    if (formData.needs.includes(service)) {
      setFormData({ ...formData, needs: formData.needs.filter(s => s !== service) });
    } else {
      setFormData({ ...formData, needs: [...formData.needs, service] });
    }
  };

  const handleNext = () => {
    if (step === 1 && (!formData.artistName || !formData.title)) {
      toast.error("Please fill in required fields (Artist Name, Title)");
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock response
      const mockData = {
        readinessScore: 78
      };

      setReadinessScore(mockData.readinessScore);
      setSuccess(true);
      toast.success("Release submitted successfully!", {
        description: "Our team will review the assets shortly."
      });
    } catch (err) {
      console.error(err);
      toast.error("System error. Please try again.");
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
          <h2 className="text-3xl font-black uppercase tracking-tight">Release Submitted</h2>
          
          <div className="bg-black/50 p-4 border border-white/10 text-left space-y-2">
            <p className="text-xs font-bold uppercase text-zinc-500">Campaign Readiness</p>
            <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden border border-zinc-700">
              <div className="bg-[#CCFF00] h-full" style={{ width: `${readinessScore}%` }}></div>
            </div>
            <p className="text-right text-[#CCFF00] font-mono font-bold">{readinessScore}%</p>
          </div>

          <p className="text-zinc-400 text-sm">
            Your release has been queued in our Release Command Center. Our team will review the assets and campaign details shortly.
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
              Release <span className="text-[#CCFF00]">Submission</span>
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
                <Disc className="text-[#CCFF00]" /> Release Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Artist Name</label>
                  <Input name="artistName" value={formData.artistName} onChange={handleChange} placeholder="Primary Artist" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Release Title</label>
                  <Input name="title" value={formData.title} onChange={handleChange} placeholder="Single/EP Name" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Release Type</label>
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full h-10 bg-black border border-zinc-700 rounded-md px-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]">
                    <option>Single</option>
                    <option>EP</option>
                    <option>Album</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Genre</label>
                  <Input name="genre" value={formData.genre} onChange={handleChange} placeholder="Primary Genre" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Release Date</label>
                  <Input name="date" value={formData.date} onChange={handleChange} type="date" className="bg-black border-zinc-700 text-white focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Distributor</label>
                  <Input name="distributor" value={formData.distributor} onChange={handleChange} placeholder="e.g. DistroKid, TuneCore (Optional)" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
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
                <Upload className="text-[#CCFF00]" /> Assets Upload
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-zinc-800 rounded-lg p-8 text-center hover:border-[#CCFF00] transition-colors cursor-pointer bg-black/50 flex flex-col items-center justify-center h-40 group">
                  <Music className="h-8 w-8 text-zinc-500 mb-2 group-hover:text-[#CCFF00]" />
                  <p className="text-sm text-zinc-400 font-bold uppercase group-hover:text-white">Upload Master (WAV)</p>
                  <p className="text-xs text-zinc-600 mt-1">44.1kHz / 16-bit</p>
                </div>
                
                <div className="border-2 border-dashed border-zinc-800 rounded-lg p-8 text-center hover:border-[#CCFF00] transition-colors cursor-pointer bg-black/50 flex flex-col items-center justify-center h-40 group">
                  <div className="h-8 w-8 bg-zinc-800 mb-2 rounded group-hover:bg-[#CCFF00]" />
                  <p className="text-sm text-zinc-400 font-bold uppercase group-hover:text-white">Cover Art</p>
                  <p className="text-xs text-zinc-600 mt-1">3000x3000px JPG</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">ISRC Code (Optional)</label>
                  <Input name="isrc" value={formData.isrc} onChange={handleChange} placeholder="International Standard Recording Code" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Lyrics</label>
                  <Textarea name="lyrics" value={formData.lyrics} onChange={handleChange} placeholder="Paste lyrics here..." className="bg-black border-zinc-700 focus:border-[#CCFF00] min-h-[100px]" />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 border-white/20 text-white hover:bg-white/10">Back</Button>
                <Button onClick={handleNext} className="flex-[2] bg-white text-black hover:bg-[#CCFF00] border-2 border-transparent hover:border-black font-bold uppercase h-12 shadow-[4px_4px_0px_0px_black]">
                  Continue <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold uppercase flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Radio className="text-[#CCFF00]" /> Campaign Intent
              </h2>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Marketing Budget (ZAR)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                    <Input name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g. 5000" className="pl-9 bg-black border-zinc-700 focus:border-[#CCFF00]" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Target Market</label>
                  <Input name="targetMarket" value={formData.targetMarket} onChange={handleChange} placeholder="e.g. Gen Z, Club Scene, Radio" className="bg-black border-zinc-700 focus:border-[#CCFF00]" />
                </div>

                <div className="space-y-3 pt-4">
                  <label className="text-xs font-bold uppercase text-zinc-500 block mb-2">Required Services</label>
                  <div className="grid grid-cols-2 gap-3">
                    {["PR Campaign", "Radio Servicing", "Playlist Pitching", "Influencer Activation", "Music Video", "TikTok Challenge"].map((service) => (
                      <label key={service} className="flex items-center space-x-3 p-3 border border-white/10 rounded hover:bg-zinc-900 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={formData.needs.includes(service)}
                          onChange={() => handleCheckbox(service)}
                          className="form-checkbox h-4 w-4 text-[#CCFF00] rounded border-zinc-600 bg-black focus:ring-0 focus:ring-offset-0" 
                        />
                        <span className="text-sm text-zinc-300">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 border-white/20 text-white hover:bg-white/10">Back</Button>
                <AsyncButton 
                  isLoading={loading} 
                  onClick={handleSubmit} 
                  className="flex-[2] bg-[#CCFF00] text-black hover:bg-white border-2 border-black font-bold uppercase h-12 shadow-[4px_4px_0px_0px_white] hover:shadow-[4px_4px_0px_0px_black]"
                >
                  Submit Release
                </AsyncButton>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
