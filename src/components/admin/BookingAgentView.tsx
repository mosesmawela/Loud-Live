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
import { BorderBeam } from "@/components/ui/border-beam";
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
      <div className="border-b border-border p-6 bg-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-3xl font-medium tracking-tight flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-muted-foreground" />
            AI Booking Agent
          </h2>
          <p className="text-muted-foreground text-sm mt-2">Automated Outreach & Negotiation System</p>
        </div>
        <div className="flex gap-3 bg-muted/50 p-1.5 rounded-2xl">
          <Button 
            variant="ghost"
            onClick={() => setView("setup")}
            className={cn(
              "rounded-xl px-6 font-medium transition-all",
              view === "setup" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            Campaign Setup
          </Button>
          <Button 
            variant="ghost"
            onClick={() => setView("analytics")}
            className={cn(
              "rounded-xl px-6 font-medium transition-all",
              view === "analytics" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            Analytics
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-background">
        <div className="max-w-7xl mx-auto">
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
                <Card className="border border-border shadow-sm rounded-3xl h-fit overflow-hidden relative group">
                  <BorderBeam size={200} duration={12} colorFrom="transparent" colorTo="var(--color-accent)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardHeader className="border-b border-border bg-muted/30 pb-6 relative z-10">
                    <CardTitle className="font-medium flex items-center gap-3 text-lg">
                      <Filter className="w-5 h-5 text-muted-foreground" /> Campaign Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground">Select Artist</label>
                      <div className="relative">
                        <select 
                          value={selectedArtistId}
                          onChange={(e) => setSelectedArtistId(e.target.value)}
                          className="flex h-12 w-full rounded-xl border-transparent bg-muted/50 px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all focus:bg-background focus:border-foreground"
                        >
                          <option value="" disabled>Select Artist...</option>
                          {artists.map(artist => (
                            <option key={artist.id} value={artist.id.toString()}>{artist.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">Target Region</label>
                        <select 
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="flex h-12 w-full rounded-xl border-transparent bg-muted/50 px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all focus:bg-background focus:border-foreground"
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
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">Event Type</label>
                        <select 
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="flex h-12 w-full rounded-xl border-transparent bg-muted/50 px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all focus:bg-background focus:border-foreground"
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

                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground">Fee Range (ZAR)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                        <Input 
                          placeholder="e.g. 15k - 25k" 
                          value={feeRange}
                          onChange={e => setFeeRange(e.target.value)}
                          className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground">Available Dates</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                        <Input 
                          placeholder="e.g. Dec 1st - Dec 20th" 
                          value={dates}
                          onChange={e => setDates(e.target.value)}
                          className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground">Custom Message Override</label>
                      <Textarea 
                        placeholder="Add specific details for the AI to include..." 
                        value={customMessage}
                        onChange={e => setCustomMessage(e.target.value)}
                        className="bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl min-h-[120px] resize-none pt-4 transition-all"
                      />
                    </div>

                    <Button 
                      onClick={handleGeneratePitches} 
                      disabled={loading || !selectedArtistId || !region}
                      className="w-full bg-foreground text-background hover:bg-foreground/90 font-medium rounded-xl h-14 shadow-sm transition-all mt-4 relative overflow-hidden group"
                    >
                      <BorderBeam size={100} duration={5} colorFrom="transparent" colorTo="var(--color-background)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10 flex items-center justify-center">
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Pitches...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-5 w-5" /> Generate Pitches
                          </>
                        )}
                      </span>
                    </Button>
                  </CardContent>
                </Card>

                {/* Preview Area */}
                <div className="lg:col-span-2 space-y-6">
                  {generatedEmails.length > 0 ? (
                    <>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h3 className="font-medium text-2xl tracking-tight">Generated Pitches <span className="text-muted-foreground text-lg">({generatedEmails.length})</span></h3>
                        <Button 
                          onClick={handleLaunchCampaign}
                          className="bg-foreground text-background hover:bg-foreground/90 font-medium rounded-full px-6 h-12 shadow-sm transition-all"
                        >
                          <Send className="mr-2 h-4 w-4" /> Launch Campaign
                        </Button>
                      </div>

                      <div className="grid gap-6">
                        {generatedEmails.map((email) => (
                          <Card key={email.id} className="border border-border bg-card hover:border-foreground/20 transition-all duration-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 relative group">
                            <BorderBeam size={150} duration={8} colorFrom="transparent" colorTo="var(--color-secondary)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardContent className="p-6 md:p-8 relative z-10">
                              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <h4 className="font-medium text-xl">{email.promoterName}</h4>
                                    <span className={cn(
                                      "text-xs font-medium px-2.5 py-1 rounded-full",
                                      email.fitScore >= 8 ? "bg-emerald-500/10 text-emerald-500" :
                                      email.fitScore >= 5 ? "bg-amber-500/10 text-amber-500" :
                                      "bg-rose-500/10 text-rose-500"
                                    )}>
                                      Fit Score: {email.fitScore}/10
                                    </span>
                                  </div>
                                  <p className="text-sm text-muted-foreground">Subject: {email.subject}</p>
                                </div>
                              </div>
                              <div className="bg-muted/30 p-5 rounded-2xl border border-border/50 text-sm text-foreground leading-relaxed">
                                {email.preview}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground border border-dashed border-border rounded-3xl min-h-[500px] bg-muted/10">
                      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                        <Mail className="w-8 h-8 opacity-50" />
                      </div>
                      <p className="font-medium text-lg">Configure campaign to generate pitches</p>
                      <p className="text-sm mt-2 opacity-70">Fill out the form on the left to get started.</p>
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
                className="space-y-10"
              >
                {!campaign ? (
                  <div className="text-center py-32 border border-dashed border-border rounded-3xl bg-muted/10">
                    <p className="text-muted-foreground text-lg mb-4">No active campaigns found.</p>
                    <Button variant="outline" className="rounded-full" onClick={() => setView("setup")}>Start a new campaign</Button>
                  </div>
                ) : (
                  <>
                    {/* Campaign Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-border pb-8">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="bg-emerald-500/10 text-emerald-500 px-3 py-1 text-xs font-medium rounded-full flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Active
                          </span>
                          <span className="text-sm text-muted-foreground">{new Date(campaign.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-2">{campaign.name}</h1>
                        <p className="text-muted-foreground text-sm">
                          Target: {campaign.targetRegion} • Type: {campaign.eventType} • Fee: {campaign.feeRange}
                        </p>
                      </div>
                      <Button variant="outline" className="rounded-full border-border hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20 px-6 h-12 transition-colors">
                        Stop Campaign
                      </Button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <StatCard label="Emails Sent" value={campaign.stats.sent} total={campaign.stats.total} icon={Send} />
                      <StatCard label="Opened" value={campaign.stats.opened} total={campaign.stats.sent} icon={Eye} />
                      <StatCard label="Replied" value={campaign.stats.replied} total={campaign.stats.opened} icon={MessageSquare} />
                      <StatCard label="Booked" value={campaign.stats.booked} total={campaign.stats.replied} icon={CheckCircle} highlight />
                    </div>

                    {/* Detailed Tracking */}
                    <Card className="border border-border rounded-3xl shadow-sm overflow-hidden relative group hover:shadow-md transition-all duration-300">
                      <BorderBeam size={300} duration={15} colorFrom="transparent" colorTo="var(--color-accent)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <CardHeader className="border-b border-border bg-muted/30 pb-6 relative z-10">
                        <CardTitle className="font-medium flex items-center gap-3 text-lg">
                          <Users className="w-5 h-5 text-muted-foreground" /> Promoter Tracking
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm text-left">
                            <thead className="bg-background text-muted-foreground font-medium text-xs border-b border-border">
                              <tr>
                                <th className="p-6 font-medium">Promoter</th>
                                <th className="p-6 font-medium">Status</th>
                                <th className="p-6 font-medium">Fit Score</th>
                                <th className="p-6 font-medium">Last Activity</th>
                                <th className="p-6 text-right font-medium">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                              {generatedEmails.map((email, i) => (
                                <tr key={email.id} className="hover:bg-muted/30 transition-colors group">
                                  <td className="p-6">
                                    <div className="font-medium text-base mb-1">{email.promoterName}</div>
                                    <div className="text-xs text-muted-foreground truncate max-w-[250px]">Subject: {email.subject}</div>
                                  </td>
                                  <td className="p-6">
                                    <StatusBadge status={i < 2 ? "Replied" : i < 4 ? "Opened" : "Sent"} />
                                  </td>
                                  <td className="p-6 font-medium">
                                    {email.fitScore}/10
                                  </td>
                                  <td className="p-6 text-sm text-muted-foreground">
                                    {i < 2 ? "2 mins ago" : i < 4 ? "1 hour ago" : "Just now"}
                                  </td>
                                  <td className="p-6 text-right">
                                    <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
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
    </div>
  );
}

function StatCard({ label, value, total, icon: Icon, highlight = false }: { label: string, value: number, total: number, icon: any, highlight?: boolean }) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  
  return (
    <Card className={cn("border rounded-3xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 relative group overflow-hidden", highlight ? "border-foreground bg-foreground text-background" : "border-border bg-card")}>
      <BorderBeam size={100} duration={6} colorFrom="transparent" colorTo={highlight ? "var(--color-background)" : "var(--color-accent)"} className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardContent className="p-6 md:p-8 relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className={cn("p-3 rounded-2xl", highlight ? "bg-background/20 text-background" : "bg-muted text-muted-foreground")}>
            <Icon className="w-5 h-5" />
          </div>
          <span className={cn("text-sm font-medium px-2.5 py-1 rounded-full", highlight ? "bg-background/20 text-background" : "bg-muted text-muted-foreground")}>
            {percentage}%
          </span>
        </div>
        <div className="text-4xl font-medium tracking-tight mb-2">{value}</div>
        <div className={cn("text-sm font-medium", highlight ? "text-background/80" : "text-muted-foreground")}>{label}</div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    "Sent": "bg-blue-500/10 text-blue-500",
    "Opened": "bg-amber-500/10 text-amber-500",
    "Replied": "bg-purple-500/10 text-purple-500",
    "Booked": "bg-emerald-500/10 text-emerald-500",
    "Queued": "bg-muted text-muted-foreground",
    "Clicked": "bg-orange-500/10 text-orange-500",
  };
  
  return (
    <span className={cn("px-3 py-1 text-xs font-medium rounded-full inline-flex", styles[status as keyof typeof styles] || styles["Queued"])}>
      {status}
    </span>
  );
}
