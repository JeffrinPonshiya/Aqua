import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaterUsageEntrySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all water usage entries
  app.get("/api/entries", async (req, res) => {
    try {
      const entries = await storage.getAllEntries();
      res.json(entries);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch entries" });
    }
  });

  // Get a specific entry by ID
  app.get("/api/entries/:id", async (req, res) => {
    try {
      const entry = await storage.getEntryById(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.json(entry);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch entry" });
    }
  });

  // Create a new water usage entry
  app.post("/api/entries", async (req, res) => {
    try {
      const validatedData = insertWaterUsageEntrySchema.parse(req.body);
      const newEntry = await storage.createEntry(validatedData);
      res.status(201).json(newEntry);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(400).json({ error: "Invalid entry data" });
      }
    }
  });

  // Update an existing entry
  app.put("/api/entries/:id", async (req, res) => {
    try {
      const validatedData = insertWaterUsageEntrySchema.partial().parse(req.body);
      const updatedEntry = await storage.updateEntry(req.params.id, validatedData);
      if (!updatedEntry) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.json(updatedEntry);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(400).json({ error: "Invalid entry data" });
      }
    }
  });

  // Delete an entry
  app.delete("/api/entries/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteEntry(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete entry" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
