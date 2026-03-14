import express from "express";
import { createServer as createViteServer } from "vite";
import { setupDatabase } from "./src/db/setup";
import { registerRoutes } from "./src/api/routes";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Database
  try {
    console.log("Initializing database...");
    setupDatabase();
    console.log("Database initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  }

  // Middleware to parse JSON
  app.use(express.json());

  // Register API Routes
  registerRoutes(app);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving (placeholder for now)
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
