import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RetroWindow } from "@/components/ui/retro-window";
import { Lock, Terminal } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === "admin@loudlive.co.za" && password === "admin") {
        localStorage.setItem("token", "mock-token");
        localStorage.setItem("user", JSON.stringify({ name: "Admin User", role: "Super Admin" }));
        toast.success("Login successful");
        navigate("/admin");
      } else {
        setError("Invalid credentials. Try admin@loudlive.co.za / admin");
      }
    } catch (err) {
      setError("System error. Check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 retro-grid">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <RetroWindow title="ADMIN_ACCESS.EXE" icon={<Lock className="w-4 h-4" />}>
          <div className="p-6 space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#CCFF00] border-2 border-black shadow-[4px_4px_0px_0px_black] mx-auto flex items-center justify-center mb-4">
                <Terminal className="text-black w-8 h-8" />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-black">Loud Live OS</h1>
              <p className="text-zinc-500 font-mono text-xs">Restricted Access Only</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase mb-1 text-black">User ID</label>
                <Input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="retro-input bg-white text-black border-black"
                  placeholder="admin@loudlive.co.za"
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase mb-1 text-black">Passkey</label>
                <Input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="retro-input bg-white text-black border-black"
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-2 text-xs font-mono">
                  Error: {error}
                </div>
              )}

              <Button 
                type="submit" 
                variant="retro" 
                className="w-full bg-black text-white hover:bg-[#CCFF00] hover:text-black border-black"
                disabled={loading}
              >
                {loading ? "Authenticating..." : "Enter System"}
              </Button>
            </form>
            
            <div className="text-center pt-4 border-t border-zinc-200">
              <p className="text-[10px] text-zinc-400 font-mono">
                IP LOGGED: {new Date().toLocaleTimeString()}
              </p>
            </div>
          </div>
        </RetroWindow>
      </motion.div>
    </div>
  );
}
