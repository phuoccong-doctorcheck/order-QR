import { ShoppingCart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/menuData";
import { cn } from "@/lib/utils";

interface FloatingCartButtonProps {
  onClick: () => void;
}

export function FloatingCartButton({ onClick }: FloatingCartButtonProps) {
  const { cartItemCount, cartTotal } = useApp();

  if (cartItemCount === 0) return null;

  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 left-4 right-4 mx-auto max-w-md",
        "flex items-center justify-between",
        "bg-primary text-primary-foreground",
        "px-5 py-4 rounded-2xl shadow-float",
        "animate-slide-up touch-target",
        "hover:bg-accent transition-colors duration-200",
        "safe-bottom"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-background text-primary text-xs font-bold rounded-full flex items-center justify-center">
            {cartItemCount}
          </span>
        </div>
        <span className="font-semibold">Giỏ hàng</span>
      </div>
      <span className="font-bold text-lg">{formatPrice(cartTotal)}</span>
    </button>
  );
}
