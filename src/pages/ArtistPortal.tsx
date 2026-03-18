import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, Upload, Music, Mic2, Globe, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function ArtistPortal() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    identity: {
      name: "",
      type: "Artist",
      city: "",
      genre: "",
      instagram: "",
      tiktok: "",
      spotify: "",
      email: "",
      phone: ""
    },
    music: {
      links: [""],
      releaseDate: "",
      label: "",
      projectName: "",
      upc: "",
      productType: "Single",
      finalMasterLink: "",
      artworkLink: "",
      mixingEngineer: "",
      masteringEngineer: "",
      producers: "",
      writers: "",
      publishingSplits: "",
      explicit: false
    },
    brand: {
      soundWords: "",
      imageWords: "",
      dreamFestival: "",
      dreamBrand: "",
      biggestPerformance: "",
      audienceSize: ""
    },
    campaign: {
      marketingBudget: "",
      hasMusicVideo: false,
      prBudget: "",
      influencerStrategy: "",
      tourAvailability: ""
    }
  });

  const updateField = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockData = {
        feedback: "Profile analyzed. Strong potential identified in your genre. Our A&R team will review your submission and contact you if there's a fit."
      };
      
      setResult(mockData);
      setStep(5); // Success step
      toast.success("Submission successful!");
    } catch (err) {
      console.error(err);
      toast.error("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 font-sans relative overflow-hidden transition-colors duration-300">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0 pointer-events-none opacity-20" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-end mb-12 border-b-2 border-border pb-6">
          <div>
            <Link to="/" className="block mb-2">
              <img 
                src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
                alt="LOUD LIVE" 
                className="h-16 w-auto dark:invert transition-all duration-300"
              />
            </Link>
            <div className="text-xs font-mono text-accent uppercase tracking-widest">
              Submission Terminal
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-black text-foreground leading-none">
              {step < 5 ? `0${step}` : '05'}
            </div>
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              Step / 04
            </div>
          </div>
        </div>

        {/* Form Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-card border-2 border-border p-8 shadow-[8px_8px_0px_0px_var(--color-foreground)]"
        >
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-black uppercase mb-2">Identify Yourself</h2>
                <p className="text-muted-foreground font-mono text-sm uppercase tracking-wider">/// Subject Data Entry</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Artist Name</label>
                  <Input 
                    placeholder="ENTER NAME" 
                    value={formData.identity.name}
                    onChange={e => updateField('identity', 'name', e.target.value)}
                    className="h-14 text-lg uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Role</label>
                  <select 
                    className="flex h-14 w-full border-2 border-border bg-background px-3 py-2 text-lg text-foreground focus:outline-none focus:border-accent font-mono uppercase transition-colors"
                    value={formData.identity.type}
                    onChange={e => updateField('identity', 'type', e.target.value)}
                  >
                    <option>Artist</option>
                    <option>DJ</option>
                    <option>Producer</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">City / Province</label>
                  <Input 
                    placeholder="LOCATION" 
                    value={formData.identity.city}
                    onChange={e => updateField('identity', 'city', e.target.value)}
                    className="h-14 text-lg uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Genre</label>
                  <Input 
                    placeholder="PRIMARY GENRE" 
                    value={formData.identity.genre}
                    onChange={e => updateField('identity', 'genre', e.target.value)}
                    className="h-14 text-lg uppercase"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8 border-t-2 border-border">
                <h3 className="text-lg font-black uppercase">Digital Footprint</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input 
                    placeholder="INSTAGRAM" 
                    value={formData.identity.instagram}
                    onChange={e => updateField('identity', 'instagram', e.target.value)}
                  />
                  <Input 
                    placeholder="TIKTOK" 
                    value={formData.identity.tiktok}
                    onChange={e => updateField('identity', 'tiktok', e.target.value)}
                  />
                  <Input 
                    placeholder="SPOTIFY URL" 
                    value={formData.identity.spotify}
                    onChange={e => updateField('identity', 'spotify', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8 border-t-2 border-border">
                <h3 className="text-lg font-black uppercase">Contact Protocol</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input 
                    placeholder="EMAIL ADDRESS" 
                    type="email"
                    value={formData.identity.email}
                    onChange={e => updateField('identity', 'email', e.target.value)}
                  />
                  <Input 
                    placeholder="PHONE NUMBER" 
                    value={formData.identity.phone}
                    onChange={e => updateField('identity', 'phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-8">
                <Button onClick={nextStep} className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-transparent hover:text-accent border-2 border-transparent hover:border-accent">
                  Initialize Step 02 <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-black uppercase mb-2">The Music</h2>
                <p className="text-muted-foreground font-mono text-sm uppercase tracking-wider">/// Upload Assets</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Project Name</label>
                  <Input 
                    placeholder="TITLE"
                    value={formData.music.projectName}
                    onChange={e => updateField('music', 'projectName', e.target.value)}
                    className="h-14"
                  />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase text-accent tracking-wider">UPC #</label>
                   <Input 
                    placeholder="OPTIONAL"
                    value={formData.music.upc}
                    onChange={e => updateField('music', 'upc', e.target.value)}
                    className="h-14"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <label className="text-xs font-bold uppercase text-accent tracking-wider">Track Links</label>
                <Input 
                  placeholder="SOUNDCLOUD / YOUTUBE / DRIVE" 
                  value={formData.music.links[0]}
                  onChange={e => {
                    const newLinks = [...formData.music.links];
                    newLinks[0] = e.target.value;
                    updateField('music', 'links', newLinks);
                  }}
                  className="h-14 text-lg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Release Date</label>
                  <Input 
                    type="date"
                    value={formData.music.releaseDate}
                    onChange={e => updateField('music', 'releaseDate', e.target.value)}
                    className="h-14 text-foreground uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Format</label>
                  <select 
                    className="flex h-14 w-full border-2 border-border bg-background px-3 py-2 text-lg text-foreground focus:outline-none focus:border-accent font-mono uppercase transition-colors"
                    value={formData.music.productType}
                    onChange={e => updateField('music', 'productType', e.target.value)}
                  >
                    <option>Single</option>
                    <option>EP</option>
                    <option>Album</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                 <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Final Master (WAV)</label>
                  <Input 
                    placeholder="DRIVE LINK"
                    value={formData.music.finalMasterLink}
                    onChange={e => updateField('music', 'finalMasterLink', e.target.value)}
                    className="h-14"
                  />
                </div>
                 <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">Artwork (3000px)</label>
                  <Input 
                    placeholder="DRIVE LINK"
                    value={formData.music.artworkLink}
                    onChange={e => updateField('music', 'artworkLink', e.target.value)}
                    className="h-14"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8 border-t-2 border-border">
                <h3 className="text-lg font-black uppercase">Credits & Metadata</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <Input 
                    placeholder="MIXING ENGINEER"
                    value={formData.music.mixingEngineer}
                    onChange={e => updateField('music', 'mixingEngineer', e.target.value)}
                  />
                   <Input 
                    placeholder="MASTERING ENGINEER"
                    value={formData.music.masteringEngineer}
                    onChange={e => updateField('music', 'masteringEngineer', e.target.value)}
                  />
                   <Input 
                    placeholder="PRODUCER(S)"
                    value={formData.music.producers}
                    onChange={e => updateField('music', 'producers', e.target.value)}
                  />
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <Input 
                    placeholder="WRITERS (LEGAL NAMES)"
                    value={formData.music.writers}
                    onChange={e => updateField('music', 'writers', e.target.value)}
                  />
                   <Input 
                    placeholder="PUBLISHING SPLITS"
                    value={formData.music.publishingSplits}
                    onChange={e => updateField('music', 'publishingSplits', e.target.value)}
                  />
                </div>
                 <div className="space-y-2">
                  <label className="flex items-center space-x-3 p-4 border-2 border-border bg-card cursor-pointer hover:bg-background transition">
                    <input 
                      type="checkbox" 
                      checked={formData.music.explicit}
                      onChange={e => updateField('music', 'explicit', e.target.checked)}
                      className="w-5 h-5 accent-accent"
                    />
                    <span className="text-foreground font-bold uppercase">Explicit Content</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-between pt-8">
                <Button onClick={prevStep} variant="outline" className="border-border text-foreground hover:bg-background">Back</Button>
                <Button onClick={nextStep} className="bg-accent text-accent-foreground hover:bg-transparent hover:text-accent border-2 border-transparent hover:border-accent">
                  Initialize Step 03 <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-black uppercase mb-2">Brand Profile</h2>
                <p className="text-muted-foreground font-mono text-sm uppercase tracking-wider">/// Vision & Aesthetics</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">3 Words: Your Sound</label>
                  <Input 
                    placeholder="E.G. DARK, ENERGETIC, SOULFUL"
                    value={formData.brand.soundWords}
                    onChange={e => updateField('brand', 'soundWords', e.target.value)}
                    className="h-14 uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-accent tracking-wider">3 Words: Your Image</label>
                  <Input 
                    placeholder="E.G. STREET, HIGH-FASHION, MINIMAL"
                    value={formData.brand.imageWords}
                    onChange={e => updateField('brand', 'imageWords', e.target.value)}
                    className="h-14 uppercase"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <Input 
                  placeholder="DREAM FESTIVAL TO PLAY?"
                  value={formData.brand.dreamFestival}
                  onChange={e => updateField('brand', 'dreamFestival', e.target.value)}
                  className="h-14 uppercase"
                />
                <Input 
                  placeholder="DREAM BRAND PARTNERSHIP?"
                  value={formData.brand.dreamBrand}
                  onChange={e => updateField('brand', 'dreamBrand', e.target.value)}
                  className="h-14 uppercase"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                 <Input 
                  placeholder="BIGGEST PERFORMANCE SO FAR?"
                  value={formData.brand.biggestPerformance}
                  onChange={e => updateField('brand', 'biggestPerformance', e.target.value)}
                  className="h-14 uppercase"
                />
                 <Input 
                  placeholder="AVG. AUDIENCE SIZE"
                  value={formData.brand.audienceSize}
                  onChange={e => updateField('brand', 'audienceSize', e.target.value)}
                  className="h-14 uppercase"
                />
              </div>

              <div className="flex justify-between pt-8">
                <Button onClick={prevStep} variant="outline" className="border-border text-foreground hover:bg-background">Back</Button>
                <Button onClick={nextStep} className="bg-accent text-accent-foreground hover:bg-transparent hover:text-accent border-2 border-transparent hover:border-accent">
                  Initialize Step 04 <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-black uppercase mb-2">Campaign Readiness</h2>
                <p className="text-muted-foreground font-mono text-sm uppercase tracking-wider">/// Go-To-Market Strategy</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input 
                  placeholder="MARKETING BUDGET (R)"
                  value={formData.campaign.marketingBudget}
                  onChange={e => updateField('campaign', 'marketingBudget', e.target.value)}
                  className="h-14 uppercase"
                />
                <Input 
                  placeholder="PR BUDGET (R)"
                  value={formData.campaign.prBudget}
                  onChange={e => updateField('campaign', 'prBudget', e.target.value)}
                  className="h-14 uppercase"
                />
              </div>

              <div className="space-y-4 pt-4">
                <label className="flex items-center space-x-3 p-4 border-2 border-border bg-card cursor-pointer hover:bg-background transition">
                  <input 
                    type="checkbox" 
                    checked={formData.campaign.hasMusicVideo}
                    onChange={e => updateField('campaign', 'hasMusicVideo', e.target.checked)}
                    className="w-5 h-5 accent-accent"
                  />
                  <span className="text-lg font-bold uppercase">Music Video Ready?</span>
                </label>
              </div>

              <div className="space-y-4 pt-4">
                <Input 
                  placeholder="INFLUENCER STRATEGY (BRIEFLY)"
                  value={formData.campaign.influencerStrategy}
                  onChange={e => updateField('campaign', 'influencerStrategy', e.target.value)}
                  className="h-14 uppercase"
                />
                 <Input 
                  placeholder="TOUR AVAILABILITY (DATES)"
                  value={formData.campaign.tourAvailability}
                  onChange={e => updateField('campaign', 'tourAvailability', e.target.value)}
                  className="h-14 uppercase"
                />
              </div>

              <div className="flex justify-between pt-8">
                <Button onClick={prevStep} variant="outline" className="border-border text-foreground hover:bg-background">Back</Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={loading}
                  className="w-48 bg-accent text-accent-foreground hover:bg-transparent hover:text-accent border-2 border-transparent hover:border-accent"
                >
                  {loading ? "PROCESSING..." : "SUBMIT PROFILE"}
                </Button>
              </div>
            </div>
          )}

          {step === 5 && result && (
            <div className="text-center py-12">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center justify-center w-24 h-24 border-2 border-accent bg-accent/10 text-accent mb-8 shadow-[4px_4px_0px_0px_var(--color-accent)]"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>
              
              <h2 className="text-5xl font-black tracking-tighter mb-6 uppercase">DATA RECEIVED</h2>
              <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-12 font-mono">
                Your profile has been logged in the Loud Live OS.
              </p>

              <Card className="max-w-2xl mx-auto text-left bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-accent">AI Initial Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-relaxed text-foreground font-mono">
                    {result.feedback}
                  </p>
                </CardContent>
              </Card>

              <div className="mt-12">
                <Link to="/">
                  <Button variant="outline" className="border-border text-foreground hover:bg-background">Return to Base</Button>
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
