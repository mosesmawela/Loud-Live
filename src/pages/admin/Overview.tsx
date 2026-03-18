import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RetroWindow } from "@/components/ui/retro-window";
import { Users, Music, Calendar, TrendingUp, DollarSign } from "lucide-react";

export default function AdminOverview() {
  const [stats, setStats] = useState({
    totalArtists: 0,
    totalReleases: 0,
    totalCampaigns: 0,
    revenue: 0,
    growth: [] as any[]
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalArtists: 124,
        totalReleases: 45,
        totalCampaigns: 12,
        revenue: 150000,
        growth: [
          { name: "Jan", submissions: 10 },
          { name: "Feb", submissions: 25 },
          { name: "Mar", submissions: 40 },
          { name: "Apr", submissions: 30 },
          { name: "May", submissions: 50 },
          { name: "Jun", submissions: 45 },
        ]
      });
    }, 1000);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black uppercase tracking-tight mb-8">System Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Artists" 
          value={stats.totalArtists} 
          icon={<Users className="text-[#CCFF00]" />} 
          trend="+12% this month"
        />
        <StatCard 
          title="Active Releases" 
          value={stats.totalReleases} 
          icon={<Music className="text-blue-400" />} 
          trend="+5 pending"
        />
        <StatCard 
          title="Campaigns" 
          value={stats.totalCampaigns} 
          icon={<Calendar className="text-purple-400" />} 
          trend="3 active now"
        />
        <StatCard 
          title="Est. Revenue" 
          value={`R${stats.revenue.toLocaleString()}`} 
          icon={<DollarSign className="text-green-400" />} 
          trend="+8% vs last month"
        />
      </div>

      {/* Charts / Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RetroWindow title="GROWTH_METRICS.XLS" className="h-80">
          <div className="flex items-end justify-between h-full p-4 gap-2">
            {stats.growth?.map((item: any, i: number) => (
              <div key={i} className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div 
                  className="w-full bg-black hover:bg-[#CCFF00] transition-colors rounded-t-sm relative group"
                  style={{ height: `${(item.submissions / 50) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.submissions}
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500">{item.name}</span>
              </div>
            ))}
          </div>
        </RetroWindow>

        <RetroWindow title="RECENT_ACTIVITY.LOG" className="h-80">
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 text-sm border-b border-zinc-100 pb-2">
                <div className="w-2 h-2 bg-[#CCFF00] rounded-full"></div>
                <span className="font-mono text-zinc-400">10:4{i} AM</span>
                <span>New submission received from <span className="font-bold">Artist_{i}</span></span>
              </div>
            ))}
          </div>
        </RetroWindow>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[4px_4px_0px_0px_#CCFF00] transition-shadow"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-black mt-1">{value}</h3>
        </div>
        <div className="p-2 bg-black rounded-md">
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs font-mono text-zinc-500">
        <TrendingUp size={12} />
        {trend}
      </div>
    </motion.div>
  );
}
