import type { WaterUsageEntry } from "@shared/schema";
import { format, subDays, startOfDay, endOfDay, isWithinInterval, parseISO } from "date-fns";

export function calculateDailyData(entries: WaterUsageEntry[], days: number = 7) {
  const dailyMap = new Map<string, number>();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = format(subDays(new Date(), i), "yyyy-MM-dd");
    dailyMap.set(date, 0);
  }

  entries.forEach(entry => {
    const entryDate = entry.date;
    if (dailyMap.has(entryDate)) {
      dailyMap.set(entryDate, dailyMap.get(entryDate)! + entry.volume);
    }
  });

  return Array.from(dailyMap.entries()).map(([date, usage]) => ({
    name: format(parseISO(date), "EEE"),
    usage,
  }));
}

export function calculateWeeklyData(entries: WaterUsageEntry[], weeks: number = 4) {
  const weeklyTotals: number[] = new Array(weeks).fill(0);
  const now = new Date();

  entries.forEach(entry => {
    const entryDate = parseISO(entry.date);
    const daysAgo = Math.floor((now.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    const weekIndex = Math.floor(daysAgo / 7);
    
    if (weekIndex >= 0 && weekIndex < weeks) {
      weeklyTotals[weeks - 1 - weekIndex] += entry.volume;
    }
  });

  return weeklyTotals.map((usage, index) => ({
    name: `Week ${index + 1}`,
    usage,
  }));
}

export function calculateMonthlyData(entries: WaterUsageEntry[], months: number = 6) {
  const monthlyMap = new Map<string, number>();
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const key = format(date, "MMM");
    monthlyMap.set(key, 0);
  }

  entries.forEach(entry => {
    const entryDate = parseISO(entry.date);
    const monthKey = format(entryDate, "MMM");
    if (monthlyMap.has(monthKey)) {
      monthlyMap.set(monthKey, monthlyMap.get(monthKey)! + entry.volume);
    }
  });

  return Array.from(monthlyMap.entries()).map(([name, usage]) => ({
    name,
    usage,
  }));
}

export function getTodayUsage(entries: WaterUsageEntry[]): number {
  const today = format(new Date(), "yyyy-MM-dd");
  return entries
    .filter(entry => entry.date === today)
    .reduce((sum, entry) => sum + entry.volume, 0);
}

export function getWeeklyAverage(entries: WaterUsageEntry[]): number {
  const sevenDaysAgo = subDays(new Date(), 7);
  const recentEntries = entries.filter(entry => {
    const entryDate = parseISO(entry.date);
    return entryDate >= sevenDaysAgo;
  });
  
  const total = recentEntries.reduce((sum, entry) => sum + entry.volume, 0);
  return Math.round(total / 7);
}

export function getMonthlyTotal(entries: WaterUsageEntry[]): number {
  const thirtyDaysAgo = subDays(new Date(), 30);
  return entries
    .filter(entry => {
      const entryDate = parseISO(entry.date);
      return entryDate >= thirtyDaysAgo;
    })
    .reduce((sum, entry) => sum + entry.volume, 0);
}

export interface HighUsageDay {
  date: string;
  total: number;
  entries: WaterUsageEntry[];
}

export function getHighUsageDays(entries: WaterUsageEntry[], threshold: number = 1500): HighUsageDay[] {
  const dailyTotals = new Map<string, { total: number; entries: WaterUsageEntry[] }>();
  
  entries.forEach(entry => {
    if (!dailyTotals.has(entry.date)) {
      dailyTotals.set(entry.date, { total: 0, entries: [] });
    }
    const dayData = dailyTotals.get(entry.date)!;
    dayData.total += entry.volume;
    dayData.entries.push(entry);
  });

  const highUsageDays: HighUsageDay[] = [];
  dailyTotals.forEach((data, date) => {
    if (data.total > threshold) {
      highUsageDays.push({
        date,
        total: data.total,
        entries: data.entries,
      });
    }
  });

  return highUsageDays.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
