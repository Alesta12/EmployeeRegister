import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Employee routes for local storage (if needed for future features)
  
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Employee registration service is running" });
  });

  // Note: The actual registration and OTP verification are handled by external API
  // These routes are kept minimal as the frontend directly calls the external service

  const httpServer = createServer(app);

  return httpServer;
}
