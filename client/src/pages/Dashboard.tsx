import { Droplets, TrendingDown, Calendar, Lightbulb } from "lucide-react";
import MetricCard from "@/components/MetricCard";
import UsageChart from "@/components/UsageChart";
import ConservationTip from "@/components/ConservationTip";
import AlertBanner from "@/components/AlertBanner";
import UsageEntryForm from "@/components/UsageEntryForm";
import ReportsSection from "@/components/ReportsSection";
import ThemeToggle from "@/components/ThemeToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wrench, Sprout, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Water_conservation_technology_illustration_570c9732.png";
import { useQuery } from "@tanstack/react-query";
import type { WaterUsageEntry } from "@shared/schema";
import { 
  calculateDailyData, 
  calculateWeeklyData, 
  calculateMonthlyData,
  getTodayUsage,
  getWeeklyAverage,
  getMonthlyTotal,
  getHighUsageDays
} from "@/lib/dataUtils";
import { format, parseISO } from "date-fns";

export default function Dashboard() {
  const { data: entries = [], isLoading } = useQuery<WaterUsageEntry[]>({
    queryKey: ["/api/entries"],
  });

  const dailyData = calculateDailyData(entries, 7);
  const weeklyData = calculateWeeklyData(entries, 4);
  const monthlyData = calculateMonthlyData(entries, 6);

  const todayUsage = getTodayUsage(entries);
  const weeklyAverage = getWeeklyAverage(entries);
  const monthlyTotal = getMonthlyTotal(entries);
  const highUsageDays = getHighUsageDays(entries, 1500);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Droplets className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Droplets className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold">AquaTrack</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div 
        className="relative h-[300px] md:h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Water Conservation Dashboard
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            Monitor usage, track trends, and make a positive impact on water conservation
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {highUsageDays.length > 0 && (
          <div className="space-y-4">
            {highUsageDays.slice(0, 1).map((day) => (
              <AlertBanner
                key={day.date}
                type="critical"
                message={`High water usage detected on ${format(parseISO(day.date), "MMM dd")} - ${day.total.toLocaleString()} liters (${day.entries.length} ${day.entries.length === 1 ? 'entry' : 'entries'})`}
                date={format(parseISO(day.date), "PPP")}
              />
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Today's Usage"
            value={todayUsage.toLocaleString()}
            unit="liters"
            icon={Droplets}
          />
          <MetricCard
            title="Weekly Average"
            value={weeklyAverage.toLocaleString()}
            unit="liters"
            icon={TrendingDown}
          />
          <MetricCard
            title="Monthly Total"
            value={monthlyTotal.toLocaleString()}
            unit="liters"
            icon={Calendar}
          />
          <MetricCard
            title="Total Entries"
            value={entries.length.toString()}
            unit="logged"
            icon={Lightbulb}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs defaultValue="daily" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-4">
                <TabsTrigger value="daily" data-testid="tab-daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly" data-testid="tab-weekly-chart">Weekly</TabsTrigger>
                <TabsTrigger value="monthly" data-testid="tab-monthly-chart">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="daily">
                <UsageChart title="Daily Usage Trend" data={dailyData} type="line" />
              </TabsContent>
              <TabsContent value="weekly">
                <UsageChart title="Weekly Comparison" data={weeklyData} type="bar" />
              </TabsContent>
              <TabsContent value="monthly">
                <UsageChart title="Monthly Overview" data={monthlyData} type="bar" />
              </TabsContent>
            </Tabs>
          </div>

          <div>
            <UsageEntryForm />
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-4">Conservation Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ConservationTip
              title="Fix Leaky Faucets"
              description="A dripping faucet can waste up to 15 liters per day. Check all faucets and repair any leaks immediately."
              impact="high"
              category="Indoor"
              icon={Wrench}
            />
            <ConservationTip
              title="Install Low-Flow Showerheads"
              description="Reduce shower water usage by up to 50% while maintaining good pressure and comfort."
              impact="high"
              category="Indoor"
              icon={Droplets}
            />
            <ConservationTip
              title="Water Plants Early Morning"
              description="Water outdoor plants in the early morning to reduce evaporation and ensure better absorption."
              impact="medium"
              category="Outdoor"
              icon={Sprout}
            />
            <ConservationTip
              title="Collect Rainwater"
              description="Install rain barrels to collect water for outdoor use, reducing reliance on treated water."
              impact="high"
              category="Outdoor"
              icon={Droplets}
            />
            <ConservationTip
              title="Use Dishwasher Efficiently"
              description="Run dishwasher only when full and use eco mode to save both water and energy."
              impact="medium"
              category="Indoor"
              icon={Clock}
            />
            <ConservationTip
              title="Check Toilet for Leaks"
              description="A leaking toilet can waste hundreds of liters per day. Add food coloring to the tank to check for leaks."
              impact="high"
              category="Indoor"
              icon={Wrench}
            />
          </div>
        </div>

        <div>
          <ReportsSection />
        </div>
      </main>

      <footer className="border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
          <p className="text-sm text-muted-foreground text-center">
            AquaTrack - Promoting Water Conservation for a Sustainable Future
          </p>
        </div>
      </footer>
    </div>
  );
}
