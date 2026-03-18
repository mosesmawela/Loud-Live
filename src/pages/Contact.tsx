import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar, Phone, Mail, Instagram, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    toast.success("Message sent successfully!", {
      description: "We'll get back to you as soon as possible.",
    });
    
    // Reset form
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 text-foreground">
            Get in <span className="text-muted-foreground">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to take your career to the next level?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-medium tracking-tight mb-6">Contact Info</h3>
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img 
                  src="https://ik.imagekit.io/mosesmawela/Loud%20Live/Manasseh%20Siy%C3%A9%20Kunda" 
                  alt="Manasseh Siyé Kunda - CEO" 
                  className="w-32 h-32 object-cover rounded-2xl shadow-md border border-border"
                />
                <div className="space-y-4">
                  <p className="text-muted-foreground flex items-center gap-4">
                    <span className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground"><Users size={18} /></span>
                    Manasseh Siyé Kunda (CEO)
                  </p>
                  <p className="text-muted-foreground flex items-center gap-4">
                    <span className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground"><Phone size={18} /></span>
                    +2781 596 3781
                  </p>
                  <p className="text-muted-foreground flex items-center gap-4">
                    <span className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground"><Mail size={18} /></span>
                    manassehkunda@gmail.com
                  </p>
                  <p className="text-muted-foreground flex items-center gap-4">
                    <span className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground"><Instagram size={18} /></span>
                    @loudlivegram
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-medium tracking-tight mb-6">Location</h3>
              <p className="text-muted-foreground flex items-center gap-4">
                  <span className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground"><MapPin size={18} /></span>
                South Africa
              </p>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-medium tracking-tight mb-6">Company Details</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Registered Company Name: Loud Live Ent.</p>
                <p>Directors: Manasseh Siyé Kunda</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-sm"
          >
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <Input required placeholder="Your Name" className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl h-12" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <Input required placeholder="your@email.com" type="email" className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl h-12" />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">Subject</label>
                <Input required placeholder="What's this about?" className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl h-12" />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">Message</label>
                <Textarea required placeholder="Tell us more..." className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl min-h-[150px] resize-none" />
              </div>

              <Button disabled={isSubmitting} type="submit" className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full h-14 text-lg transition-all">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
