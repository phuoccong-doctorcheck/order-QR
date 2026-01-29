import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, MapPin, Utensils } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Index = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  
  const [name, setName] = useState(state.customer?.name || "");
  const [tableNumber, setTableNumber] = useState(state.customer?.tableNumber || "");
  const [errors, setErrors] = useState<{ name?: string; table?: string }>({});

  // If already has customer info, pre-fill
  useEffect(() => {
    if (state.customer) {
      setName(state.customer.name);
      setTableNumber(state.customer.tableNumber);
    }
  }, [state.customer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { name?: string; table?: string } = {};
    
    if (!name.trim()) {
      newErrors.name = "Vui lòng nhập tên";
    }
    if (!tableNumber.trim()) {
      newErrors.table = "Vui lòng nhập số bàn";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    dispatch({
      type: "SET_CUSTOMER",
      payload: { name: name.trim(), tableNumber: tableNumber.trim() },
    });
    
    navigate("/menu");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Logo / Brand */}
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg animate-scale-in">
          <Utensils className="w-10 h-10 text-primary-foreground" />
        </div>
        
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          Chào mừng đến nhà hàng
        </h1>
        <p className="text-muted-foreground text-center mb-8">
          Nhập thông tin để bắt đầu đặt món
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
              <User className="w-4 h-4 text-muted-foreground" />
              Tên của bạn
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="VD: Nguyễn Văn A"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`h-12 text-base rounded-xl ${errors.name ? "border-destructive" : ""}`}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="table" className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              Số bàn
            </Label>
            <Input
              id="table"
              type="text"
              placeholder="VD: 5"
              value={tableNumber}
              onChange={(e) => {
                setTableNumber(e.target.value);
                setErrors((prev) => ({ ...prev, table: undefined }));
              }}
              className={`h-12 text-base rounded-xl ${errors.table ? "border-destructive" : ""}`}
            />
            {errors.table && (
              <p className="text-sm text-destructive">{errors.table}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-14 text-lg font-semibold rounded-xl mt-6 bg-primary hover:bg-accent transition-colors"
          >
            Xem Menu
          </Button>
        </form>
      </div>

      {/* Footer */}
      <div className="py-6 text-center text-sm text-muted-foreground">
        <p>Quét mã QR tại bàn để đặt món</p>
      </div>
    </div>
  );
};

export default Index;
