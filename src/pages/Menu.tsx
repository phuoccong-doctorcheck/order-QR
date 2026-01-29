import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { categories, menuItems, formatPrice } from "@/data/menuData";
import { submitOrder } from "@/api/mockApi";
import { CustomerHeader } from "@/components/CustomerHeader";
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import { SearchBar } from "@/components/menu/SearchBar";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { FloatingCartButton } from "@/components/cart/FloatingCartButton";
import { CartSheet } from "@/components/cart/CartSheet";
import { CallStaffDialog } from "@/components/CallStaffDialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { callStaff } from "@/api/mockApi";

const Menu = () => {
  const navigate = useNavigate();
  const { state, dispatch, cartTotal } = useApp();
  
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [callStaffOpen, setCallStaffOpen] = useState(false);
  const [isOrderLoading, setIsOrderLoading] = useState(false);
  const [isCallLoading, setIsCallLoading] = useState(false);

  // Redirect if no customer info
  useEffect(() => {
    if (!state.customer) {
      navigate("/");
    }
  }, [state.customer, navigate]);

  // Filter items by category and search
  const filteredItems = useMemo(() => {
    let items = menuItems.filter((item) => item.categoryId === activeCategory);
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
      );
    }
    
    return items;
  }, [activeCategory, searchQuery]);

  const handleCheckout = async () => {
    if (!state.customer || state.cart.length === 0) return;

    setIsOrderLoading(true);
    try {
      const result = await submitOrder({
        customerName: state.customer.name,
        tableNumber: state.customer.tableNumber,
        items: state.cart.map((ci) => ({
          itemId: ci.item.id,
          name: ci.item.name,
          quantity: ci.quantity,
          price: ci.item.price,
        })),
      });

      dispatch({
        type: "SET_LAST_ORDER",
        payload: {
          orderNumber: result.orderNumber,
          items: [...state.cart],
          customerName: state.customer.name,
          tableNumber: state.customer.tableNumber,
          total: cartTotal,
        },
      });

      dispatch({ type: "CLEAR_CART" });
      setCartOpen(false);
      navigate("/success");
    } catch (error) {
      toast.error("Đã có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsOrderLoading(false);
    }
  };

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

  if (!state.customer) return null;

  return (
    <div className="min-h-screen bg-background pb-28">
      <CustomerHeader />
      
      {/* Call Staff Button */}
      <div className="px-4 py-2 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCallStaffOpen(true)}
          className="gap-2 rounded-full border-primary text-primary hover:bg-primary/10"
        >
          <Bell className="w-4 h-4" />
          Gọi nhân viên
        </Button>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      
      {!searchQuery && (
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      )}

      {/* Menu Items */}
      <div className="px-4 py-4 space-y-3">
        {searchQuery && (
          <p className="text-sm text-muted-foreground mb-2">
            Tìm thấy {filteredItems.length} kết quả
          </p>
        )}
        
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>Không tìm thấy món ăn nào</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))
        )}
      </div>

      <FloatingCartButton onClick={() => setCartOpen(true)} />
      
      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        onCheckout={handleCheckout}
        isLoading={isOrderLoading}
      />
      
      <CallStaffDialog
        open={callStaffOpen}
        onOpenChange={setCallStaffOpen}
        onConfirm={handleCallStaff}
        isLoading={isCallLoading}
      />
    </div>
  );
};

export default Menu;
