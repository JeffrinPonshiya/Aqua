import { AlertCircle, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface AlertBannerProps {
  type: "warning" | "info" | "critical";
  message: string;
  date?: string;
  dismissible?: boolean;
}

export default function AlertBanner({ type, message, date, dismissible = true }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const colors = {
    warning: "border-l-4 border-l-chart-3 bg-chart-3/10",
    info: "border-l-4 border-l-chart-1 bg-chart-1/10",
    critical: "border-l-4 border-l-destructive bg-destructive/10",
  };

  return (
    <Card className={`${colors[type]}`} data-testid={`alert-${type}`}>
      <div className="flex items-start gap-3 p-4">
        {type === "critical" ? (
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
        ) : (
          <Info className="h-5 w-5 text-chart-1 flex-shrink-0 mt-0.5" />
        )}
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
          {date && <p className="text-xs text-muted-foreground mt-1">{date}</p>}
        </div>
        {dismissible && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setDismissed(true)}
            data-testid="button-dismiss-alert"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </Card>
  );
}
