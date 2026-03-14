import { Router, Express } from 'express';
import db from '../db/setup';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function registerRoutes(app: Express) {
  const router = Router();

  // --- AUTH ---
  router.post("/auth/login", (req, res) => {
    const { email, password } = req.body;
    try {
      const user = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, password) as any;
      if (user) {
        // In a real app, sign a JWT here
        res.json({ token: "mock-jwt-token-123", user: { id: user.id, name: user.name, role: user.role } });
      } else {
        res.status(401).json({ error: "Invalid credentials" });
      }
    } catch (err) {
      console.error("Auth Error:", err);
      res.status(500).json({ error: "Authentication failed" });
    }
  });

  // --- ARTIST SUBMISSIONS ---
  router.post("/submissions/artist", async (req, res) => {
    const { name, realName, email, phone, location, genre, links, demoUrl, goals } = req.body;
    
    try {
      // 1. AI Analysis
      let aiScore = 5;
      let brandSummary = "Pending analysis";
      
      if (process.env.GEMINI_API_KEY) {
        try {
          const prompt = `
            Analyze this artist submission for Loud Live Ent.
            Name: ${name} (${realName})
            Genre: ${genre}
            Location: ${location}
            Goals: ${goals}
            
            Provide a JSON response with:
            1. score (1-10 float) based on commercial viability.
            2. summary (2 sentences) on their brand potential.
          `;
          
          const result = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: { responseMimeType: "application/json" }
          });
          
          if (result.text) {
            const aiResponse = JSON.parse(result.text);
            aiScore = aiResponse.score || 5;
            brandSummary = aiResponse.summary || "Analysis failed";
          }
        } catch (e) {
          console.error("AI Error:", e);
        }
      } else {
        console.warn("GEMINI_API_KEY not found, skipping AI analysis");
      }

      // 2. Save to Submissions Table
      const stmt = db.prepare(`
        INSERT INTO artist_submissions (artist_name, real_name, email, phone, location, genre, links, demo_url, career_goals, ai_score, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
      `);
      const info = stmt.run(name, realName, email, phone, location, genre, JSON.stringify(links), demoUrl, goals, aiScore);
      
      // 3. Add to Pipeline (Artists Table)
      const pipelineStmt = db.prepare(`
        INSERT INTO artists (name, genre, location, stage, commercial_score, brand_summary, email, phone)
        VALUES (?, ?, ?, 'New Submission', ?, ?, ?, ?)
      `);
      pipelineStmt.run(name, genre, location, aiScore, brandSummary, email, phone);

      // 4. Send Email (Mock)
      console.log(`[EMAIL] Sending confirmation to ${email}`);

      res.json({ success: true, id: info.lastInsertRowid, aiScore, brandSummary });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Submission failed" });
    }
  });

  // --- RELEASE SUBMISSIONS ---
  router.post("/submissions/release", (req, res) => {
    const { artistName, title, type, genre, date, distributor, budget, needs } = req.body;
    
    try {
      const readinessScore = Math.floor(Math.random() * 40) + 60; // Mock score 60-100
      
      // Find artist ID if exists
      const artist = db.prepare('SELECT id FROM artists WHERE name = ?').get(artistName);
      const artistId = artist ? artist.id : null;

      const stmt = db.prepare(`
        INSERT INTO releases (artist_id, title, type, genre, release_date, distributor, marketing_budget, campaign_readiness_score)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      const info = stmt.run(artistId, title, type, genre, date, distributor, budget, readinessScore);
      res.json({ success: true, id: info.lastInsertRowid, readinessScore });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Failed to save release" });
    }
  });

  // --- ADMIN: PIPELINE ---
  router.get("/admin/artists", (req, res) => {
    const artists = db.prepare('SELECT * FROM artists ORDER BY created_at DESC').all();
    res.json(artists);
  });

  router.get("/admin/submissions", (req, res) => {
    const submissions = db.prepare('SELECT * FROM artist_submissions ORDER BY created_at DESC').all();
    res.json(submissions);
  });

  router.put("/admin/artists/:id/stage", (req, res) => {
    const { stage } = req.body;
    const { id } = req.params;
    db.prepare('UPDATE artists SET stage = ? WHERE id = ?').run(stage, id);
    res.json({ success: true });
  });

  // --- ADMIN: STATS ---
  router.get("/admin/stats", (req, res) => {
    const totalArtists = db.prepare('SELECT count(*) as count FROM artists').get().count;
    const totalReleases = db.prepare('SELECT count(*) as count FROM releases').get().count;
    const totalCampaigns = db.prepare('SELECT count(*) as count FROM booking_campaigns').get().count;
    const revenue = 154200; // Mock revenue
    
    // Mock monthly growth
    const growth = [
      { name: 'Jan', submissions: 12 },
      { name: 'Feb', submissions: 19 },
      { name: 'Mar', submissions: 15 },
      { name: 'Apr', submissions: 25 },
      { name: 'May', submissions: 32 },
      { name: 'Jun', submissions: 45 },
    ];

    res.json({ totalArtists, totalReleases, totalCampaigns, revenue, growth });
  });

  // --- BOOKING AGENT ---
  router.get("/promoters", (req, res) => {
    const promoters = db.prepare('SELECT * FROM promoters ORDER BY priority DESC').all();
    res.json(promoters);
  });

  router.post("/booking/launch", (req, res) => {
    const { campaignName, artistId, region, type, priority } = req.body;
    
    const stmt = db.prepare(`
      INSERT INTO booking_campaigns (name, artist_id, region_target, type, status)
      VALUES (?, ?, ?, ?, 'Active')
    `);
    const info = stmt.run(campaignName, artistId, region, type);

    // Mock n8n trigger
    console.log(`[N8N] Triggering booking workflow for campaign ${info.lastInsertRowid}`);
    
    res.json({ success: true, campaignId: info.lastInsertRowid });
  });

  app.use('/api', router);
}
