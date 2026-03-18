import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { TextCarousel } from "@/components/ui/text-carousel";
import { ArrowLeft, ArrowRight, TrendingUp, Users, Calendar } from "lucide-react";

export default function Blog() {
  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight mb-6 text-foreground flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-muted-foreground">BLOG</span>
            <span className="bg-accent text-accent-foreground shadow-sm px-8 py-2 md:py-4 rounded-full">
              <TextCarousel words={["INDUSTRY INSIGHTS", "ARTIST STORIES", "MUSIC NEWS"]} interval={3000} />
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-8">
            Latest updates, industry insights, and artist journeys from Loud Live Ent.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Sample blog posts - will be populated dynamically */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-3xl border border-border p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                <TrendingUp size={16} />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-1">How to Build a Sustainable Music Career in 2024</h3>
                <p className="text-sm text-muted-foreground">March 15, 2024 • 5 min read</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">
              Learn essential strategies for independent artists looking to establish long-term success in today's music industry landscape.
            </p>
            <Link to="/blog/how-to-build-sustainable-music-career-2024" className="text-sm font-medium text-accent hover:underline">
              Read More <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-3xl border border-border p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                <Users size={16} />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-1">Artist Spotlight: From Bedroom Producer to Festival Headliner</h3>
                <p className="text-sm text-muted-foreground">March 10, 2024 • 7 min read</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">
              Discover the journey of one of our roster artists who went from making beats in their bedroom to performing at major festivals across Africa.
            </p>
            <Link to="/blog/artist-spotlight-bedroom-to-festival" className="text-sm font-medium text-accent hover:underline">
              Read More <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card rounded-3xl border border-border p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                <Calendar size={16} />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-1">Upcoming Music Industry Events in Q2 2024</h3>
                <p className="text-sm text-muted-foreground">March 5, 2024 • 3 min read</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">
              Stay informed about the most important conferences, showcases, and networking opportunities for music professionals this quarter.
            </p>
            <Link to="/blog/upcoming-music-industry-events-q2-2024" className="text-sm font-medium text-accent hover:underline">
              Read More <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link to="/" className="variant='outline' rounded-full px-8 h-14 text-lg border-border hover:bg-muted transition-all">
            <ArrowLeft className="mr-2 w-5 h-5" /> Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}