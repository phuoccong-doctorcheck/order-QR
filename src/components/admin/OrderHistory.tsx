import { Order, OrderStatus } from "@/api/mockApi";
import { OrderCard } from "./OrderCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History } from "lucide-react";

interface OrderHistoryProps {
  orders: Order[];
  onStatusChange: (orderId: string, status: OrderStatus) => void;
}

function groupByDate(orders: Order[]): Record<string, Order[]> {
  const groups: Record<string, Order[]> = {};
  
  orders.forEach((order) => {
    const date = new Date(order.timestamp).toLocaleDateString("vi-VN", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(order);
  });
  
  return groups;
}

export function OrderHistory({ orders, onStatusChange }: OrderHistoryProps) {
  // Only show completed orders, sorted newest first
  const completedOrders = orders
    .filter((o) => o.status === "DONE")
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const groupedOrders = groupByDate(completedOrders);
  const dateKeys = Object.keys(groupedOrders);

  if (completedOrders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <History className="h-12 w-12 mb-4 opacity-50" />
        <p className="text-center">Chưa có đơn hàng hoàn tất</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-280px)]">
      <div className="space-y-6 pr-4">
        {dateKeys.map((date) => (
          <div key={date} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground sticky top-0 bg-background py-2">
              {date}
            </h3>
            <div className="grid gap-3">
              {groupedOrders[date].map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStatusChange={onStatusChange}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
