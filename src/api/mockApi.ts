// Mock API handlers

export interface OrderItem {
  itemId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderRequest {
  customerName: string;
  tableNumber: string;
  items: OrderItem[];
}

export type OrderStatus = "NEW" | "PREPARING" | "DONE";

export interface Order extends OrderRequest {
  id: string;
  orderNumber: string;
  timestamp: Date;
  status: OrderStatus;
}

interface CallStaffRequest {
  customerName: string;
  tableNumber: string;
}

export interface StaffCall extends CallStaffRequest {
  id: string;
  timestamp: Date;
  acknowledged: boolean;
}

// Simulated delay for realistic API behavior
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// In-memory storage for demo (exported for admin access)
const orders: Order[] = [];
const staffCalls: StaffCall[] = [];

// Track last seen order count for new order detection
let lastKnownOrderCount = 0;

export async function submitOrder(data: OrderRequest): Promise<{ success: boolean; orderNumber: string }> {
  await delay(800);

  const id = `order-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;
  
  const order: Order = {
    ...data,
    id,
    orderNumber,
    timestamp: new Date(),
    status: "NEW",
  };
  
  orders.push(order);
  console.log("Order submitted:", { orderNumber, data });

  return {
    success: true,
    orderNumber,
  };
}

export async function callStaff(data: CallStaffRequest): Promise<{ success: boolean }> {
  await delay(500);

  const staffCall: StaffCall = {
    ...data,
    id: `staff-${Date.now()}`,
    timestamp: new Date(),
    acknowledged: false,
  };
  
  staffCalls.push(staffCall);
  console.log("Staff called:", data);

  return {
    success: true,
  };
}

// Admin API functions
export async function getOrders(): Promise<{ orders: Order[]; hasNewOrders: boolean }> {
  await delay(200);
  
  const hasNewOrders = orders.length > lastKnownOrderCount;
  lastKnownOrderCount = orders.length;
  
  // Return orders sorted by timestamp (oldest first)
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  
  return { orders: sortedOrders, hasNewOrders };
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<{ success: boolean; order?: Order }> {
  await delay(300);
  
  const orderIndex = orders.findIndex((o) => o.id === orderId);
  if (orderIndex === -1) {
    return { success: false };
  }
  
  orders[orderIndex].status = status;
  console.log("Order status updated:", { orderId, status });
  
  return { success: true, order: orders[orderIndex] };
}

export async function getStaffCalls(): Promise<{ calls: StaffCall[] }> {
  await delay(200);
  
  return { 
    calls: [...staffCalls].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  };
}

export async function acknowledgeStaffCall(callId: string): Promise<{ success: boolean }> {
  await delay(200);
  
  const callIndex = staffCalls.findIndex((c) => c.id === callId);
  if (callIndex === -1) {
    return { success: false };
  }
  
  staffCalls[callIndex].acknowledged = true;
  return { success: true };
}

// Reset last known count (useful when admin page first loads)
export function resetNewOrderTracking(): void {
  lastKnownOrderCount = orders.length;
}
