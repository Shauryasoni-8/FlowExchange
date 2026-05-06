import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import cors from "cors";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Route: Get latest rates
  app.get("/api/rates/latest", async (req, res) => {
    try {
      const { base = "USD" } = req.query;
      const response = await axios.get(`https://api.frankfurter.app/latest?from=${base}`);
      res.json(response.data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // API Route: Get historical rates
  app.get("/api/rates/historical", async (req, res) => {
    try {
      const { from, to, start, end } = req.query;
      if (!from || !to || !start || !end) {
        return res.status(400).json({ error: "Missing parameters" });
      }
      const response = await axios.get(`https://api.frankfurter.app/${start}..${end}?from=${from}&to=${to}`);
      res.json(response.data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // API Route: Get available currencies
  app.get("/api/currencies", async (req, res) => {
    try {
      const response = await axios.get("https://api.frankfurter.app/currencies");
      res.json(response.data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
