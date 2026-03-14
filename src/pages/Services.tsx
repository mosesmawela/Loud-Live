import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Mic, Radio, Video, Calendar } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Music className="w-12 h-12" />,
      title: "Music Distribution",
      desc: "Global reach across Spotify, Apple Music, and 150+ digital stores. We handle metadata, ISRC codes, and royalty collection.",
      features: ["Unlimited Releases", "Daily Trends", "Split Pay", "YouTube Content ID"]
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Branding & Talent Management",
      desc: "Strategic career planning and brand development. We turn artists into businesses.",
      features: ["Brand Identity", "Career Roadmap", "Contract Negotiation", "Team Building"]
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Promotions & PR",
      desc: "Campaign execution that cuts through the noise. Get featured on blogs, playlists, and social media.",
      features: ["Press Releases", "Blog Placements", "Social Media Ads", "Influencer Seeding"]
    },
    {
      icon: <Radio className="w-12 h-12" />,
      title: "Radio & TV Servicing",
      desc: "Direct plugging to national and community radio stations across South Africa and beyond.",
      features: ["Radio Airplay", "TV Interviews", "Music Video Submission", "Chart Tracking"]
    },
    {
      icon: <Video className="w-12 h-12" />,
      title: "Content Production",
      desc: "High-quality visual content to support your music releases.",
      features: ["Music Videos", "Lyric Videos", "Social Content", "Photoshoots"]
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Tour Management",
      desc: "Logistics and booking for local and international tours.",
      features: ["Booking Agent", "Logistics", "Tech Riders", "Merchandise"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Our <span className="text-[#CCFF00]">Services</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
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
              className="bg-zinc-900/50 border border-white/10 p-8 hover:bg-zinc-900 hover:border-[#CCFF00] transition-all group"
            >
              <div className="mb-6 text-[#CCFF00] group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
              <h3 className="text-2xl font-black uppercase mb-4 group-hover:text-[#CCFF00] transition-colors">{service.title}</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">{service.desc}</p>
              
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact">
                <Button variant="outline" className="w-full border-white/20 hover:border-[#CCFF00] hover:text-[#CCFF00]">
                  Apply For This Service
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
