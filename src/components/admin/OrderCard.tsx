import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Order, OrderStatus } from "@/api/mockApi";
import { formatPrice } from "@/data/menuData";
import { Clock, User, Hash, ChefHat, CheckCircle, RotateCcw } from "lucide-react";

interface OrderCardProps {
  order: Order;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
}

const statusConfig: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "outline"; className: string }> = {
  NEW: { label: "Mới", variant: "default", className: "bg-orange-500 hover:bg-orange-500" },
  PREPARING: { label: "Đang làm", variant: "secondary", className: "bg-blue-500 text-white hover:bg-blue-500" },
  DONE: { label: "Hoàn tất", variant: "outline", className: "bg-green-500 text-white hover:bg-green-500" },
};

function formatTime(date: Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function formatDate(date: Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const config = statusConfig[order.status];
  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3 bg-muted/50">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>{formatTime(order.timestamp)}</span>
              <span className="text-muted-foreground/60">•</span>
              <span>{formatDate(order.timestamp)}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{order.customerName}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{order.orderNumber}</span>
              </div>
            </div>
          </div>
          <Badge className={config.className}>
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-4 space-y-4">
        {/* Items list */}
        <div className="space-y-2">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-start text-sm">
              <span className="flex-1">
                <span className="font-medium text-primary">{item.quantity} ×</span>{" "}
                {item.name}
              </span>
              <span className="text-muted-foreground ml-2">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        
        {/* Total */}
        <div className="flex justify-between items-center pt-2 border-t font-semibold">
          <span>Tổng cộng</span>
          <span className="text-primary">{formatPrice(total)}</span>
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          {order.status === "NEW" && (
            <Button
              size="sm"
              className="flex-1 gap-1.5"
              onClick={() => onStatusChange(order.id, "PREPARING")}
            >
              <ChefHat className="h-4 w-4" />
              Đang làm
            </Button>
          )}
          
          {order.status === "PREPARING" && (
            <>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                onClick={() => onStatusChange(order.id, "NEW")}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                className="flex-1 gap-1.5 bg-green-600 hover:bg-green-700"
                onClick={() => onStatusChange(order.id, "DONE")}
              >
                <CheckCircle className="h-4 w-4" />
                Hoàn tất
              </Button>
            </>
          )}
          
          {order.status === "DONE" && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1 gap-1.5"
              onClick={() => onStatusChange(order.id, "PREPARING")}
            >
              <RotateCcw className="h-4 w-4" />
              Đổi trạng thái
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
