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
    <div className="max-w-7xl mx-auto h-full flex flex-col lg:flex-row gap-8">
      {/* Input Form */}
      <div className="w-full lg:w-1/3 space-y-8 overflow-y-auto pr-4 pb-8">
        <div>
          <h2 className="text-3xl font-medium tracking-tight flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-muted-foreground" />
            Strategy Engine
          </h2>
          <p className="text-muted-foreground text-sm mt-2">AI-Powered Campaign Generator</p>
        </div>

        <div className="space-y-6 bg-card p-8 rounded-3xl border border-border shadow-sm">
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Artist Name</label>
            <Input 
              placeholder="e.g. Kamo Mphela" 
              value={formData.artistName}
              onChange={e => setFormData({...formData, artistName: e.target.value})}
              className="bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Genre / Style</label>
            <div className="relative">
              <Music className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="e.g. Amapiano, Afro Tech" 
                value={formData.genre}
                onChange={e => setFormData({...formData, genre: e.target.value})}
                className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Budget (ZAR)</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="e.g. R 50,000" 
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
                className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Timeline</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="e.g. 4 Weeks" 
                value={formData.timeline}
                onChange={e => setFormData({...formData, timeline: e.target.value})}
                className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl h-12 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Campaign Goals</label>
            <div className="relative">
              <Target className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
              <Textarea 
                placeholder="e.g. 100k streams on Spotify, Viral TikTok challenge, Radio play on Metro FM" 
                value={formData.goals}
                onChange={(e: any) => setFormData({...formData, goals: e.target.value})}
                className="pl-12 bg-muted/50 border-transparent focus:border-foreground focus:bg-background rounded-xl min-h-[120px] resize-none pt-4 transition-all"
              />
            </div>
          </div>

          <Button 
            onClick={generateCampaign} 
            disabled={loading || !formData.artistName}
            className="w-full bg-foreground text-background hover:bg-foreground/90 font-medium rounded-xl h-14 shadow-sm transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Strategy...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" /> Generate Campaign
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Output Display */}
      <div className="flex-1 h-full overflow-y-auto bg-card rounded-3xl border border-border p-8 md:p-12 relative min-h-[600px] shadow-sm">
        {!strategy ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground opacity-60">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <Target className="w-10 h-10" />
            </div>
            <p className="font-medium text-lg">Awaiting Input Parameters...</p>
            <p className="text-sm mt-2 opacity-70">Fill out the form to generate a strategy.</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="border-b border-border pb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-3">{strategy.campaignName}</h1>
                  <p className="text-xl text-muted-foreground italic">"{strategy.slogan}"</p>
                </div>
                <Button variant="outline" className="rounded-full border-border hover:bg-muted px-6 h-12" onClick={exportPDF}>
                  <Download className="mr-2 h-4 w-4" /> Export PDF
                </Button>
              </div>
            </div>

            {/* Budget Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {strategy.budgetBreakdown.map((item, i) => (
                <Card key={i} className="bg-muted/30 border border-border/50 rounded-2xl shadow-none">
                  <CardContent className="p-6">
                    <div className="text-sm text-muted-foreground font-medium mb-2">{item.category}</div>
                    <div className="text-3xl font-medium tracking-tight mb-1">{item.amount}</div>
                    <div className="text-sm font-medium text-emerald-500">{item.percentage} of Budget</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Phases Timeline */}
            <div className="space-y-8">
              <h3 className="text-2xl font-medium tracking-tight flex items-center gap-3">
                <div className="w-1.5 h-6 bg-foreground rounded-full" />
                Execution Timeline
              </h3>
              <div className="space-y-10 relative before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-border">
                {strategy.phases.map((phase, i) => (
                  <div key={i} className="relative pl-12">
                    <div className="absolute left-[11px] top-1.5 w-2.5 h-2.5 bg-foreground rounded-full ring-4 ring-background z-10" />
                    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4 border-b border-border pb-4">
                        <h4 className="font-medium text-xl">{phase.name}</h4>
                        <span className="text-sm font-medium bg-muted text-muted-foreground px-3 py-1.5 rounded-full inline-flex w-fit">{phase.duration}</span>
                      </div>
                      <ul className="space-y-4">
                        {phase.tactics.map((tactic, j) => (
                          <li key={j} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                            <span className="text-foreground mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground shrink-0" />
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
