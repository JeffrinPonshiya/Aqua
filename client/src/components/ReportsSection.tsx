import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, TrendingDown, TrendingUp } from "lucide-react";

interface ReportData {
  period: string;
  total: number;
  average: number;
  comparison: {
    value: string;
    isIncrease: boolean;
  };
}

const weeklyReport: ReportData = {
  period: "Last 7 Days",
  total: 8653,
  average: 1236,
  comparison: { value: "15%", isIncrease: false },
};

const monthlyReport: ReportData = {
  period: "This Month",
  total: 35240,
  average: 1175,
  comparison: { value: "3%", isIncrease: true },
};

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
            <CardTitle className="text-sm text-muted-foreground">vs Previous Period</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`flex items-center gap-1 ${data.comparison.isIncrease ? 'text-destructive' : 'text-chart-2'}`}>
              {data.comparison.isIncrease ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="text-2xl font-bold">{data.comparison.value}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {data.comparison.isIncrease ? "increase" : "decrease"}
            </p>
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
