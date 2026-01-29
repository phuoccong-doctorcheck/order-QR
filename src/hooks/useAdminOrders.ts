import { useState, useEffect, useCallback, useRef } from "react";
import {
  Order,
  OrderStatus,
  StaffCall,
  getOrders,
  updateOrderStatus,
  getStaffCalls,
  acknowledgeStaffCall,
  resetNewOrderTracking,
} from "@/api/mockApi";
import { toast } from "sonner";

const POLL_INTERVAL = 4000; // 4 seconds

interface UseAdminOrdersOptions {
  soundEnabled: boolean;
}

export function useAdminOrders({ soundEnabled }: UseAdminOrdersOptions) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [staffCalls, setStaffCalls] = useState<StaffCall[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Create audio element for notification sound
  useEffect(() => {
    // Using a simple beep sound URL
    audioRef.current = new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleAkAIob/6NmEFwEqk/np3YQSASyV/fDafg4CLpf+8NZ8CgMvl/3x03sHBDCV/fLSeAYFMZX98tB2BQYylf7yz3QEBzKV/vLOcwMIM5X+8s5yAwkzlf7yzXEDCjOV/vLNcAILM5X+8s1wAgsylf7yzG8CDDKV/vLMbgINMpX+8sxuAQ4ylf7yzG0BDjKV/vLLbQEPMpX+8stsAQ8ylf7yy2wBEDGV/vLLawEQMZX+8sprARExlf7yymsBETGV/vLKagESMZX+8slqARIxlf7yyWkBEjGV/vLJaQESMJX+8shoARMwlf7yyGgBEzCV/vLIZwETMJX+8shnARMwlf7yx2YBEzCV/vLHZgETL5X+8sdlARQvlf7yx2UBEy+V/vLGZQETL5X+8sZkARQvlf7yxmQBFC+V/vLGZAEUL5X+8sVjARQvlf7yxWMBFC+V/vLFYwEUL5X+8sVjARQvlf7yxWIBFC+V/vLFYgEUL5X+8sViARQvlf7yxWIBFC+V/vLFYQEUL5X+8sVhARQvlf7yxWEBFDCV/vLFYQEUMJX+8sVgARQwlf7yxWABFDCV/vLFYAEUMJX+8sVgARQwlf7yxWABFDCV/vLFXwEUMJX+8sVfARQwlf7yxV8BFDCV/vLFXwEUMJX+8sVfARQwlf7yxV4BFDCV/vLFXgEUMJX+8sVeARQwlf7yxV4BFDCV/vLFXgEVMJX+8sVeARUwlf7yxV0BFTCV/vLFXQEVMJX+8sVdARUwlf7yxV0BFTCV/vLFXQEVMJX+8sVdARUwlf7yxVwBFTCV/vLFXAEVMJX+8sVcARUwlf7yxVwBFTCV/vLFXAEVMJX+8sVcARUxlf7yxVsBFTGV/vLFWwEVMZX+8sVbARUxlf7yxVsBFTGV/vLFWwEVMZX+8sVbARUxlf7yxVoBFTGV/vLFWgEVMZX+8sVaARUxlf7yxVoBFTGV/vLFWgEVMZX+8sVaARUxlf7yxVkBFTGV/vLFWQEVMZX+8sVZARUxlf7yxVkBFTGV/vLFWQEVMZX+8sVZARUxlf7yxVgBFTGV/vLFWAEVMZX+8sVYARUxlf7yxVgBFTGV/vLFWAEVMZX+8sVYARUxlf7yxVcBFTGV/vLFVwEVMZX+8sVXARUxlf7yxVcBFTGV/vLFVwEVMZX+8sVXARUxlf7yxVYBFTGV/vLFVgEVMZX+8sVWARUxlf7yxVYBFTGV/vLFVgEVMZX+8sVWARUxlf7yxVUBFTGV/vLFVQEV");
    return () => {
      audioRef.current = null;
    };
  }, []);

  const playNotificationSound = useCallback(() => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Ignore autoplay errors
      });
    }
  }, [soundEnabled]);

  const fetchData = useCallback(async () => {
    try {
      const [ordersResult, callsResult] = await Promise.all([
        getOrders(),
        getStaffCalls(),
      ]);

      setOrders(ordersResult.orders);
      setStaffCalls(callsResult.calls);

      // Show notification for new orders
      if (ordersResult.hasNewOrders) {
        toast.success("🔔 Có đơn hàng mới!", {
          description: "Kiểm tra danh sách đơn hàng",
        });
        playNotificationSound();
      }
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [playNotificationSound]);

  // Initial fetch and reset tracking
  useEffect(() => {
    resetNewOrderTracking();
    fetchData();
  }, [fetchData]);

  // Polling
  useEffect(() => {
    const interval = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleStatusChange = useCallback(
    async (orderId: string, status: OrderStatus) => {
      const result = await updateOrderStatus(orderId, status);
      if (result.success && result.order) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status } : o))
        );
        
        const statusLabels: Record<OrderStatus, string> = {
          NEW: "Mới",
          PREPARING: "Đang làm",
          DONE: "Hoàn tất",
        };
        
        toast.success(`Đã cập nhật: ${statusLabels[status]}`);
      }
    },
    []
  );

  const handleAcknowledgeCall = useCallback(async (callId: string) => {
    const result = await acknowledgeStaffCall(callId);
    if (result.success) {
      setStaffCalls((prev) =>
        prev.map((c) => (c.id === callId ? { ...c, acknowledged: true } : c))
      );
      toast.success("Đã xử lý yêu cầu gọi nhân viên");
    }
  }, []);

  return {
    orders,
    staffCalls,
    isLoading,
    handleStatusChange,
    handleAcknowledgeCall,
    refetch: fetchData,
  };
}
