import { useState, useMemo } from "react";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import { StatusTabs, StatusFilter } from "@/components/admin/StatusTabs";
import { TableGroup } from "@/components/admin/TableGroup";
import { OrderHistory } from "@/components/admin/OrderHistory";
import { StaffCallsPanel } from "@/components/admin/StaffCallsPanel";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Volume2, VolumeX, RefreshCw, ClipboardList, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Order } from "@/api/mockApi";

export default function Admin() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [tableSearch, setTableSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"orders" | "history">("orders");

  const {
    orders,
    staffCalls,
    isLoading,
    handleStatusChange,
    handleAcknowledgeCall,
    refetch,
  } = useAdminOrders({ soundEnabled });

  // Calculate counts for status tabs
  const statusCounts = useMemo(() => {
    return {
      ALL: orders.length,
      NEW: orders.filter((o) => o.status === "NEW").length,
      PREPARING: orders.filter((o) => o.status === "PREPARING").length,
      DONE: orders.filter((o) => o.status === "DONE").length,
    };
  }, [orders]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    let result = orders;

    // Status filter
    if (statusFilter !== "ALL") {
      result = result.filter((o) => o.status === statusFilter);
    }

    // Table search
    if (tableSearch.trim()) {
      result = result.filter((o) =>
        o.tableNumber.toLowerCase().includes(tableSearch.toLowerCase())
      );
    }

    return result;
  }, [orders, statusFilter, tableSearch]);

  // Group orders by table
  const ordersByTable = useMemo(() => {
    const groups: Record<string, Order[]> = {};

    filteredOrders.forEach((order) => {
      if (!groups[order.tableNumber]) {
        groups[order.tableNumber] = [];
      }
      groups[order.tableNumber].push(order);
    });

    // Sort tables by their first order time
    const sortedTables = Object.entries(groups).sort((a, b) => {
      const aFirstTime = Math.min(...a[1].map((o) => new Date(o.timestamp).getTime()));
      const bFirstTime = Math.min(...b[1].map((o) => new Date(o.timestamp).getTime()));
      return aFirstTime - bFirstTime;
    });

    return sortedTables;
  }, [filteredOrders]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4 space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-10 w-full" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <div className="container max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-xl font-bold">🍴 Quản lý đơn hàng</h1>
            
            <div className="flex items-center gap-4">
              {/* Sound toggle */}
              <div className="flex items-center gap-2">
                <Switch
                  id="sound-toggle"
                  checked={soundEnabled}
                  onCheckedChange={setSoundEnabled}
                />
                <Label htmlFor="sound-toggle" className="cursor-pointer">
                  {soundEnabled ? (
                    <Volume2 className="h-5 w-5 text-primary" />
                  ) : (
                    <VolumeX className="h-5 w-5 text-muted-foreground" />
                  )}
                </Label>
              </div>
              
              {/* Refresh button */}
              <Button variant="outline" size="icon" onClick={refetch}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Staff calls panel */}
        <StaffCallsPanel calls={staffCalls} onAcknowledge={handleAcknowledgeCall} />

        {/* Main tabs: Orders / History */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "orders" | "history")}>
          <TabsList className="w-full max-w-md">
            <TabsTrigger value="orders" className="flex-1 gap-2">
              <ClipboardList className="h-4 w-4" />
              Đơn hàng
            </TabsTrigger>
            <TabsTrigger value="history" className="flex-1 gap-2">
              <History className="h-4 w-4" />
              Lịch sử
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="mt-4 space-y-4">
            {/* Status filter tabs */}
            <StatusTabs
              value={statusFilter}
              onChange={setStatusFilter}
              counts={statusCounts}
            />

            {/* Table search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm theo số bàn..."
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Orders by table */}
            {ordersByTable.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <ClipboardList className="h-16 w-16 mb-4 opacity-50" />
                <p className="text-lg font-medium">Không có đơn hàng</p>
                <p className="text-sm">Đơn hàng mới sẽ xuất hiện tại đây</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ordersByTable.map(([tableNumber, tableOrders]) => (
                  <TableGroup
                    key={tableNumber}
                    tableNumber={tableNumber}
                    orders={tableOrders}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <OrderHistory orders={orders} onStatusChange={handleStatusChange} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
