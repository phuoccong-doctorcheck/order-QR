import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Utensils, Bell, User, MapPin } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/menuData";
import { callStaff } from "@/api/mockApi";
import { CallStaffDialog } from "@/components/CallStaffDialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useState } from "react";

const Success = () => {
  const navigate = useNavigate();
  const { state } = useApp();
  const [callStaffOpen, setCallStaffOpen] = useState(false);
  const [isCallLoading, setIsCallLoading] = useState(false);

  // Redirect if no order
  useEffect(() => {
    if (!state.lastOrder) {
      navigate("/menu");
    }
  }, [state.lastOrder, navigate]);

  const handleCallStaff = async () => {
    if (!state.customer) return;

    setIsCallLoading(true);
    try {
      await callStaff({
        customerName: state.customer.name,
        tableNumber: state.customer.tableNumber,
      });
      setCallStaffOpen(false);
      toast.success("Nhân viên đã được thông báo!", {
        description: "Nhân viên sẽ đến bàn của bạn ngay.",
        duration: 3000,
      });
    } catch (error) {
      toast.error("Đã có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsCallLoading(false);
    }
  };

  if (!state.lastOrder) return null;

  const { orderNumber, items, customerName, tableNumber, total } = state.lastOrder;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Success Header */}
      <div className="bg-gradient-to-b from-success/10 to-background pt-12 pb-8 px-6 text-center">
        <div className="w-20 h-20 mx-auto mb-4 bg-success rounded-full flex items-center justify-center animate-scale-in">
          <CheckCircle className="w-10 h-10 text-success-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Đặt món thành công!
        </h1>
        <p className="text-muted-foreground">
          Đơn hàng của bạn đang được chuẩn bị
        </p>
      </div>

      {/* Order Details */}
      <div className="flex-1 px-4 py-6">
        <div className="bg-card rounded-2xl p-4 shadow-card">
          {/* Order Number */}
          <div className="text-center pb-4">
            <p className="text-sm text-muted-foreground">Mã đơn hàng</p>
            <p className="text-xl font-bold text-primary">{orderNumber}</p>
          </div>

          <Separator className="mb-4" />

          {/* Customer Info */}
          <div className="flex items-center justify-center gap-6 pb-4">
            <div className="flex items-center gap-1.5 text-sm">
              <User className="w-4 h-4 text-muted-foreground" />
              <span>{customerName}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>Bàn {tableNumber}</span>
            </div>
          </div>

          <Separator className="mb-4" />

          {/* Items */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Chi tiết đơn hàng
            </h3>
            {items.map((cartItem) => (
              <div
                key={cartItem.item.id}
                className="flex items-center gap-3"
              >
                <img
                  src={cartItem.item.imageUrl}
                  alt={cartItem.item.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm line-clamp-1">
                    {cartItem.item.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    x{cartItem.quantity}
                  </p>
                </div>
                <p className="font-semibold text-sm">
                  {formatPrice(cartItem.item.price * cartItem.quantity)}
                </p>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="font-semibold">Tổng cộng</span>
            <span className="text-xl font-bold text-primary">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 pb-8 safe-bottom space-y-3">
        <Button
          onClick={() => navigate("/menu")}
          className="w-full h-14 text-lg font-semibold rounded-xl bg-primary hover:bg-accent gap-2"
        >
          <Utensils className="w-5 h-5" />
          Gọi thêm món
        </Button>
        <Button
          variant="outline"
          onClick={() => setCallStaffOpen(true)}
          className="w-full h-14 text-lg font-semibold rounded-xl gap-2 border-primary text-primary hover:bg-primary/10"
        >
          <Bell className="w-5 h-5" />
          Gọi nhân viên
        </Button>
      </div>

      <CallStaffDialog
        open={callStaffOpen}
        onOpenChange={setCallStaffOpen}
        onConfirm={handleCallStaff}
        isLoading={isCallLoading}
      />
    </div>
  );
};

export default Success;
