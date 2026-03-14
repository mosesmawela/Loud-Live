import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, Users, MapPin, Calendar, DollarSign, FileText, 
  CheckCircle, AlertCircle, Loader2, Sparkles, Mail, 
  BarChart3, RefreshCw, Filter, Search, ArrowRight, Eye, MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { GoogleGenAI } from "@google/genai";
import { Artist, Promoter, BookingCampaign, CampaignEmail } from "@/types";
import { cn } from "@/lib/utils";

// Mock Promoters Data
const MOCK_PROMOTERS: Promoter[] = [
  { id: "p1", name: "Thabo Molefe", email: "thabo@konka.co.za", company: "Konka Soweto", region: "Gauteng", type: "Club", capacity: 5000, previousBookings: ["Kabza De Small", "DJ Maphorisa"], fitScore: 0 },
  { id: "p2", name: "Sarah Jenkins", email: "sarah@rockingthedaisies.com", company: "Rocking the Daisies", region: "Cape Town", type: "Festival", capacity: 25000, previousBookings: ["Black Coffee", "Stormzy"], fitScore: 0 },
  { id: "p3", name: "Mike Smith", email: "mike@origin.co.za", company: "Origin Nightclub", region: "Durban", type: "Club", capacity: 1500, previousBookings: ["Shimza", "Sun-El Musician"], fitScore: 0 },
  { id: "p4", name: "Campus Events Team", email: "events@wits.ac.za", company: "Wits University", region: "Gauteng", type: "Campus", capacity: 3000, previousBookings: ["K.O", "Nasty C"], fitScore: 0 },
  { id: "p5", name: "Rooftop Sundays", email: "bookings@rooftopsundays.co.za", company: "Rooftop Sundays", region: "Gauteng", type: "Rooftop", capacity: 800, previousBookings: ["Musa Keys", "Young Stunna"], fitScore: 0 },
];

interface BookingAgentViewProps {
  artists: Artist[];
}

