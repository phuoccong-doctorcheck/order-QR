import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCheckout: () => void;
  isLoading?: boolean;
}

export function CartSheet({ open, onOpenChange, onCheckout, isLoading }: CartSheetProps) {
  const { state, dispatch, cartTotal, cartItemCount } = useApp();

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { itemId, quantity } });
  };

  const handleRemove = (itemId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: itemId });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl px-0">
        <SheetHeader className="px-4 pb-4">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Giỏ hàng ({cartItemCount} món)
          </SheetTitle>
        </SheetHeader>

        {state.cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
            <ShoppingBag className="w-16 h-16 mb-4 opacity-30" />
            <p>Giỏ hàng trống</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 space-y-3 max-h-[calc(85vh-200px)]">
              {state.cart.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="flex gap-3 p-3 bg-secondary rounded-xl animate-fade-in"
                >
                  <img
                    src={cartItem.item.imageUrl}
                    alt={cartItem.item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-1">
                      {cartItem.item.name}
                    </h4>
                    <p className="text-primary font-semibold text-sm mt-1">
                      {formatPrice(cartItem.item.price)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              cartItem.item.id,
                              cartItem.quantity - 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-background border border-border text-foreground hover:bg-muted transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              cartItem.item.id,
                              cartItem.quantity + 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-accent transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemove(cartItem.item.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 pt-4 pb-6 safe-bottom bg-background border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground">Tổng cộng</span>
                <span className="text-xl font-bold text-primary">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <Button
                onClick={onCheckout}
                disabled={isLoading}
                className="w-full h-14 text-lg font-semibold rounded-xl bg-primary hover:bg-accent"
              >
                {isLoading ? "Đang xử lý..." : "Đặt món"}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
