import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertWaterUsageEntry } from "@shared/schema";

export default function UsageEntryForm() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [volume, setVolume] = useState("");
  const [location, setLocation] = useState("");
  const { toast } = useToast();

  const createEntryMutation = useMutation({
    mutationFn: async (data: InsertWaterUsageEntry) => {
      return await apiRequest("POST", "/api/entries", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({
        title: "Success",
        description: "Water usage logged successfully",
      });
      setVolume("");
      setLocation("");
      setDate(new Date());
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log water usage",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !location || !volume) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    createEntryMutation.mutate({
      date: format(date, "yyyy-MM-dd"),
      location,
      volume: parseInt(volume),
    });
  };

  return (
    <Card data-testid="form-usage-entry">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Log Water Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                  data-testid="button-date-picker"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location/Department</Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger data-testid="select-location">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="building-a">Building A</SelectItem>
                <SelectItem value="building-b">Building B</SelectItem>
                <SelectItem value="cafeteria">Cafeteria</SelectItem>
                <SelectItem value="gym">Gym</SelectItem>
                <SelectItem value="outdoor">Outdoor/Landscaping</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="volume">Water Volume (liters)</Label>
            <Input
              id="volume"
              type="number"
              placeholder="Enter volume"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              data-testid="input-volume"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            data-testid="button-submit-usage"
            disabled={createEntryMutation.isPending}
          >
            {createEntryMutation.isPending ? "Logging..." : "Log Usage"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
