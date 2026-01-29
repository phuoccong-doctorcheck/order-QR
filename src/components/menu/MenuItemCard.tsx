import { Plus } from "lucide-react";
import { MenuItem, formatPrice } from "@/data/menuData";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { dispatch } = useApp();

  const handleAdd = () => {
    dispatch({ type: "ADD_TO_CART", payload: item });
    toast.success(`Đã thêm ${item.name}`, {
      duration: 1500,
      position: "top-center",
    });
  };

  return (
    <div className="flex gap-3 p-3 bg-card rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-200">
      <div className="relative w-20 h-20 flex-shrink-0">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover rounded-md"
          loading="lazy"
        />
      </div>
      <div className="flex-1 min-w-0 flex flex-col">
        <h3 className="font-semibold text-foreground text-sm leading-tight line-clamp-2">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {item.description}
          </p>
        )}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="font-bold text-primary text-sm">
            {formatPrice(item.price)}
          </span>
          <Button
            size="sm"
            onClick={handleAdd}
            className="h-8 px-3 touch-target bg-primary hover:bg-accent text-primary-foreground"
          >
            <Plus className="w-4 h-4 mr-1" />
            Thêm
          </Button>
        </div>
      </div>
    </div>
  );
}
