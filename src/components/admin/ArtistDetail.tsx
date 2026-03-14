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
      <div className="border-b-2 border-border p-6 bg-card flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="hover:bg-accent/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight">{artist.name}</h1>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mt-1">
              <span className="bg-accent/10 text-accent px-2 py-0.5 rounded uppercase font-bold border border-accent/20">
                {artist.stage}
              </span>
              <span>•</span>
              <span>{artist.city}</span>
              <span>•</span>
              <span>{artist.genre}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border hover:bg-card">
            <Share2 className="w-4 h-4 mr-2" /> Share Profile
          </Button>
          <Button className="bg-accent text-accent-foreground font-bold hover:bg-accent/90">
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b-2 border-border bg-background px-6 flex gap-1 overflow-x-auto shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors
              ${activeTab === tab.id 
                ? "border-accent text-accent bg-accent/5" 
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-card"}
            `}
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
            className="h-full"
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
        <Card className="border-2 border-border shadow-[4px_4px_0px_0px_var(--color-foreground)]">
          <CardHeader className="border-b border-border bg-card/50">
            <CardTitle className="uppercase flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Artist Development Tracker
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-8 relative">
              {/* Progress Line */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border z-0" />
              
              {DEVELOPMENT_STAGES.map((stage, index) => {
                const isCompleted = index <= currentStageIndex;
                const isCurrent = index === currentStageIndex;
                
                return (
                  <div key={stage} className="relative pl-12 z-10">
                    <div 
                      className={`
                        absolute left-[10px] top-1 w-4 h-4 rounded-full border-2 
                        ${isCompleted ? "bg-accent border-accent" : "bg-background border-border"}
                        ${isCurrent ? "ring-4 ring-accent/20" : ""}
                      `} 
                    />
                    <div className={`
                      p-4 border border-border bg-card transition-all
                      ${isCurrent ? "border-accent shadow-md" : "opacity-70"}
                    `}>
                      <h4 className="font-bold uppercase text-sm mb-1 flex justify-between">
                        {stage}
                        {isCompleted && <CheckCircle className="w-4 h-4 text-accent" />}
                      </h4>
                      {isCurrent && (
                        <p className="text-xs text-muted-foreground mt-2">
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
        <div className="grid grid-cols-2 gap-4">
          <Card className="border border-border bg-card">
            <CardContent className="p-6">
              <div className="text-xs text-muted-foreground uppercase mb-2">Brand Lane</div>
              <div className="text-xl font-black uppercase">{artist.brand_snapshot.lane}</div>
            </CardContent>
          </Card>
          <Card className="border border-border bg-card">
            <CardContent className="p-6">
              <div className="text-xs text-muted-foreground uppercase mb-2">Target Audience</div>
              <div className="text-xl font-black uppercase">{artist.brand_snapshot.audience}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Column: Quick Stats */}
      <div className="space-y-6">
        <div className="bg-accent text-accent-foreground p-6 border-2 border-foreground">
          <h3 className="font-black uppercase text-lg mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Button variant="secondary" className="w-full justify-start bg-background/20 hover:bg-background/30 border-none text-accent-foreground">
              <Mic2 className="w-4 h-4 mr-2" /> Add A&R Note
            </Button>
            <Button variant="secondary" className="w-full justify-start bg-background/20 hover:bg-background/30 border-none text-accent-foreground">
              <Calendar className="w-4 h-4 mr-2" /> Schedule Release
            </Button>
            <Button variant="secondary" className="w-full justify-start bg-background/20 hover:bg-background/30 border-none text-accent-foreground">
              <FileText className="w-4 h-4 mr-2" /> Generate Contract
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border border-border">
          <CardContent className="p-6">
            <div className="text-xs text-muted-foreground uppercase mb-1">Streaming (Monthly)</div>
            <div className="text-2xl font-black">R {revenue.streaming.toLocaleString()}</div>
            <div className="text-xs text-green-500 font-mono flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" /> +12%
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border border-border">
          <CardContent className="p-6">
            <div className="text-xs text-muted-foreground uppercase mb-1">YouTube Revenue</div>
            <div className="text-2xl font-black">R {revenue.youtube.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border border-border">
          <CardContent className="p-6">
            <div className="text-xs text-muted-foreground uppercase mb-1">Live Performance</div>
            <div className="text-2xl font-black">R {revenue.performance.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-accent text-accent-foreground border border-foreground">
          <CardContent className="p-6">
            <div className="text-xs opacity-80 uppercase mb-1">Campaign ROI</div>
            <div className="text-2xl font-black">{revenue.campaignRoi}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border-2 border-border">
          <CardHeader>
            <CardTitle className="uppercase">Revenue History</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue.history}>
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)' }}
                  itemStyle={{ color: 'var(--color-foreground)' }}
                />
                <Bar dataKey="amount" fill="var(--color-accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Rights Tracker */}
        <Card className="border-2 border-border">
          <CardHeader>
            <CardTitle className="uppercase flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-accent" />
              Rights Tracker
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Master Owner</span>
                <span className="font-bold">{rights.masterOwner}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Publishing</span>
                <span className="font-bold">{rights.publishingOwner}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Distributor</span>
                <span className="font-bold">{rights.distributor}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase mb-3">Splits Breakdown</h4>
              <div className="space-y-2">
                {rights.splits.map((split, i) => (
                  <div key={i} className="flex items-center justify-between bg-card p-2 border border-border">
                    <div>
                      <div className="font-bold text-sm">{split.holder}</div>
                      <div className="text-xs text-muted-foreground">{split.role}</div>
                    </div>
                    <div className="font-mono font-bold text-accent">{split.percentage}%</div>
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black uppercase">Release Command Center</h2>
        <Button className="bg-accent text-accent-foreground font-bold">
          <Upload className="w-4 h-4 mr-2" /> New Release
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {releases.map((release) => (
          <Card key={release.id} className="border-2 border-border hover:border-accent transition-colors group">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                {/* Release Info */}
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-muted border border-border flex items-center justify-center">
                    <Music className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase border ${
                        release.status === 'Live' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                        release.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
                        'bg-muted text-muted-foreground border-border'
                      }`}>
                        {release.status}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">{release.type}</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase">{release.title}</h3>
                    <p className="text-sm font-mono text-muted-foreground mt-1">Release: {release.releaseDate}</p>
                  </div>
                </div>

                {/* Checklist */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                  <StatusItem label="Cover Art" status={release.coverArtApproved ? "done" : "pending"} />
                  <StatusItem label="Assets" status={release.assetsUploaded ? "done" : "pending"} />
                  <StatusItem label="Distribution" status={release.distributionStatus === "Live" ? "done" : release.distributionStatus === "Submitted" ? "progress" : "pending"} />
                  <StatusItem label="PR Pitch" status={release.marketingStatus.pr === "Secured" ? "done" : release.marketingStatus.pr === "Pitching" ? "progress" : "pending"} />
                </div>

                {/* Actions */}
                <div className="flex flex-col justify-center gap-2">
                  <Button variant="outline" size="sm" className="border-border">Manage</Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground">Details</Button>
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
      <div className={`w-3 h-3 rounded-full mb-2 ${
        status === "done" ? "bg-green-500" : 
        status === "progress" ? "bg-yellow-500 animate-pulse" : 
        "bg-muted"
      }`} />
      <span className="text-[10px] font-bold uppercase text-muted-foreground">{label}</span>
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black uppercase">Document Vault</h2>
        <Button variant="outline" className="border-border">
          <Upload className="w-4 h-4 mr-2" /> Upload Document
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground font-mono uppercase text-xs">
            <tr>
              <th className="p-4">Document Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Date Added</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {documents.map((doc, i) => (
              <tr key={i} className="hover:bg-accent/5 transition-colors">
                <td className="p-4 font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  {doc.name}
                </td>
                <td className="p-4 text-muted-foreground">{doc.type}</td>
                <td className="p-4 font-mono text-xs">{doc.date}</td>
                <td className="p-4 text-right">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Download className="w-4 h-4" />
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
