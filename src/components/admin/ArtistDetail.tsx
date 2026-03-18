import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, CheckCircle, Clock, FileText, Music, 
  PieChart, DollarSign, TrendingUp, Users, Calendar, 
  Upload, Share2, Radio, Mic2, ShieldCheck, Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Artist, DevelopmentStage, Release } from "@/types";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { cn } from "@/lib/utils";

interface ArtistDetailProps {
  artist: Artist;
  onBack: () => void;
}

const TABS = [
  { id: "overview", label: "Overview", icon: Users },
  { id: "rights", label: "Rights & Revenue", icon: DollarSign },
  { id: "releases", label: "Release Command", icon: Music },
  { id: "vault", label: "Document Vault", icon: FileText },
];

const DEVELOPMENT_STAGES: DevelopmentStage[] = [
  "Raw Talent",
  "Structured Brand",
  "Market Tested",
  "Commercial Rollout Ready",
  "Touring Asset"
];

export function ArtistDetail({ artist, onBack }: ArtistDetailProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="h-full flex flex-col bg-background text-foreground overflow-hidden">
      {/* Header */}
      <div className="border-b border-border p-8 bg-card flex justify-between items-center shrink-0">
        <div className="flex items-center gap-6">
          <Button variant="ghost" onClick={onBack} className="hover:bg-muted rounded-full w-12 h-12 p-0 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-4xl font-medium tracking-tight">{artist.name}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-2">
              <span className="bg-muted text-foreground px-3 py-1 rounded-full font-medium">
                {artist.stage}
              </span>
              <span>•</span>
              <span>{artist.city}</span>
              <span>•</span>
              <span>{artist.genre}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border hover:bg-muted rounded-full px-6">
            <Share2 className="w-4 h-4 mr-2" /> Share Profile
          </Button>
          <Button className="bg-foreground text-background font-medium hover:bg-foreground/90 rounded-full px-6 shadow-sm">
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border bg-background px-8 flex gap-2 overflow-x-auto shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-5 text-sm font-medium tracking-wide border-b-2 transition-all",
              activeTab === tab.id 
                ? "border-foreground text-foreground" 
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-background/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full max-w-7xl mx-auto"
          >
            {activeTab === "overview" && <OverviewTab artist={artist} />}
            {activeTab === "rights" && <RightsRevenueTab artist={artist} />}
            {activeTab === "releases" && <ReleasesTab artist={artist} />}
            {activeTab === "vault" && <VaultTab artist={artist} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function OverviewTab({ artist }: { artist: Artist }) {
  const currentStageIndex = DEVELOPMENT_STAGES.indexOf(artist.developmentLevel);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Development Tracker */}
      <div className="lg:col-span-2 space-y-8">
        <Card className="border border-border shadow-sm rounded-3xl overflow-hidden bg-card">
          <CardHeader className="border-b border-border bg-muted/30 pb-6">
            <CardTitle className="flex items-center gap-2 font-medium text-lg">
              <TrendingUp className="w-5 h-5 text-muted-foreground" />
              Artist Development Tracker
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8 relative">
              {/* Progress Line */}
              <div className="absolute left-4 top-4 bottom-4 w-px bg-border z-0" />
              
              {DEVELOPMENT_STAGES.map((stage, index) => {
                const isCompleted = index <= currentStageIndex;
                const isCurrent = index === currentStageIndex;
                
                return (
                  <div key={stage} className="relative pl-12 z-10">
                    <div 
                      className={cn(
                        "absolute left-[11px] top-1.5 w-2.5 h-2.5 rounded-full transition-all duration-300",
                        isCompleted ? "bg-foreground" : "bg-muted border border-border",
                        isCurrent && "ring-4 ring-foreground/20 scale-125"
                      )} 
                    />
                    <div className={cn(
                      "p-5 rounded-2xl border transition-all duration-300",
                      isCurrent ? "border-foreground bg-card shadow-sm" : "border-transparent bg-transparent opacity-60 hover:opacity-100"
                    )}>
                      <h4 className="font-medium text-base mb-1 flex items-center justify-between">
                        {stage}
                        {isCompleted && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                      </h4>
                      {isCurrent && (
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                          Current Focus: Building consistent content output and growing fanbase engagement.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Brand Snapshot */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="border border-border bg-card rounded-3xl shadow-sm hover:border-foreground/20 transition-colors">
            <CardContent className="p-8">
              <div className="text-sm text-muted-foreground font-medium mb-3">Brand Lane</div>
              <div className="text-2xl font-medium tracking-tight">{artist.brand_snapshot.lane}</div>
            </CardContent>
          </Card>
          <Card className="border border-border bg-card rounded-3xl shadow-sm hover:border-foreground/20 transition-colors">
            <CardContent className="p-8">
              <div className="text-sm text-muted-foreground font-medium mb-3">Target Audience</div>
              <div className="text-2xl font-medium tracking-tight">{artist.brand_snapshot.audience}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Column: Quick Actions */}
      <div className="space-y-6">
        <div className="bg-card rounded-3xl p-8 border border-border shadow-sm">
          <h3 className="font-medium text-lg mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-border hover:bg-muted transition-all text-foreground font-medium">
              <Mic2 className="w-5 h-5 mr-3 text-muted-foreground" /> Add A&R Note
            </Button>
            <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-border hover:bg-muted transition-all text-foreground font-medium">
              <Calendar className="w-5 h-5 mr-3 text-muted-foreground" /> Schedule Release
            </Button>
            <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-border hover:bg-muted transition-all text-foreground font-medium">
              <FileText className="w-5 h-5 mr-3 text-muted-foreground" /> Generate Contract
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function RightsRevenueTab({ artist }: { artist: Artist }) {
  const rights = artist.rights || {
    masterOwner: "Loud Live Ent.",
    publishingOwner: artist.name,
    splits: [
      { holder: "Loud Live", percentage: 20, role: "Label" },
      { holder: artist.name, percentage: 80, role: "Performer" }
    ],
    distributor: "DistroKid"
  };

  const revenue = artist.revenue || {
    streaming: 12500,
    youtube: 4200,
    performance: 15000,
    booking: 8000,
    campaignRoi: 145,
    history: [
      { month: "Jan", amount: 25000 },
      { month: "Feb", amount: 28000 },
      { month: "Mar", amount: 32000 },
      { month: "Apr", amount: 30000 },
      { month: "May", amount: 38000 },
      { month: "Jun", amount: 45000 },
    ]
  };

  return (
    <div className="space-y-8">
      {/* Revenue Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border border-border rounded-3xl shadow-sm hover:border-foreground/20 transition-colors">
          <CardContent className="p-8">
            <div className="text-sm text-muted-foreground font-medium mb-3">Streaming (Monthly)</div>
            <div className="text-3xl font-medium tracking-tight">R {revenue.streaming.toLocaleString()}</div>
            <div className="text-sm text-emerald-500 font-medium flex items-center mt-2">
              <TrendingUp className="w-4 h-4 mr-1" /> +12%
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border border-border rounded-3xl shadow-sm hover:border-foreground/20 transition-colors">
          <CardContent className="p-8">
            <div className="text-sm text-muted-foreground font-medium mb-3">YouTube Revenue</div>
            <div className="text-3xl font-medium tracking-tight">R {revenue.youtube.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border border-border rounded-3xl shadow-sm hover:border-foreground/20 transition-colors">
          <CardContent className="p-8">
            <div className="text-sm text-muted-foreground font-medium mb-3">Live Performance</div>
            <div className="text-3xl font-medium tracking-tight">R {revenue.performance.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-foreground text-background rounded-3xl shadow-md">
          <CardContent className="p-8">
            <div className="text-sm opacity-80 font-medium mb-3">Campaign ROI</div>
            <div className="text-3xl font-medium tracking-tight">{revenue.campaignRoi}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border border-border rounded-3xl shadow-sm bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-medium text-lg">Revenue History</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue.history} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R${value/1000}k`} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 500 }}
                />
                <Bar dataKey="amount" fill="hsl(var(--foreground))" radius={[6, 6, 6, 6]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Rights Tracker */}
        <Card className="border border-border rounded-3xl shadow-sm bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-medium text-lg">
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              Rights Tracker
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-5">
              <div className="flex justify-between items-center border-b border-border pb-4">
                <span className="text-sm text-muted-foreground">Master Owner</span>
                <span className="font-medium">{rights.masterOwner}</span>
              </div>
              <div className="flex justify-between items-center border-b border-border pb-4">
                <span className="text-sm text-muted-foreground">Publishing</span>
                <span className="font-medium">{rights.publishingOwner}</span>
              </div>
              <div className="flex justify-between items-center border-b border-border pb-4">
                <span className="text-sm text-muted-foreground">Distributor</span>
                <span className="font-medium">{rights.distributor}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium mb-4 text-muted-foreground">Splits Breakdown</h4>
              <div className="space-y-3">
                {rights.splits.map((split, i) => (
                  <div key={i} className="flex items-center justify-between bg-muted/50 p-4 rounded-2xl border border-border/50">
                    <div>
                      <div className="font-medium text-sm">{split.holder}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{split.role}</div>
                    </div>
                    <div className="font-medium text-lg">{split.percentage}%</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ReleasesTab({ artist }: { artist: Artist }) {
  const releases = artist.releases || [
    {
      id: "1",
      title: "Summer Vibes EP",
      type: "EP",
      releaseDate: "2024-11-15",
      status: "Scheduled",
      coverArtApproved: true,
      assetsUploaded: true,
      distributionStatus: "Submitted",
      marketingStatus: { pr: "Pitching", radio: "Not Started", influencers: "Briefed" }
    },
    {
      id: "2",
      title: "Midnight Single",
      type: "Single",
      releaseDate: "2024-08-20",
      status: "Live",
      coverArtApproved: true,
      assetsUploaded: true,
      distributionStatus: "Live",
      marketingStatus: { pr: "Secured", radio: "Playlisted", influencers: "Active" }
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-medium tracking-tight">Release Command Center</h2>
        <Button className="bg-foreground text-background font-medium rounded-full px-6 shadow-sm">
          <Upload className="w-4 h-4 mr-2" /> New Release
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {releases.map((release) => (
          <Card key={release.id} className="border border-border rounded-3xl shadow-sm hover:shadow-md transition-all group overflow-hidden bg-card">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                {/* Release Info */}
                <div className="p-8 flex gap-6 md:w-1/3 bg-muted/20 border-r border-border">
                  <div className="w-24 h-24 bg-card border border-border rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                    <Music className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn(
                        "px-2.5 py-1 text-xs font-medium rounded-full",
                        release.status === 'Live' ? 'bg-emerald-500/10 text-emerald-600' : 
                        release.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-600' : 
                        'bg-muted text-muted-foreground'
                      )}>
                        {release.status}
                      </span>
                      <span className="text-xs text-muted-foreground font-medium bg-muted px-2.5 py-1 rounded-full">{release.type}</span>
                    </div>
                    <h3 className="text-xl font-medium tracking-tight">{release.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">Release: {release.releaseDate}</p>
                  </div>
                </div>

                {/* Checklist */}
                <div className="p-8 flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                  <StatusItem label="Cover Art" status={release.coverArtApproved ? "done" : "pending"} />
                  <StatusItem label="Assets" status={release.assetsUploaded ? "done" : "pending"} />
                  <StatusItem label="Distribution" status={release.distributionStatus === "Live" ? "done" : release.distributionStatus === "Submitted" ? "progress" : "pending"} />
                  <StatusItem label="PR Pitch" status={release.marketingStatus.pr === "Secured" ? "done" : release.marketingStatus.pr === "Pitching" ? "progress" : "pending"} />
                </div>

                {/* Actions */}
                <div className="p-8 flex flex-col justify-center gap-3 border-l border-border bg-muted/10">
                  <Button variant="outline" className="rounded-xl border-border hover:bg-muted w-full">Manage</Button>
                  <Button variant="ghost" className="rounded-xl text-muted-foreground hover:text-foreground w-full">Details</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StatusItem({ label, status }: { label: string, status: "done" | "pending" | "progress" }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className={cn(
        "w-8 h-8 rounded-full mb-3 flex items-center justify-center",
        status === "done" ? "bg-emerald-500/10 text-emerald-500" : 
        status === "progress" ? "bg-blue-500/10 text-blue-500" : 
        "bg-muted text-muted-foreground"
      )}>
        {status === "done" && <CheckCircle className="w-4 h-4" />}
        {status === "progress" && <div className="w-2 h-2 rounded-full bg-current animate-pulse" />}
        {status === "pending" && <div className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />}
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

function VaultTab({ artist }: { artist: Artist }) {
  const documents = artist.documents || [
    { name: "Recording Agreement 2024", type: "Contract", date: "2024-01-15" },
    { name: "Split Sheet - Summer Vibes", type: "Legal", date: "2024-11-10" },
    { name: "ID Copy", type: "Personal", date: "2023-05-20" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-medium tracking-tight">Document Vault</h2>
        <Button variant="outline" className="rounded-full px-6 border-border hover:bg-muted">
          <Upload className="w-4 h-4 mr-2" /> Upload Document
        </Button>
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground font-medium text-xs border-b border-border">
            <tr>
              <th className="p-6 font-medium">Document Name</th>
              <th className="p-6 font-medium">Type</th>
              <th className="p-6 font-medium">Date Added</th>
              <th className="p-6 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {documents.map((doc, i) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                <td className="p-6 font-medium flex items-center gap-3 text-foreground">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                  {doc.name}
                </td>
                <td className="p-6 text-muted-foreground">
                  <span className="bg-muted px-2.5 py-1 rounded-full text-xs font-medium">{doc.type}</span>
                </td>
                <td className="p-6 text-muted-foreground text-sm">{doc.date}</td>
                <td className="p-6 text-right">
                  <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full hover:bg-muted">
                    <Download className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
