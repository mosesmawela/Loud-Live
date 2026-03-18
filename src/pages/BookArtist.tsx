import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AsyncButton } from "@/components/ui/async-button";
import { ArrowRight, Music, Upload, User, Play, CheckCircle, Disc, DollarSign, Radio, Calendar, MapPin, Users } from "lucide-react";
import { toast } from "sonner";

export default function BookArtist() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      toast.success("Booking request sent!", {
        description: "Our agent will get back to you within 24 hours."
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
      <div className="min-h-screen bg-black text-white font-sans flex items-center justify-center pt-20">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 max-w-md px-6"
        >
          <div className="w-20 h-20 bg-[#CCFF00] rounded-full flex items-center justify-center mx-auto text-black">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">Booking Request Sent</h2>
          <p className="text-zinc-400">
            Our booking agent has received your request. We will check availability and get back to you with a quote within 24 hours.
          </p>
          <Button className="bg-white text-black hover:bg-[#CCFF00] border-none w-full font-bold uppercase h-12">
            Return Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Book an <span className="text-[#CCFF00]">Artist</span>
          </h1>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Secure top-tier talent for your next event. Fill out the form below to get started.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-zinc-500">Select Artist</label>
              <select className="w-full h-10 bg-black border border-white/10 rounded-md px-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]">
                <option value="" disabled selected>Choose an artist...</option>
                <option>Kamo Mphela</option>
                <option>Deep London</option>
                <option>Uncle Waffles</option>
                <option>Major League DJz</option>
                <option>Blxckie</option>
                <option>Musa Keys</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Event Type</label>
                <select className="w-full h-10 bg-black border border-white/10 rounded-md px-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]">
                  <option>Club Night</option>
                  <option>Festival</option>
                  <option>Private Event</option>
                  <option>Corporate</option>
                  <option>Campus Event</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Date</label>
                <Input type="date" className="bg-black border-white/10 text-white" required />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Venue / Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <Input placeholder="City, Venue Name" className="pl-9 bg-black border-white/10" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Budget (ZAR)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <Input placeholder="Offer Amount" type="number" className="pl-9 bg-black border-white/10" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Expected Attendance</label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <Input placeholder="e.g. 500+" type="number" className="pl-9 bg-black border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Promoter Name</label>
                <Input placeholder="Your Name / Company" className="bg-black border-white/10" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-zinc-500">Email</label>
              <Input type="email" placeholder="promoter@email.com" className="bg-black border-white/10" required />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-zinc-500">Additional Notes</label>
              <Textarea placeholder="Specific requirements, set times, etc." className="bg-black border-white/10 min-h-[100px]" />
            </div>

            <div className="border-2 border-dashed border-zinc-800 rounded-lg p-6 text-center hover:border-[#CCFF00] transition-colors cursor-pointer bg-black/50">
              <Upload className="mx-auto h-6 w-6 text-zinc-500 mb-2" />
              <p className="text-xs text-zinc-400 font-bold uppercase">Upload Tech Rider / Contract (Optional)</p>
            </div>

            <AsyncButton 
              isLoading={loading} 
              type="submit"
              className="w-full bg-[#CCFF00] text-black hover:bg-white border-none font-bold uppercase h-12 text-lg"
            >
              Submit Offer
            </AsyncButton>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
