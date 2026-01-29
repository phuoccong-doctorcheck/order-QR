export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  imageUrl: string;
  description?: string;
}

export const categories: Category[] = [
  { id: "main", name: "Món chính", icon: "🍖" },
  { id: "grilled", name: "Nướng", icon: "🔥" },
  { id: "rice-soup", name: "Cơm & Phở", icon: "🍜" },
  { id: "vegetables", name: "Rau củ", icon: "🥬" },
  { id: "drinks", name: "Đồ uống", icon: "🥤" },
];

export const menuItems: MenuItem[] = [
  // Main dishes
  {
    id: "1",
    categoryId: "main",
    name: "Thịt kho tàu",
    price: 85000,
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76978e73c77?w=400&h=300&fit=crop",
    description: "Thịt ba chỉ kho với trứng cút, vị ngọt đậm đà",
  },
  {
    id: "2",
    categoryId: "main",
    name: "Cá kho tộ",
    price: 95000,
    imageUrl: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&h=300&fit=crop",
    description: "Cá basa kho trong nồi đất với nước màu truyền thống",
  },
  {
    id: "3",
    categoryId: "main",
    name: "Gà xào sả ớt",
    price: 75000,
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop",
    description: "Gà xào với sả và ớt thơm cay",
  },
  // Grilled
  {
    id: "4",
    categoryId: "grilled",
    name: "Bò nướng lá lốt",
    price: 120000,
    imageUrl: "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=400&h=300&fit=crop",
    description: "Thịt bò cuốn lá lốt nướng than hoa",
  },
  {
    id: "5",
    categoryId: "grilled",
    name: "Tôm nướng muối ớt",
    price: 150000,
    imageUrl: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=300&fit=crop",
    description: "Tôm sú nướng với muối ớt xanh",
  },
  {
    id: "6",
    categoryId: "grilled",
    name: "Sườn nướng BBQ",
    price: 135000,
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76978e73c77?w=400&h=300&fit=crop",
    description: "Sườn heo nướng sốt BBQ đặc biệt",
  },
  // Rice & Soup
  {
    id: "7",
    categoryId: "rice-soup",
    name: "Phở bò tái chín",
    price: 55000,
    imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop",
    description: "Phở với thịt bò tái và chín, nước dùng đậm đà",
  },
  {
    id: "8",
    categoryId: "rice-soup",
    name: "Cơm tấm sườn bì",
    price: 50000,
    imageUrl: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=400&h=300&fit=crop",
    description: "Cơm tấm với sườn nướng và bì",
  },
  {
    id: "9",
    categoryId: "rice-soup",
    name: "Bún bò Huế",
    price: 60000,
    imageUrl: "https://images.unsplash.com/photo-1576577445504-6af96477db52?w=400&h=300&fit=crop",
    description: "Bún bò đặc sản Huế cay nồng",
  },
  // Vegetables
  {
    id: "10",
    categoryId: "vegetables",
    name: "Rau muống xào tỏi",
    price: 35000,
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    description: "Rau muống xào với tỏi băm",
  },
  {
    id: "11",
    categoryId: "vegetables",
    name: "Đậu que xào",
    price: 40000,
    imageUrl: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=400&h=300&fit=crop",
    description: "Đậu que xào với tỏi và dầu hào",
  },
  // Drinks
  {
    id: "12",
    categoryId: "drinks",
    name: "Trà đá",
    price: 5000,
    imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
    description: "Trà đá mát lạnh",
  },
  {
    id: "13",
    categoryId: "drinks",
    name: "Nước dừa tươi",
    price: 25000,
    imageUrl: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400&h=300&fit=crop",
    description: "Nước dừa nguyên trái",
  },
  {
    id: "14",
    categoryId: "drinks",
    name: "Bia Saigon",
    price: 20000,
    imageUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=300&fit=crop",
    description: "Bia Saigon lạnh",
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
};
