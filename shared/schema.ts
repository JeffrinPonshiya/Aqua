import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const waterUsageEntries = pgTable("water_usage_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  location: text("location").notNull(),
  volume: integer("volume").notNull(),
});

export const insertWaterUsageEntrySchema = createInsertSchema(waterUsageEntries).omit({
  id: true,
});

export type InsertWaterUsageEntry = z.infer<typeof insertWaterUsageEntrySchema>;
export type WaterUsageEntry = typeof waterUsageEntries.$inferSelect;
