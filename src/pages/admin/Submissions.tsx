import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RetroWindow } from "@/components/ui/retro-window";
import { Users, Music, Calendar, TrendingUp, DollarSign } from "lucide-react";

export default function AdminSubmissions() {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setSubmissions([
        { id: 1, artist_name: "Neon Dreams", genre: "Synthwave", location: "Johannesburg", ai_score: 8.5, status: "pending" },
        { id: 2, artist_name: "Echo Valley", genre: "Indie Rock", location: "Cape Town", ai_score: 6.2, status: "reviewed" },
        { id: 3, artist_name: "Luna Flow", genre: "Hip Hop", location: "Durban", ai_score: 9.1, status: "accepted" },
        { id: 4, artist_name: "The Midnight", genre: "Electronic", location: "Pretoria", ai_score: 4.5, status: "rejected" },
        { id: 5, artist_name: "Solar Flare", genre: "Pop", location: "Johannesburg", ai_score: 7.8, status: "pending" },
      ]);
    }, 1000);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black uppercase tracking-tight mb-8">Recent Submissions</h1>

      <RetroWindow title="INBOX.DB" className="h-[600px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-black text-white uppercase text-xs font-bold tracking-wider sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">Artist</th>
                <th className="px-6 py-4">Genre</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">AI Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {submissions.map((sub: any) => (
                <tr key={sub.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 font-bold">{sub.artist_name}</td>
                  <td className="px-6 py-4 text-zinc-500">{sub.genre}</td>
                  <td className="px-6 py-4 text-zinc-500">{sub.location}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold ${
                      sub.ai_score >= 8 ? "bg-green-100 text-green-700" :
                      sub.ai_score >= 5 ? "bg-yellow-100 text-yellow-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {sub.ai_score}/10
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-2 py-1 bg-zinc-100 text-zinc-600 rounded-full text-xs font-mono">
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-xs font-bold uppercase hover:text-[#CCFF00] transition-colors">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
              {submissions.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-zinc-400 font-mono">
                    No new submissions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </RetroWindow>
    </div>
  );
}
