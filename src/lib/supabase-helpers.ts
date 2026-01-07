import { supabase } from "./supabase";
import {
  Product,
  Category,
  Order,
  OrderItem,
  UserProfile,
  Story,
  Heroblock,
  Tab,
} from "../types";

// Transform Supabase product to Product format
const transformProduct = (product: any): Product => {
  return {
    id: product.id,
    name: product.name_hy || product.name,
    name_hy: product.name_hy,
    description: product.description_hy || product.description || "",
    description_hy: product.description_hy,
    price: product.price,
    category_id: product.category_id,
    category_name: product.category_name || "",
    image_url: product.image_url || "",
    background_color: product.background_color || null,
    sizes: product.sizes || [],
    customizations: product.customizations || {
      milk: [],
      sugar: [],
      extras: [],
      ice_version: false,
      cheese_foam: false,
    },
    nutritional_info: product.nutritional_info || {},
    composition: product.composition || [],
    is_active: product.is_active,
    is_featured: product.is_featured,
    stock_quantity: product.stock_quantity,
  };
};

// Fetch all products
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data || []).map(transformProduct);
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Fetch products by category
export const fetchProductsByCategory = async (
  categoryName: string
): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category_name", categoryName)
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data || []).map(transformProduct);
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw error;
  }
};

// Fetch a single product by ID
export const fetchProductById = async (id: string): Promise<Product | null> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .eq("is_active", true)
      .single();

    if (error) throw error;
    return data ? transformProduct(data) : null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

// Fetch featured products
export const fetchFeaturedProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) throw error;
    return (data || []).map(transformProduct);
  } catch (error) {
    console.error("Error fetching featured products:", error);
    throw error;
  }
};

// Fetch categories
export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

// Create a new order
export const createOrder = async (orderData: {
  user_id?: string;
  items: Array<{
    product_id?: string;
    product_name: string;
    product_image?: string;
    quantity: number;
    unit_price: number;
    total_price: number;
    size?: string;
    customizations?: Record<string, any>;
  }>;
  total_amount: number;
  delivery_type?: "pickup" | "delivery";
  pickup_location?: string;
  delivery_address?: string;
  payment_method?: string;
  notes?: string;
}): Promise<Order> => {
  try {
    // Get the current authenticated user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Use authenticated user ID if available, otherwise use provided user_id or null
    const userId = user?.id || orderData.user_id || null;

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          user_id: userId,
          total_amount: orderData.total_amount,
          delivery_type: orderData.delivery_type || "pickup",
          pickup_location: orderData.pickup_location,
          delivery_address: orderData.delivery_address,
          payment_method: orderData.payment_method,
          notes: orderData.notes,
          status: "pending",
          payment_status: "pending",
        },
      ])
      .select()
      .single();

    if (orderError) {
      console.error("Order creation error:", orderError);
      throw orderError;
    }
    if (!order) throw new Error("Failed to create order");

    // Create order items
    const orderItems = orderData.items.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_image: item.product_image,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: item.total_price,
      size: item.size,
      customizations: item.customizations || {},
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) throw itemsError;

    return order;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

// Fetch user orders
export const fetchUserOrders = async (): Promise<Order[]> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return [];

    const { data: orders, error: ordersError } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (ordersError) throw ordersError;

    // Fetch order items for each order
    const ordersWithItems = await Promise.all(
      (orders || []).map(async (order) => {
        const { data: items, error: itemsError } = await supabase
          .from("order_items")
          .select("*")
          .eq("order_id", order.id);

        if (itemsError) {
          console.error("Error fetching order items:", itemsError);
          return { ...order, items: [] };
        }

        return { ...order, items: items || [] };
      })
    );

    return ordersWithItems;
  } catch (error) {
    console.error("Error fetching user orders:", error);
    throw error;
  }
};

// Get user profile
export const getUserProfile = async (): Promise<UserProfile | null> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error && error.code !== "PGRST116") throw error;
    return data || null;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
};

// Update or create user profile
export const updateUserProfile = async (updates: {
  phone?: string;
  full_name?: string;
  preferred_location?: string;
  loyalty_points?: number;
}): Promise<UserProfile> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error("User not authenticated");

    // Check if profile exists first
    const { data: existingProfile } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    const profileData: any = {
      id: user.id,
      email: user.email || "",
      ...updates,
      updated_at: new Date().toISOString(),
    };

    // If profile doesn't exist, add created_at
    if (!existingProfile) {
      profileData.created_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from("user_profiles")
      .upsert(profileData, {
        onConflict: "id",
      })
      .select()
      .single();

    if (error) {
      console.error("Error upserting user profile:", error);
      throw error;
    }
    return data;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

// Stories
export const fetchStories = async (): Promise<Story[]> => {
  try {
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Error fetching stories:", error);
    throw error;
  }
};

// Heroblocks
export const fetchHeroblocks = async (): Promise<Heroblock[]> => {
  try {
    const { data, error } = await supabase
      .from("heroblocks")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Error fetching heroblocks:", error);
    throw error;
  }
};

// Tabs
export const fetchTabs = async (): Promise<Tab[]> => {
  try {
    const { data, error } = await supabase
      .from("tabs")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Error fetching tabs:", error);
    throw error;
  }
};

// Fetch products by category ID
export const fetchProductsByCategoryId = async (
  categoryId: string
): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category_id", categoryId)
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data || []).map(transformProduct);
  } catch (error) {
    console.error("Error fetching products by category ID:", error);
    throw error;
  }
};
