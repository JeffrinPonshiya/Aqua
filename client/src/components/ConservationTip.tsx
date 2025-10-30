import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface ConservationTipProps {
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  category: string;
  icon: LucideIcon;
}

export default function ConservationTip({ title, description, impact, category, icon: Icon }: ConservationTipProps) {
  const impactColors = {
    high: "bg-chart-2/20 text-chart-2 border-chart-2/30",
    medium: "bg-chart-3/20 text-chart-3 border-chart-3/30",
    low: "bg-muted text-muted-foreground border-muted",
  };

  return (
    <Card className="hover-elevate" data-testid={`tip-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-md bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-base font-semibold mb-1">{title}</CardTitle>
            <Badge variant="outline" className="text-xs">
              {category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <Badge className={`${impactColors[impact]} text-xs`}>
          {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
        </Badge>
      </CardContent>
    </Card>
  );
}
