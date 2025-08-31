import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const EXTERNAL_API_BASE = 'https://employee-repo.onrender.com/employee-management';

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Employee registration service is running" });
  });

  // Proxy endpoint for employee registration
  app.post("/api/register", async (req, res) => {
    try {
      console.log('Proxying registration request:', req.body);
      
      const response = await fetch(`${EXTERNAL_API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(req.body),
      });

      const responseText = await response.text();
      console.log('External API response status:', response.status);
      console.log('External API response:', responseText);

      if (!response.ok) {
        return res.status(response.status).json({ 
          error: 'Registration failed', 
          details: responseText 
        });
      }

      // Try to parse as JSON, fallback to text response
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        result = { message: responseText };
      }

      res.json(result);
    } catch (error) {
      console.error('Proxy registration error:', error);
      res.status(500).json({ 
        error: 'Service temporarily unavailable', 
        details: 'Unable to connect to external registration service' 
      });
    }
  });

  // Proxy endpoint for OTP verification
  app.post("/api/verify-otp", async (req, res) => {
    try {
      const { otp, email, name, phoneNumber } = req.body;
      const url = `${EXTERNAL_API_BASE}/authenticate-otp?otp=${encodeURIComponent(otp)}&email=${encodeURIComponent(email)}`;
      
      console.log('Proxying OTP verification:', { otp, email, name, phoneNumber });
      console.log('Request URL:', url);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          phoneNumber,
        }),
      });

      const responseText = await response.text();
      console.log('OTP External API response status:', response.status);
      console.log('OTP External API response:', responseText);

      if (!response.ok) {
        return res.status(response.status).json({ 
          error: 'OTP verification failed', 
          details: responseText 
        });
      }

      // Try to parse as JSON, fallback to text response
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        result = { message: responseText };
      }

      res.json(result);
    } catch (error) {
      console.error('Proxy OTP verification error:', error);
      res.status(500).json({ 
        error: 'Service temporarily unavailable', 
        details: 'Unable to connect to external verification service' 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
