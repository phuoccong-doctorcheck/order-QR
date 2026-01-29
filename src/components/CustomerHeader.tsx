import { User, MapPin, Edit2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Link } from "react-router-dom";

export function CustomerHeader() {
  const { state } = useApp();

  if (!state.customer) return null;

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-sm">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">{state.customer.name}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span>Bàn {state.customer.tableNumber}</span>
        </div>
      </div>
      <Link
        to="/"
        className="flex items-center gap-1 text-sm text-primary hover:text-accent transition-colors"
      >
        <Edit2 className="w-3.5 h-3.5" />
        <span>Đổi</span>
      </Link>
    </div>
  );
}
