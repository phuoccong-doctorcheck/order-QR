import { Order, OrderStatus } from "@/api/mockApi";
import { OrderCard } from "./OrderCard";

interface TableGroupProps {
  tableNumber: string;
  orders: Order[];
  onStatusChange: (orderId: string, status: OrderStatus) => void;
}

export function TableGroup({ tableNumber, orders, onStatusChange }: TableGroupProps) {
  // Sort orders by timestamp (oldest first)
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  return (
    <div className="space-y-3">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur py-2">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
            Bàn {tableNumber}
          </span>
          <span className="text-sm font-normal text-muted-foreground">
            ({orders.length} đơn)
          </span>
        </h2>
      </div>
      
      <div className="grid gap-3">
        {sortedOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
}
