import { Link, Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, X, Instagram, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Roster", path: "/roster" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group transition-all">
            <img 
              src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
              alt="LOUD LIVE" 
              className="h-16 md:h-20 w-auto dark:invert transition-all duration-300"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors ${location.pathname === link.path ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/submit">
              <Button className="rounded-full px-6 bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-all">
                Submit Music ↗
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground hover:text-accent transition-colors bg-foreground text-background p-2 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border/50 p-6 flex flex-col gap-6 shadow-xl"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className="text-xl font-medium tracking-tight hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/submit" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full rounded-full h-12 text-lg">Submit Music ↗</Button>
            </Link>
          </motion.div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-24">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50 py-16 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <span className="font-sans font-medium tracking-widest text-sm uppercase">Loud Live</span>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Scaling Independent Artists into Commercial Brands.
              <br /><br />
              Est. 2020 | South Africa
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/services" className="hover:text-foreground transition-colors">Music Distribution</Link></li>
              <li><Link to="/services" className="hover:text-foreground transition-colors">Talent Management</Link></li>
              <li><Link to="/services" className="hover:text-foreground transition-colors">Digital PR</Link></li>
              <li><Link to="/services" className="hover:text-foreground transition-colors">Tour Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/submit" className="hover:text-foreground transition-colors">Submit as Artist</Link></li>
              <li><Link to="/submit-release" className="hover:text-foreground transition-colors">Submit a Release</Link></li>
              <li><Link to="/book" className="hover:text-foreground transition-colors">Book an Artist</Link></li>
              <li><Link to="/admin" className="hover:text-foreground transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-6">Connect</h4>
            <div className="flex gap-4 mb-8">
              <a href="https://instagram.com/loudlivegram" target="_blank" rel="noreferrer" className="bg-muted p-3 rounded-full hover:bg-foreground hover:text-background transition-colors">
                <Instagram size={18} />
              </a>
              <a href="mailto:manassehkunda@gmail.com" className="bg-muted p-3 rounded-full hover:bg-foreground hover:text-background transition-colors">
                <Mail size={18} />
              </a>
              <a href="tel:+27815963781" className="bg-muted p-3 rounded-full hover:bg-foreground hover:text-background transition-colors">
                <Phone size={18} />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Loud Live Ent. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
