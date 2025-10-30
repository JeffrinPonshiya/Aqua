import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, TrendingDown, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { WaterUsageEntry } from "@shared/schema";
import { subDays, parseISO } from "date-fns";

interface ReportData {
  period: string;
  total: number;
  average: number;
}

function calculateWeeklyReport(entries: WaterUsageEntry[]): ReportData {
  const sevenDaysAgo = subDays(new Date(), 7);
  const recentEntries = entries.filter(entry => {
    const entryDate = parseISO(entry.date);
    return entryDate >= sevenDaysAgo;
  });
  
  const total = recentEntries.reduce((sum, entry) => sum + entry.volume, 0);
  return {
    period: "Last 7 Days",
    total,
    average: Math.round(total / 7),
  };
}

function calculateMonthlyReport(entries: WaterUsageEntry[]): ReportData {
  const thirtyDaysAgo = subDays(new Date(), 30);
  const recentEntries = entries.filter(entry => {
    const entryDate = parseISO(entry.date);
    return entryDate >= thirtyDaysAgo;
  });
  
  const total = recentEntries.reduce((sum, entry) => sum + entry.volume, 0);
  return {
    period: "Last 30 Days",
    total,
    average: Math.round(total / 30),
  };
}

function ReportCard({ data }: { data: ReportData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{data.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">liters</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Daily Average</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{data.average.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">liters/day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Period</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{data.period}</div>
          </CardContent>
        </Card>
      </div>

      <Button className="w-full md:w-auto" data-testid="button-export-report">
        <Download className="h-4 w-4 mr-2" />
        Export Report
      </Button>
    </div>
  );
}

export default function ReportsSection() {
  const { data: entries = [] } = useQuery<WaterUsageEntry[]>({
    queryKey: ["/api/entries"],
  });

  const weeklyReport = calculateWeeklyReport(entries);
  const monthlyReport = calculateMonthlyReport(entries);

  return (
    <Card data-testid="section-reports">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Usage Reports</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="weekly">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="weekly" data-testid="tab-weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" data-testid="tab-monthly">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly">
            <ReportCard data={weeklyReport} />
          </TabsContent>
          <TabsContent value="monthly">
            <ReportCard data={monthlyReport} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
