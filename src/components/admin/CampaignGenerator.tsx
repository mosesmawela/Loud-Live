import { useState } from "react";
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Target, DollarSign, Calendar, Music, Download } from "lucide-react";
import { motion } from "motion/react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface CampaignStrategy {
  campaignName: string;
  slogan: string;
  phases: {
    name: string;
    duration: string;
    tactics: string[];
  }[];
  budgetBreakdown: {
    category: string;
    amount: string;
    percentage: string;
  }[];
}

export function CampaignGenerator() {
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<CampaignStrategy | null>(null);
  const [formData, setFormData] = useState({
    artistName: "",
    genre: "",
    budget: "",
    goals: "",
    timeline: ""
  });

  const generateCampaign = async () => {
    if (!formData.artistName || !formData.goals) return;
    
    setLoading(true);
    setStrategy(null);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `
        Generate a comprehensive music marketing campaign strategy for the South African market.
        
        Artist: ${formData.artistName}
        Genre: ${formData.genre}
        Budget: ${formData.budget} (ZAR)
        Goals: ${formData.goals}
        Timeline: ${formData.timeline}

        The strategy should be actionable, creative, and tailored to the specific genre and budget within the South African context.
        Consider local platforms like Metro FM, YFM, Ukhozi FM, Channel O, MTV Base, and local digital trends (TikTok SA, Twitter/X SA).
        Include specific tactics for key South African cities (JHB, CPT, DBN) if relevant.
      `;

      const responseSchema: Schema = {
        type: Type.OBJECT,
        properties: {
          campaignName: { type: Type.STRING, description: "A catchy name for the campaign" },
          slogan: { type: Type.STRING, description: "A short, punchy slogan" },
          phases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Phase name (e.g., Tease, Launch)" },
                duration: { type: Type.STRING, description: "Duration of this phase" },
                tactics: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "List of specific actionable tactics"
                }
              }
            }
          },
          budgetBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING, description: "Expense category (e.g., Ads, Content)" },
                amount: { type: Type.STRING, description: "Estimated amount" },
                percentage: { type: Type.STRING, description: "Percentage of total budget" }
              }
            }
          }
        }
      };

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        setStrategy(data);
      }
    } catch (error) {
      console.error("Failed to generate campaign:", error);
      // Handle error (show toast, etc.)
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => {
    if (!strategy) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text("LOUD LIVE // CAMPAIGN STRATEGY", 14, 22);
    
    doc.setFontSize(16);
    doc.text(strategy.campaignName, 14, 32);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`"${strategy.slogan}"`, 14, 40);
    
    doc.setTextColor(0);
    doc.text(`Artist: ${formData.artistName}`, 14, 50);
    doc.text(`Budget: ${formData.budget}`, 14, 56);
    doc.text(`Timeline: ${formData.timeline}`, 14, 62);

    // Budget Table
    doc.text("Budget Breakdown", 14, 75);
    autoTable(doc, {
      startY: 80,
      head: [['Category', 'Amount', '%']],
      body: strategy.budgetBreakdown.map(item => [item.category, item.amount, item.percentage]),
    });

    // Phases
    let yPos = (doc as any).lastAutoTable.finalY + 15;
    
    strategy.phases.forEach((phase) => {
      // Check if we need a new page
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(14);
      doc.text(`${phase.name} (${phase.duration})`, 14, yPos);
      yPos += 8;
      
      doc.setFontSize(10);
      phase.tactics.forEach(tactic => {
        doc.text(`• ${tactic}`, 20, yPos);
        yPos += 6;
      });
      yPos += 10;
    });

    doc.save(`${formData.artistName}_Campaign_Strategy.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col md:flex-row gap-8">
      {/* Input Form */}
      <div className="w-full md:w-1/3 space-y-6 overflow-y-auto pr-2">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            Strategy Engine
          </h2>
          <p className="text-muted-foreground font-mono text-xs">AI-POWERED CAMPAIGN GENERATOR</p>
        </div>

        <div className="space-y-4 bg-card p-6 border-2 border-border shadow-[4px_4px_0px_0px_var(--color-foreground)]">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase">Artist Name</label>
            <Input 
              placeholder="e.g. Kamo Mphela" 
              value={formData.artistName}
              onChange={e => setFormData({...formData, artistName: e.target.value})}
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase">Genre / Style</label>
            <div className="relative">
              <Music className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="e.g. Amapiano, Afro Tech" 
                value={formData.genre}
                onChange={e => setFormData({...formData, genre: e.target.value})}
                className="pl-9 bg-background border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase">Budget (ZAR)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="e.g. R 50,000" 
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
                className="pl-9 bg-background border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase">Timeline</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="e.g. 4 Weeks" 
                value={formData.timeline}
                onChange={e => setFormData({...formData, timeline: e.target.value})}
                className="pl-9 bg-background border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase">Campaign Goals</label>
            <div className="relative">
              <Target className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea 
                placeholder="e.g. 100k streams on Spotify, Viral TikTok challenge, Radio play on Metro FM" 
                value={formData.goals}
                onChange={(e: any) => setFormData({...formData, goals: e.target.value})}
                className="pl-9 bg-background border-border min-h-[100px]"
              />
            </div>
          </div>

          <Button 
            onClick={generateCampaign} 
            disabled={loading || !formData.artistName}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase h-12"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Strategy...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" /> Generate Campaign
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Output Display */}
      <div className="flex-1 h-full overflow-y-auto bg-background border-2 border-border p-8 relative min-h-[500px]">
        {!strategy ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground opacity-50">
            <Target className="w-24 h-24 mb-4 stroke-1" />
            <p className="font-mono uppercase text-sm">Awaiting Input Parameters...</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="border-b-2 border-accent pb-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">{strategy.campaignName}</h1>
                  <p className="text-xl text-accent font-mono uppercase">"{strategy.slogan}"</p>
                </div>
                <Button variant="outline" className="border-border hover:bg-card" onClick={exportPDF}>
                  <Download className="mr-2 h-4 w-4" /> Export PDF
                </Button>
              </div>
            </div>

            {/* Budget Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {strategy.budgetBreakdown.map((item, i) => (
                <Card key={i} className="bg-card border border-border">
                  <CardContent className="p-4">
                    <div className="text-xs text-muted-foreground uppercase mb-1">{item.category}</div>
                    <div className="text-2xl font-black">{item.amount}</div>
                    <div className="text-xs font-mono text-accent">{item.percentage} of Budget</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Phases Timeline */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold uppercase border-l-4 border-accent pl-4">Execution Timeline</h3>
              <div className="space-y-8 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-0.5 before:bg-border">
                {strategy.phases.map((phase, i) => (
                  <div key={i} className="relative pl-12">
                    <div className="absolute left-[11px] top-1 w-3 h-3 bg-accent rounded-full border-2 border-background z-10" />
                    <div className="bg-card border border-border p-6 shadow-sm">
                      <div className="flex justify-between items-center mb-4 border-b border-border pb-2">
                        <h4 className="font-black uppercase text-lg">{phase.name}</h4>
                        <span className="text-xs font-mono bg-accent/10 text-accent px-2 py-1 rounded">{phase.duration}</span>
                      </div>
                      <ul className="space-y-2">
                        {phase.tactics.map((tactic, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-accent mt-1">›</span>
                            {tactic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
