import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Music, Users, TrendingUp, Globe, Terminal, Folder } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import Marquee from "@/components/ui/marquee";
import { TextCarousel } from "@/components/ui/text-carousel";
import { TextReveal } from "@/components/ui/text-reveal";
import { LineMaskReveal } from "@/components/ui/line-mask-reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans selection:bg-accent selection:text-accent-foreground pb-20 relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-5xl z-10"
        >
          <div className="space-y-12 flex flex-col items-center">
            <motion.img 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
              alt="LOUD LIVE" 
              className="h-40 md:h-56 w-auto dark:invert transition-all duration-300 mb-4"
            />

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] text-foreground flex flex-col items-center justify-center gap-2 md:gap-4">
              <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6">
                <TextReveal text="Scaling" delay={0.1} />
                <span className="bg-secondary text-secondary-foreground shadow-sm px-6 py-1 md:py-2 rounded-full">
                  <TextCarousel words={["Independent", "Emerging", "Visionary"]} interval={3000} />
                </span>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6">
                <TextReveal text="Artists into" delay={0.3} />
                <span className="bg-accent text-accent-foreground shadow-sm px-6 py-1 md:py-2 rounded-full">
                  <TextCarousel words={["Commercial", "Global", "Iconic"]} interval={3000} />
                </span>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6">
                <TextReveal text="Brands" delay={0.5} />
              </div>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-sans leading-relaxed"
            >
              Loud Live Ent. is the premier artist development and music services company in South Africa. We build careers, not just hype.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col md:flex-row gap-4 justify-center items-center pt-8"
            >
              <Link to="/submit" className="w-full md:w-auto">
                <Button className="w-full md:w-auto text-lg h-14 px-8 rounded-full bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-all duration-300 shadow-lg">
                  Initialize Artist Submission <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/submit-release" className="w-full md:w-auto">
                <Button variant="outline" className="w-full md:w-auto text-lg h-14 px-8 rounded-full border-border text-foreground hover:bg-muted hover:scale-105 transition-all duration-300">
                  <Folder className="mr-2 w-5 h-5" /> Submit Release
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Icons / Decor */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 hidden lg:block hover:scale-110 transition-transform"
        >
          <div className="w-16 h-16 bg-card rounded-full border border-border shadow-sm flex items-center justify-center relative overflow-hidden">
            <Music className="text-foreground w-6 h-6" />
            <BorderBeam size={50} duration={5} colorFrom="transparent" colorTo="var(--color-accent)" />
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 hidden lg:block hover:scale-110 transition-transform"
        >
          <div className="w-16 h-16 bg-card rounded-full border border-border shadow-sm flex items-center justify-center relative overflow-hidden">
            <Terminal className="text-foreground w-6 h-6" />
            <BorderBeam size={50} duration={5} colorFrom="transparent" colorTo="var(--color-secondary)" />
          </div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <section className="py-12 border-y border-border/50 bg-card/30 backdrop-blur-md overflow-hidden relative">
        <Marquee pauseOnHover className="[--duration:30s]">
          {["DISTRIBUTION", "MANAGEMENT", "DIGITAL PR", "TOURING", "BRANDING", "SYNC LICENSING", "PUBLISHING", "A&R"].map((text, i) => (
            <div key={i} className="flex items-center gap-12 mx-6">
              <span className="text-3xl font-medium tracking-tight text-muted-foreground hover:text-foreground transition-colors cursor-default">{text}</span>
              <div className="w-2 h-2 bg-border rounded-full"></div>
            </div>
          ))}
        </Marquee>
      </section>

      {/* Services Preview */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">
                <LineMaskReveal text="Core Services" />
              </h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-muted-foreground text-lg max-w-md"
              >
                Comprehensive solutions for independent artists ready to scale.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Link to="/services">
                <Button variant="outline" className="rounded-full px-6">View All Services</Button>
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={<Music className="w-6 h-6" />}
              title="Distribution"
              desc="Global reach across Spotify, Apple Music, and 150+ stores."
              delay={0}
            />
            <ServiceCard 
              icon={<Users className="w-6 h-6" />}
              title="Management"
              desc="Strategic career planning and brand development."
              delay={0.1}
            />
            <ServiceCard 
              icon={<TrendingUp className="w-6 h-6" />}
              title="Digital PR"
              desc="Campaign execution that cuts through the noise."
              delay={0.2}
            />
            <ServiceCard 
              icon={<Globe className="w-6 h-6" />}
              title="Touring"
              desc="Logistics and booking for local and international tours."
              delay={0.3}
            />
          </div>
        </div>
      </section>

       {/* Newsletter Section */}
       <section className="py-20 px-6 relative">
         <div className="max-w-4xl mx-auto text-center space-y-8">
           <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">
             <LineMaskReveal text="Stay Updated" />
           </h2>
           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             Get the latest news, releases, and industry insights delivered to your inbox.
           </p>
           <form className="flex flex-col md:flex-row items-center gap-4 max-w-xl mx-auto">
             <input 
               type="email" 
               placeholder="Enter your email address" 
               className="flex-1 min-w-[200px] bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl h-12 px-6"
               required
             />
             <Button type="submit" className="h-12 px-8 bg-foreground text-background hover:bg-foreground/90 rounded-xl transition-all duration-300">
               Subscribe
             </Button>
           </form>
         </div>
       </section>
       
       {/* Testimonials Section */}
       <section className="py-20 px-6 relative">
         <div className="max-w-5xl mx-auto space-y-10">
           <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8">
             <LineMaskReveal text="What Artists Say" />
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* These will be populated with real testimonials via CMS */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="bg-card rounded-3xl border border-border p-6 space-y-4"
             >
               <p className="text-muted-foreground italic">
                 "Loud Live Ent. transformed my career from local gigs to international festivals. Their distribution and PR teams are unmatched in SA."
               </p>
               <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                   <Users size={16} />
                 </div>
                 <div className="space-y-1">
                   <p className="text-sm font-medium text-foreground">Artist Name</p>
                   <p className="text-xs text-muted-foreground">Independent Musician</p>
                 </div>
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="bg-card rounded-3xl border border-border p-6 space-y-4"
             >
               <p className="text-muted-foreground italic">
                 "The management team at Loud Live Ent. helped me secure sync deals and build a sustainable career. They treat artists like family."
               </p>
               <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                   <Users size={16} />
                 </div>
                 <div className="space-y-1">
                   <p className="text-sm font-medium text-foreground">Another Artist</p>
                   <p className="text-xs text-muted-foreground">Hip-Hop/Rap</p>
                 </div>
               </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.6 }}
               className="bg-card rounded-3xl border border-border p-6 space-y-4"
             >
               <p className="text-muted-foreground italic">
                 "From release strategy to tour booking, Loud Live Ent. provides comprehensive support that lets me focus on creating music."
               </p>
               <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-foreground">
                   <Users size={16} />
                 </div>
                 <div className="space-y-1">
                   <p className="text-sm font-medium text-foreground">Third Artist</p>
                   <p className="text-xs text-muted-foreground">Afro House Producer</p>
                 </div>
               </div>
             </motion.div>
           </div>
           
           <div className="text-center mt-8">
             <p className="text-sm text-muted-foreground">
               Want to share your experience? <a href="/contact" className="text-accent hover:underline">Get in touch</a>
             </p>
           </div>
         </div>
       </section>
       
       {/* CTA Section */}
       <section className="py-32 px-6 relative">
         <div className="max-w-5xl mx-auto">
           <div className="bg-card rounded-[3rem] border border-border shadow-xl p-12 md:p-20 text-center space-y-10 relative overflow-hidden group">
             <BorderBeam size={400} duration={12} colorFrom="transparent" colorTo="var(--color-accent)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             
             <div className="relative z-10 space-y-8">
               <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-tight flex flex-col items-center justify-center">
                 <LineMaskReveal text="Ready to" />
                 <span className="text-muted-foreground"><LineMaskReveal text="Level Up?" delay={0.2} /></span>
               </h2>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.4, duration: 0.8 }}
                 className="text-xl text-muted-foreground max-w-2xl mx-auto"
               >
                 Join the roster of South Africa's most exciting independent talent.
               </motion.p>
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.6, duration: 0.8 }}
                 className="flex flex-col md:flex-row gap-4 justify-center pt-8"
               >
                 <Link to="/book" className="w-full md:w-auto">
                   <Button className="w-full md:w-auto h-14 px-10 text-lg rounded-full bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-accent/20">
                     Book an Artist
                   </Button>
                 </Link>
                 <Link to="/contact" className="w-full md:w-auto">
                   <Button variant="outline" className="w-full md:w-auto h-14 px-10 text-lg rounded-full border-border hover:bg-muted hover:scale-105 transition-all duration-300">
                     Work With Us
                   </Button>
                 </Link>
               </motion.div>
             </div>
           </div>
         </div>
       </section>
     </div>
   );
 }

function ServiceCard({ icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="h-full relative group"
    >
      <Link to="/services" className="block h-full">
        <div className="h-full bg-card rounded-3xl border border-border p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col">
          <BorderBeam size={150} duration={10} colorFrom="transparent" colorTo="var(--color-secondary)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-foreground mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
            {icon}
          </div>
          
          <h3 className="text-xl font-medium mb-3">{title}</h3>
          
          <p className="text-muted-foreground text-sm leading-relaxed flex-1">
            {desc}
          </p>
          
          <div className="mt-6 flex items-center text-sm font-medium text-foreground opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            Learn more <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
