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
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black flex flex-col retro-grid">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-2 border-white/20 shadow-[0px_4px_0px_0px_rgba(255,255,255,0.1)]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group border-2 border-transparent hover:border-white p-1 transition-all">
            <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_white]">
              <span className="font-black text-black text-xs">LL</span>
            </div>
            <span className="font-bold uppercase tracking-widest text-sm hidden sm:block">Loud Live OS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-xs font-bold uppercase tracking-wider px-3 py-1 border-2 border-transparent hover:border-white hover:bg-white hover:text-black transition-all ${location.pathname === link.path ? "bg-[#CCFF00] text-black border-[#CCFF00] shadow-[2px_2px_0px_0px_white]" : "text-zinc-400"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/submit">
              <Button variant="retro" size="sm" className="h-9 text-xs border-white text-white hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00]">
                Submit Music
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-[#CCFF00]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className="text-lg font-bold uppercase tracking-wider hover:text-[#CCFF00]"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/submit" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full">Submit Music</Button>
            </Link>
          </motion.div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-white/10 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <img 
              src="https://ik.imagekit.io/mosesmawela/Loud%20Live/LOUD%20LIVE.webp" 
              alt="LOUD LIVE" 
              className="h-8 w-auto invert opacity-50"
            />
            <p className="text-zinc-400 text-sm leading-relaxed">
              Scaling Independent Artists into Commercial Brands.
              <br />
              Est. 2020 | South Africa
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase text-[#CCFF00] mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link to="/services" className="hover:text-white">Music Distribution</Link></li>
              <li><Link to="/services" className="hover:text-white">Talent Management</Link></li>
              <li><Link to="/services" className="hover:text-white">Digital PR</Link></li>
              <li><Link to="/services" className="hover:text-white">Tour Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-[#CCFF00] mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link to="/submit" className="hover:text-white">Submit as Artist</Link></li>
              <li><Link to="/submit-release" className="hover:text-white">Submit a Release</Link></li>
              <li><Link to="/book" className="hover:text-white">Book an Artist</Link></li>
              <li><Link to="/admin" className="hover:text-white">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-[#CCFF00] mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a href="https://instagram.com/loudlivegram" target="_blank" rel="noreferrer" className="bg-zinc-800 p-2 rounded-full hover:bg-[#CCFF00] hover:text-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="mailto:manassehkunda@gmail.com" className="bg-zinc-800 p-2 rounded-full hover:bg-[#CCFF00] hover:text-black transition-colors">
                <Mail size={20} />
              </a>
              <a href="tel:+27815963781" className="bg-zinc-800 p-2 rounded-full hover:bg-[#CCFF00] hover:text-black transition-colors">
                <Phone size={20} />
              </a>
            </div>
            <p className="text-xs text-zinc-500">
              &copy; {new Date().getFullYear()} Loud Live Ent. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
