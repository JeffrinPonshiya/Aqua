import { type WaterUsageEntry, type InsertWaterUsageEntry } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllEntries(): Promise<WaterUsageEntry[]>;
  getEntryById(id: string): Promise<WaterUsageEntry | undefined>;
  createEntry(entry: InsertWaterUsageEntry): Promise<WaterUsageEntry>;
  updateEntry(id: string, entry: Partial<InsertWaterUsageEntry>): Promise<WaterUsageEntry | undefined>;
  deleteEntry(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private entries: Map<string, WaterUsageEntry>;

  constructor() {
    this.entries = new Map();
  }

  async getAllEntries(): Promise<WaterUsageEntry[]> {
    return Array.from(this.entries.values()).sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  async getEntryById(id: string): Promise<WaterUsageEntry | undefined> {
    return this.entries.get(id);
  }

  async createEntry(insertEntry: InsertWaterUsageEntry): Promise<WaterUsageEntry> {
    const id = randomUUID();
    const entry: WaterUsageEntry = { ...insertEntry, id };
    this.entries.set(id, entry);
    return entry;
  }

  async updateEntry(id: string, updateData: Partial<InsertWaterUsageEntry>): Promise<WaterUsageEntry | undefined> {
    const existing = this.entries.get(id);
    if (!existing) return undefined;
    
    const updated: WaterUsageEntry = { ...existing, ...updateData };
    this.entries.set(id, updated);
    return updated;
  }

  async deleteEntry(id: string): Promise<boolean> {
    return this.entries.delete(id);
  }
}

export const storage = new MemStorage();
