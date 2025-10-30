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

const dailyData = [
  { name: 'Mon', usage: 1200 },
  { name: 'Tue', usage: 1350 },
  { name: 'Wed', usage: 980 },
  { name: 'Thu', usage: 1100 },
  { name: 'Fri', usage: 1450 },
  { name: 'Sat', usage: 1600 },
  { name: 'Sun', usage: 1247 },
];

const weeklyData = [
  { name: 'Week 1', usage: 8500 },
  { name: 'Week 2', usage: 7800 },
  { name: 'Week 3', usage: 9200 },
  { name: 'Week 4', usage: 8653 },
];

const monthlyData = [
  { name: 'Jan', usage: 32000 },
  { name: 'Feb', usage: 29500 },
  { name: 'Mar', usage: 31200 },
  { name: 'Apr', usage: 28900 },
  { name: 'May', usage: 33500 },
  { name: 'Jun', usage: 35240 },
];

export default function Dashboard() {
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
        <div className="space-y-4">
          <AlertBanner
            type="critical"
            message="High water usage detected on Oct 28 - 2,450 liters (67% above average)"
            date="2 days ago"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Today's Usage"
            value="1,247"
            unit="liters"
            icon={Droplets}
            trend={{ value: "15%", isPositive: true }}
          />
          <MetricCard
            title="Weekly Average"
            value="8,653"
            unit="liters"
            icon={TrendingDown}
            trend={{ value: "8%", isPositive: true }}
          />
          <MetricCard
            title="Monthly Total"
            value="35,240"
            unit="liters"
            icon={Calendar}
            trend={{ value: "3%", isPositive: false }}
          />
          <MetricCard
            title="Water Saved"
            value="1,200"
            unit="liters"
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
