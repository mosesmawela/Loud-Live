import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RetroWindow } from "@/components/ui/retro-window";
import { Users, Music, Calendar, TrendingUp, DollarSign } from "lucide-react";

export default function AdminBooking() {
  const [promoters, setPromoters] = useState<any[]>([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPromoters([
        { id: 1, name: "John Smith", company: "Live Nation SA", region: "Gauteng", priority: "High" },
        { id: 2, name: "Sarah Jones", company: "Cape Town Events", region: "Western Cape", priority: "Standard" },
        { id: 3, name: "Mike Johnson", company: "Durban Vibes", region: "KZN", priority: "Emergency" },
        { id: 4, name: "Emily Davis", company: "Global Touring", region: "International", priority: "High" },
        { id: 5, name: "David Wilson", company: "Pretoria Nights", region: "Gauteng", priority: "Standard" },
      ]);
    }, 1000);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black uppercase tracking-tight mb-8">AI Booking Agent</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Setup */}
        <div className="lg:col-span-1">
          <RetroWindow title="CAMPAIGN_SETUP.EXE" className="bg-zinc-900 border-black text-white p-6 space-y-6">
            <h2 className="text-lg font-bold uppercase mb-4 text-[#CCFF00]">New Outreach</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase mb-1 text-zinc-400">Target Artist</label>
                <select className="w-full bg-black border border-zinc-700 p-2 text-sm rounded-none focus:border-[#CCFF00] outline-none">
                  <option>Select Artist...</option>
                  <option>Kamo Mphela</option>
                  <option>Deep London</option>
                  <option>Uncle Waffles</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1 text-zinc-400">Target Region</label>
                <select className="w-full bg-black border border-zinc-700 p-2 text-sm rounded-none focus:border-[#CCFF00] outline-none">
                  <option>All Regions</option>
                  <option>Gauteng</option>
                  <option>Western Cape</option>
                  <option>KZN</option>
                  <option>International</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1 text-zinc-400">Campaign Priority</label>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 text-xs font-bold uppercase bg-zinc-800 hover:bg-zinc-700 border border-transparent hover:border-white transition-all">Standard</button>
                  <button className="flex-1 py-2 text-xs font-bold uppercase bg-red-900/20 text-red-500 border border-red-900 hover:bg-red-900/40 transition-all">Emergency</button>
                </div>
              </div>

              <button className="w-full py-3 bg-[#CCFF00] text-black font-black uppercase tracking-wider hover:bg-white transition-colors shadow-[4px_4px_0px_0px_white]">
                Launch Campaign
              </button>
            </div>
          </RetroWindow>
        </div>

        {/* Active Campaigns / Promoters */}
        <div className="lg:col-span-2 space-y-6">
          <RetroWindow title="ACTIVE_CAMPAIGNS.LOG" className="h-64">
            <div className="p-4 space-y-4">
              <div className="bg-zinc-50 border border-zinc-200 p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-sm">Summer Tour 2026 - Kamo Mphela</h3>
                  <p className="text-xs text-zinc-500 font-mono">Status: Active • Sent: 45 • Opened: 12</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-bold text-green-600 uppercase">Running</span>
                </div>
              </div>
            </div>
          </RetroWindow>

          <RetroWindow title="PROMOTER_DATABASE.CSV" className="h-96 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-100 text-zinc-500 uppercase text-xs font-bold tracking-wider sticky top-0">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Venue</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {promoters.map((p: any) => (
                    <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-4 py-3 font-bold">{p.name}</td>
                      <td className="px-4 py-3 text-zinc-500">{p.company}</td>
                      <td className="px-4 py-3 text-zinc-500">{p.region}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                          p.priority === 'Emergency' ? 'bg-red-100 text-red-700' :
                          p.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-zinc-100 text-zinc-600'
                        }`}>
                          {p.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-zinc-400">
                        Last Contact: 2d ago
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RetroWindow>
        </div>
      </div>
    </div>
  );
}
