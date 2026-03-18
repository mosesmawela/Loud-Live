import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Music className="w-8 h-8" />,
      title: "Music Distribution",
      desc: "Global reach across Spotify, Apple Music, and 150+ digital stores. We handle metadata, ISRC codes, and royalty collection.",
      features: ["Unlimited Releases", "Daily Trends", "Split Pay", "YouTube Content ID"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Branding & Talent Management",
      desc: "Strategic career planning and brand development. We turn artists into businesses.",
      features: ["Brand Identity", "Career Roadmap", "Contract Negotiation", "Team Building"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Digital Promotions & PR",
      desc: "Campaign execution that cuts through the noise. Get featured on blogs, playlists, and social media.",
      features: ["Press Releases", "Blog Placements", "Social Media Ads", "Influencer Seeding"]
    },
    {
      icon: <Radio className="w-8 h-8" />,
      title: "Radio & TV Servicing",
      desc: "Direct plugging to national and community radio stations across South Africa and beyond.",
      features: ["Radio Airplay", "TV Interviews", "Music Video Submission", "Chart Tracking"]
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Content Production",
      desc: "High-quality visual content to support your music releases.",
      features: ["Music Videos", "Lyric Videos", "Social Content", "Photoshoots"]
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Tour Management",
      desc: "Logistics and booking for local and international tours.",
      features: ["Booking Agent", "Logistics", "Tech Riders", "Merchandise"]
    }
  ];

  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 text-foreground">
            Our <span className="text-muted-foreground">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions designed to accelerate your music career.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-3xl border border-border p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-foreground mb-8 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-medium mb-4 group-hover:text-secondary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed flex-1">{service.desc}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>

               <Link to="/contact">
                 <Button variant="outline" className="w-full rounded-full border-border hover:bg-muted transition-all">
                   Apply For This Service
                 </Button>
               </Link>
             </motion.div>
           ))}
         </div>
        </div>
        
        {/* Coming Soon Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 px-6"
        >
          <p className="text-muted-foreground text-sm">
            <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs">NEW</span> 
            Stay tuned for upcoming services including sync licensing, publishing administration, and more artist development tools.
          </p>
        </motion.div>
      </div>
    );
  }