export function BookingAgentView({ artists }: BookingAgentViewProps) {
  const [view, setView] = useState<"setup" | "analytics">("setup");
  const [loading, setLoading] = useState(false);
  const [generatedEmails, setGeneratedEmails] = useState<CampaignEmail[]>([]);
  const [campaign, setCampaign] = useState<BookingCampaign | null>(null);

  // Form State
  const [selectedArtistId, setSelectedArtistId] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [eventType, setEventType] = useState<string>("");
  const [feeRange, setFeeRange] = useState<string>("");
  const [dates, setDates] = useState<string>("");
  const [customMessage, setCustomMessage] = useState<string>("");

  const handleGeneratePitches = async () => {
    if (!selectedArtistId || !region || !eventType) return;
    
    setLoading(true);
    const artist = artists.find(a => a.id.toString() === selectedArtistId);
    if (!artist) return;

    // Filter Promoters
    const targetPromoters = MOCK_PROMOTERS.filter(p => 
      (region === "All" || p.region === region) && 
      (eventType === "All" || p.type === eventType)
    );

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("Gemini API Key not found");
      const ai = new GoogleGenAI({ apiKey });

      // Generate pitches for each promoter
      const emails: CampaignEmail[] = [];

      for (const promoter of targetPromoters) {
        const prompt = `
          Act as a top-tier music booking agent. Write a personalized pitch email to a promoter.
          
          Artist: ${artist.name} (${artist.genre})
          Key Stats: ${artist.commercial_potential}/10 Commercial Score, ${artist.brand_snapshot.lane} Lane.
          
          Promoter: ${promoter.name} from ${promoter.company} (${promoter.type}, Capacity: ${promoter.capacity}).
          Region: ${promoter.region}.
          Previous Bookings: ${promoter.previousBookings.join(", ")}.
          
          Campaign Details:
          Fee Range: ${feeRange}
          Available Dates: ${dates}
          Custom Note: ${customMessage}

          Task:
          1. Calculate a "Fit Score" (0-10) based on artist genre vs promoter type/history.
          2. Write a subject line.
          3. Write a short, punchy email body (max 150 words).
          
          Return JSON: { "fitScore": number, "subject": string, "body": string }
        `;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: { responseMimeType: "application/json" }
        });

        if (response.text) {
          const data = JSON.parse(response.text);
          emails.push({
            id: Math.random().toString(36).substr(2, 9),
            campaignId: "temp",
            promoterId: promoter.id,
            promoterName: promoter.company,
            status: "Queued",
            subject: data.subject,
            preview: data.body,
            fitScore: data.fitScore
          });
        }
      }

      setGeneratedEmails(emails.sort((a, b) => b.fitScore - a.fitScore));
    } catch (error) {
      console.error("Failed to generate pitches:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchCampaign = () => {
    // In a real app, this would trigger the n8n webhook
    const newCampaign: BookingCampaign = {
      id: Math.random().toString(36).substr(2, 9),
      artistId: parseInt(selectedArtistId),
      name: `${artists.find(a => a.id.toString() === selectedArtistId)?.name} - ${region} Tour`,
      status: "Active",
      targetRegion: region,
      eventType: eventType,
      feeRange: feeRange,
      dates: dates,
      stats: {
        total: generatedEmails.length,
        sent: generatedEmails.length,
        opened: Math.floor(generatedEmails.length * 0.6), // Mock data
        clicked: Math.floor(generatedEmails.length * 0.2), // Mock data
        replied: Math.floor(generatedEmails.length * 0.1), // Mock data
        booked: 0
      },
      createdAt: new Date().toISOString()
    };
    setCampaign(newCampaign);
    setView("analytics");
  };

  return (
    <div className="h-full flex flex-col bg-background text-foreground overflow-hidden">
      {/* Header */}
      <div className="border-b-2 border-border p-6 bg-card flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            AI Booking Agent
          </h2>
          <p className="text-muted-foreground font-mono text-xs mt-1">/// AUTOMATED OUTREACH & NEGOTIATION SYSTEM</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={view === "setup" ? "default" : "outline"}
            onClick={() => setView("setup")}
            className={view === "setup" ? "bg-accent text-accent-foreground font-bold" : "border-border"}
          >
            Campaign Setup
          </Button>
          <Button 
            variant={view === "analytics" ? "default" : "outline"}
            onClick={() => setView("analytics")}
            className={view === "analytics" ? "bg-accent text-accent-foreground font-bold" : "border-border"}
          >
            Analytics
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-background/50">
        <AnimatePresence mode="wait">
          {view === "setup" ? (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Setup Form */}
              <Card className="border-2 border-border shadow-[4px_4px_0px_0px_var(--color-foreground)] h-fit">
                <CardHeader className="border-b border-border bg-card/50">
                  <CardTitle className="uppercase flex items-center gap-2">
                    <Filter className="w-5 h-5" /> Campaign Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase">Select Artist</label>
                    <div className="relative">
                      <select 
                        value={selectedArtistId}
                        onChange={(e) => setSelectedArtistId(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="" disabled>Select Artist...</option>
                        {artists.map(artist => (
                          <option key={artist.id} value={artist.id.toString()}>{artist.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase">Target Region</label>
                      <select 
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="" disabled>Region...</option>
                        <option value="All">All Regions</option>
                        <option value="Gauteng">Gauteng</option>
                        <option value="Cape Town">Cape Town</option>
                        <option value="Durban">Durban</option>
                        <option value="Nigeria">Nigeria</option>
                        <option value="UK">UK</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase">Event Type</label>
                      <select 
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="" disabled>Type...</option>
                        <option value="All">All Types</option>
                        <option value="Club">Club</option>
                        <option value="Festival">Festival</option>
                        <option value="Campus">Campus</option>
                        <option value="Brand Event">Brand Event</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase">Fee Range (ZAR)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="e.g. 15k - 25k" 
                        value={feeRange}
                        onChange={e => setFeeRange(e.target.value)}
                        className="pl-9 bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase">Available Dates</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="e.g. Dec 1st - Dec 20th" 
                        value={dates}
                        onChange={e => setDates(e.target.value)}
                        className="pl-9 bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase">Custom Message Override</label>
                    <Textarea 
                      placeholder="Add specific details for the AI to include..." 
                      value={customMessage}
                      onChange={e => setCustomMessage(e.target.value)}
                      className="bg-background border-border min-h-[100px]"
                    />
                  </div>

                  <Button 
                    onClick={handleGeneratePitches} 
                    disabled={loading || !selectedArtistId || !region}
                    className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold uppercase h-12"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Pitches...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" /> Generate Pitches
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Preview Area */}
              <div className="lg:col-span-2 space-y-6">
                {generatedEmails.length > 0 ? (
                  <>
                    <div className="flex justify-between items-center">
                      <h3 className="font-black uppercase text-xl">Generated Pitches ({generatedEmails.length})</h3>
                      <Button 
                        onClick={handleLaunchCampaign}
                        className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase shadow-[4px_4px_0px_0px_var(--color-foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                      >
                        <Send className="mr-2 h-4 w-4" /> Launch Campaign
                      </Button>
                    </div>

                    <div className="grid gap-4">
                      {generatedEmails.map((email) => (
                        <Card key={email.id} className="border border-border bg-card hover:border-accent transition-colors">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-bold text-lg">{email.promoterName}</h4>
                                  <span className={cn(
                                    "text-[10px] font-bold px-1.5 py-0.5 border uppercase",
                                    email.fitScore >= 8 ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                    email.fitScore >= 5 ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                                    "bg-red-500/10 text-red-500 border-red-500/20"
                                  )}>
                                    Fit Score: {email.fitScore}/10
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground font-mono">{email.subject}</p>
                              </div>
                            </div>
                            <div className="bg-background/50 p-3 rounded border border-border text-sm text-muted-foreground">
                              {email.preview}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-lg min-h-[400px]">
                    <Mail className="w-16 h-16 mb-4 opacity-20" />
                    <p className="font-mono uppercase text-sm">Configure campaign to generate pitches</p>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {!campaign ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground font-mono">No active campaigns found.</p>
                  <Button variant="link" onClick={() => setView("setup")}>Start a new campaign</Button>
                </div>
              ) : (
                <>
                  {/* Campaign Header */}
                  <div className="flex justify-between items-start border-b-2 border-border pb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-0.5 text-xs font-bold uppercase rounded animate-pulse">
                          Active
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{new Date(campaign.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h1 className="text-4xl font-black uppercase tracking-tight">{campaign.name}</h1>
                      <p className="text-muted-foreground font-mono text-sm mt-1">
                        Target: {campaign.targetRegion} • Type: {campaign.eventType} • Fee: {campaign.feeRange}
                      </p>
                    </div>
                    <Button variant="outline" className="border-border hover:bg-destructive hover:text-destructive-foreground">
                      Stop Campaign
                    </Button>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard label="Emails Sent" value={campaign.stats.sent} total={campaign.stats.total} icon={Send} />
                    <StatCard label="Opened" value={campaign.stats.opened} total={campaign.stats.sent} icon={Eye} />
                    <StatCard label="Replied" value={campaign.stats.replied} total={campaign.stats.opened} icon={MessageSquare} />
                    <StatCard label="Booked" value={campaign.stats.booked} total={campaign.stats.replied} icon={CheckCircle} highlight />
                  </div>

                  {/* Detailed Tracking */}
                  <Card className="border-2 border-border">
                    <CardHeader className="border-b border-border bg-card/50">
                      <CardTitle className="uppercase flex items-center gap-2">
                        <Users className="w-5 h-5" /> Promoter Tracking
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-muted text-muted-foreground font-mono uppercase text-xs">
                            <tr>
                              <th className="p-4">Promoter</th>
                              <th className="p-4">Status</th>
                              <th className="p-4">Fit Score</th>
                              <th className="p-4">Last Activity</th>
                              <th className="p-4 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {generatedEmails.map((email, i) => (
                              <tr key={email.id} className="hover:bg-accent/5 transition-colors">
                                <td className="p-4 font-medium">
                                  <div className="font-bold">{email.promoterName}</div>
                                  <div className="text-xs text-muted-foreground">Subject: {email.subject}</div>
                                </td>
                                <td className="p-4">
                                  <StatusBadge status={i < 2 ? "Replied" : i < 4 ? "Opened" : "Sent"} />
                                </td>
                                <td className="p-4 font-mono font-bold">
                                  {email.fitScore}/10
                                </td>
                                <td className="p-4 text-xs font-mono text-muted-foreground">
                                  {i < 2 ? "2 mins ago" : i < 4 ? "1 hour ago" : "Just now"}
                                </td>
                                <td className="p-4 text-right">
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                    <ArrowRight className="w-4 h-4" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatCard({ label, value, total, icon: Icon, highlight = false }: { label: string, value: number, total: number, icon: any, highlight?: boolean }) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  
  return (
    <Card className={cn("border border-border bg-card", highlight && "border-accent shadow-[4px_4px_0px_0px_var(--color-accent)]")}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div className={cn("p-2 border rounded-md", highlight ? "bg-accent text-accent-foreground border-accent-foreground" : "bg-background border-border text-muted-foreground")}>
            <Icon className="w-4 h-4" />
          </div>
          <span className={cn("text-xs font-bold font-mono", highlight ? "text-accent" : "text-muted-foreground")}>
            {percentage}%
          </span>
        </div>
        <div className="text-3xl font-black mb-1">{value}</div>
        <div className="text-xs font-mono uppercase text-muted-foreground">{label}</div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    "Sent": "bg-blue-500/10 text-blue-500 border-blue-500/20",
    "Opened": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    "Replied": "bg-purple-500/10 text-purple-500 border-purple-500/20",
    "Booked": "bg-green-500/10 text-green-500 border-green-500/20",
    "Queued": "bg-gray-500/10 text-gray-500 border-gray-500/20",
    "Clicked": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  };
  
  return (
    <span className={cn("px-2 py-1 text-[10px] font-bold uppercase border rounded", styles[status as keyof typeof styles] || styles["Queued"])}>
      {status}
    </span>
  );
}
