import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { 
  LayoutDashboard, Users, Music, Calendar, DollarSign, Settings, LogOut, 
  Menu, X, Briefcase, FileText 
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const navItems = [
    { name: "Overview", path: "/admin", icon: LayoutDashboard },
    { name: "Pipeline", path: "/admin/pipeline", icon: Users },
    { name: "Submissions", path: "/admin/submissions", icon: FileText },
    { name: "Releases", path: "/admin/releases", icon: Music },
    { name: "Booking Agent", path: "/admin/booking", icon: Calendar },
    { name: "Promoters", path: "/admin/promoters", icon: Briefcase },
    { name: "Revenue", path: "/admin/revenue", icon: DollarSign },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-zinc-100 font-sans overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        className="fixed inset-y-0 left-0 z-50 w-64 bg-black text-white border-r border-zinc-800 shadow-xl flex flex-col"
      >
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center border border-white/20 shadow-[2px_2px_0px_0px_white]">
              <span className="font-black text-black text-xs">LL</span>
            </div>
            <span className="font-bold uppercase tracking-wider text-sm">Admin OS</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-zinc-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-all ${
                  isActive 
                    ? "bg-[#CCFF00] text-black shadow-[2px_2px_0px_0px_white]" 
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-[#CCFF00]">
              {user.name ? user.name.charAt(0) : "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.name || "Admin"}</p>
              <p className="text-xs text-zinc-500 truncate">{user.role || "Super User"}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20"
          >
            <LogOut size={18} className="mr-2" /> Logout
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarOpen ? "md:ml-64" : ""}`}>
        <header className="bg-white border-b border-zinc-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-md hover:bg-zinc-100 text-zinc-600"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-zinc-100 rounded-full border border-zinc-200">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-medium text-zinc-600">System Online</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-zinc-50 retro-grid">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
