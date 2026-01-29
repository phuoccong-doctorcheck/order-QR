import { StaffCall } from "@/api/mockApi";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Check, User, Hash } from "lucide-react";

interface StaffCallsPanelProps {
  calls: StaffCall[];
  onAcknowledge: (callId: string) => void;
}

function formatTime(date: Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

export function StaffCallsPanel({ calls, onAcknowledge }: StaffCallsPanelProps) {
  const pendingCalls = calls.filter((c) => !c.acknowledged);
  
  if (pendingCalls.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Bell className="h-5 w-5 text-orange-500 animate-pulse" />
        <h3 className="font-semibold">Yêu cầu gọi nhân viên ({pendingCalls.length})</h3>
      </div>
      
      <div className="grid gap-2">
        {pendingCalls.map((call) => (
          <Card key={call.id} className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
            <CardContent className="p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="bg-orange-100 border-orange-300">
                    <Hash className="h-3 w-3 mr-1" />
                    Bàn {call.tableNumber}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-sm">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{call.customerName}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(call.timestamp)}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onAcknowledge(call.id)}
                  className="gap-1"
                >
                  <Check className="h-4 w-4" />
                  Đã xử lý
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
