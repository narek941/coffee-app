export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Cart: undefined;
  OrderHistory: undefined;
  OrderDetails: { orderId: string };
  StoryView: { story: Story };
};

export interface Product {
  id: string;
  name: string;
  name_hy?: string;
  description?: string;
  description_hy?: string;
  price: number;
  category_id?: string;
  category_name?: string;
  image_url?: string;
  background_color?: string;
  sizes?: Array<{
    label: string;
    volume?: string;
    price: number;
    price_difference?: number;
  }> | string[];
  customizations?: {
    milk?: string[];
    sugar?: string[];
    extras?: string[];
    ice_version?: boolean;
    cheese_foam?: boolean;
  };
  nutritional_info?: {
    caffeine?: number; // mg
    calories?: number; // kcal
    proteins?: number; // g
    fats?: number; // g
    carbs?: number; // g
  };
  composition?: string[];
  is_active?: boolean;
  is_featured?: boolean;
  stock_quantity?: number;
}

export interface Category {
  id: string;
  name: string;
  name_hy?: string;
  icon?: string;
  display_order?: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size?: string;
  customizations?: {
    milk?: string;
    sugar?: string;
    extras?: string[];
  };
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  user_id?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  total_amount: number;
  delivery_type: 'pickup' | 'delivery';
  pickup_location?: string;
  delivery_address?: string;
  payment_method?: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  product_name: string;
  product_image?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  size?: string;
  customizations?: Record<string, any>;
}

export interface UserProfile {
  id: string;
  phone?: string;
  full_name?: string;
  preferred_location?: string;
  loyalty_points?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Story {
  id: string;
  title: string;
  image_url: string;
  link_url?: string;
  is_active?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Heroblock {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  link_url?: string;
  link_type?: 'none' | 'product' | 'category' | 'url';
  link_target_id?: string;
  is_active?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Tab {
  id: string;
  label: string;
  category_id?: string;
  display_order?: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

