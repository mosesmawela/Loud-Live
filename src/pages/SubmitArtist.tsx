import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AsyncButton } from "@/components/ui/async-button";
import { ArrowRight, Music, Upload, User, Play, CheckCircle, TrendingUp } from "lucide-react";
import { toast } from "sonner";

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
    if (step === 1 && (!formData.name || !formData.email)) {
      toast.error("Please fill in required fields (Name, Email)");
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
        aiScore: 8.5,
        brandSummary: "Strong potential in the specified genre. High engagement metrics suggested by current trajectory. Recommended for A&R review."
      };

      setAiFeedback({ score: mockData.aiScore, summary: mockData.brandSummary });
      setSuccess(true);
      toast.success("Submission successful!", {
        description: "Your profile is now under review."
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
      <div className="min-h-screen bg-transparent text-foreground font-sans flex items-center justify-center pt-20">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-8 max-w-md px-6 bg-card p-10 rounded-3xl border border-border shadow-xl"
        >
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto text-foreground">
            <CheckCircle size={48} className="text-accent" />
          </div>
          <h2 className="text-3xl font-medium tracking-tight">Submission Received</h2>
          
          <div className="bg-background p-6 rounded-2xl border border-border text-left space-y-4">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">AI Analysis Result</p>
            <div className="flex justify-between items-center">
              <span className="font-mono text-sm">Commercial Score</span>
              <span className="text-accent font-medium text-lg">{aiFeedback?.score}/10</span>
            </div>
            <p className="text-sm text-muted-foreground italic leading-relaxed">"{aiFeedback?.summary}"</p>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed">
            Your profile is now under review by our A&R team. You will receive a status update via email within 7-14 days.
          </p>
          <Button onClick={() => window.location.href = '/'} className="w-full rounded-full h-14 text-lg bg-foreground text-background hover:bg-foreground/90 transition-all">
            Return Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight">
              Artist <span className="text-muted-foreground">Submission</span>
            </h1>
            <span className="text-muted-foreground font-mono text-sm bg-muted px-3 py-1 rounded-full">STEP {step}/3</span>
          </div>
          <div className="h-1.5 bg-muted w-full rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-foreground rounded-full" 
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-sm"
        >
          {step === 1 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-medium flex items-center gap-3 border-b border-border pb-4">
                <User className="text-muted-foreground" size={24} /> Identity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Artist Name</label>
                  <Input name="name" value={formData.name} onChange={handleChange} placeholder="Stage Name" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Real Name</label>
                  <Input name="realName" value={formData.realName} onChange={handleChange} placeholder="Legal Name" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <Input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="contact@artist.com" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <Input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+27..." className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Location</label>
                  <Input name="location" value={formData.location} onChange={handleChange} placeholder="City, Country" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Genre</label>
                  <Input name="genre" value={formData.genre} onChange={handleChange} placeholder="Primary Genre" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
              </div>
              <Button onClick={handleNext} className="w-full rounded-full h-14 text-lg bg-foreground text-background hover:bg-foreground/90 transition-all mt-8">
                Continue <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-medium flex items-center gap-3 border-b border-border pb-4">
                <Music className="text-muted-foreground" size={24} /> Music & Content
              </h2>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Spotify Link</label>
                  <Input name="spotify" value={formData.spotify} onChange={handleChange} placeholder="https://open.spotify.com/artist/..." className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">SoundCloud Link</label>
                  <Input name="soundcloud" value={formData.soundcloud} onChange={handleChange} placeholder="https://soundcloud.com/..." className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Instagram Handle</label>
                  <Input name="instagram" value={formData.instagram} onChange={handleChange} placeholder="@username" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                
                <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center hover:border-accent hover:bg-accent/5 transition-all cursor-pointer group">
                  <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-4 group-hover:text-accent transition-colors" />
                  <p className="text-sm font-medium text-foreground">Upload Best Demo (MP3)</p>
                  <p className="text-xs text-muted-foreground mt-2">Max 10MB</p>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-full h-14 border-border hover:bg-muted">Back</Button>
                <Button onClick={handleNext} className="flex-[2] rounded-full h-14 bg-foreground text-background hover:bg-foreground/90 transition-all">
                  Analyze & Continue <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-medium flex items-center gap-3 border-b border-border pb-4">
                <TrendingUp className="text-muted-foreground" size={24} /> Career Info
              </h2>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Biggest Show to Date</label>
                  <Input name="biggestShow" value={formData.biggestShow} onChange={handleChange} placeholder="Venue / Event Name" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Average Crowd Size</label>
                  <Input name="crowdSize" value={formData.crowdSize} onChange={handleChange} placeholder="e.g. 500 - 1000" className="bg-background border-border focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Career Goals</label>
                  <Textarea name="goals" value={formData.goals} onChange={handleChange} placeholder="What do you want to achieve in the next 12 months?" className="bg-background border-border focus:border-accent rounded-xl min-h-[120px] resize-none" />
                </div>
              </div>
              
              <div className="bg-muted/50 border border-border p-6 rounded-2xl mt-8">
                <p className="text-foreground text-sm font-medium flex items-center gap-2 mb-2">
                  <Play className="w-4 h-4 text-accent" /> AI Analysis Ready
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our system has analyzed your links and generated a preliminary brand score.
                </p>
              </div>

              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-full h-14 border-border hover:bg-muted">Back</Button>
                <AsyncButton 
                  isLoading={loading} 
                  onClick={handleSubmit} 
                  className="flex-[2] rounded-full h-14 bg-accent text-accent-foreground hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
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
