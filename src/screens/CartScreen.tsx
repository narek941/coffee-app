import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
  Dimensions,
  Animated,
  Switch,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootStackParamList } from "../types";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, FONT_SIZES } from "../utils/constants";
import { useTranslation } from "../hooks/useTranslation";
import { createOrder } from "../lib/supabase-helpers";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

const { width } = Dimensions.get("window");

type CartScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const CartScreen: React.FC = () => {
  const navigation = useNavigation<CartScreenNavigationProp>();
  const insets = useSafeAreaInsets();
  const { t, currentLanguage } = useTranslation();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
    clearCart,
    addToCart,
  } = useCart();
  const { user } = useAuth();
  const [pickupLocation, setPickupLocation] = useState("Poklonka Place");
  const [loading, setLoading] = useState(false);
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [promotionEnabled, setPromotionEnabled] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("New card");
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);

  // Calculate nutritional info from cart items
  const getNutritionalInfo = () => {
    let totalCaffeine = 0;
    let totalCalories = 0;
    let totalProtein = 0;
    let totalFats = 0;
    let totalCarbs = 0;

    cartItems.forEach((item) => {
      const nutritional = item.product.nutritional_info || {};
      const multiplier = item.quantity;
      totalCaffeine += (nutritional.caffeine || 0) * multiplier;
      totalCalories += (nutritional.calories || 0) * multiplier;
      totalProtein += (nutritional.proteins || 0) * multiplier;
      totalFats += (nutritional.fats || 0) * multiplier;
      totalCarbs += (nutritional.carbs || 0) * multiplier;
    });

    return {
      caffeine: Math.round(totalCaffeine),
      calories: Math.round(totalCalories),
      protein: totalProtein.toFixed(1),
      fats: totalFats.toFixed(1),
      carbs: totalCarbs.toFixed(1),
    };
  };

  const formatCustomizations = (customizations: any) => {
    if (!customizations) return [];
    const items: string[] = [];

    // Add milk customizations
    if (customizations.milk) {
      items.push(`+ ${customizations.milk}`);
    }

    // Add sugar customizations
    if (customizations.sugar) {
      items.push(`+ ${customizations.sugar}`);
    }

    // Add extras
    if (customizations.extras && Array.isArray(customizations.extras)) {
      customizations.extras.forEach((extra: string) => {
        items.push(`+ ${extra}`);
      });
    }

    // Handle flavors
    if (customizations.flavors && Array.isArray(customizations.flavors)) {
      customizations.flavors.forEach((flavor: string) => {
        items.push(`+ ${flavor}`);
      });
    }

    return items;
  };

  const handlePlaceOrder = async () => {
    if (!pickupLocation.trim()) {
      Alert.alert("Required", "Please set a pickup location");
      return;
    }

    if (!user) {
      Alert.alert(
        "Sign In Required",
        "Please sign in to place an order.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Sign In",
            onPress: () => navigation.navigate("Login" as never),
          },
        ]
      );
      return;
    }

    setShowPaymentSheet(true);
    setTimeout(() => {
      processOrder();
    }, 1500);
  };

  const processOrder = async () => {
    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        product_image: item.product.image_url || "",
        quantity: item.quantity,
        unit_price: item.unitPrice,
        total_price: item.totalPrice,
        size: item.size,
        customizations: item.customizations,
      }));

      await createOrder({
        items: orderItems,
        total_amount: getTotalPrice(),
        delivery_type: "pickup",
        pickup_location: pickupLocation,
        payment_method: "card",
      });

      clearCart();
      setShowPaymentSheet(false);
      Alert.alert("Success!", "Your order has been placed!", [
        {
          text: "View Orders",
          onPress: () => navigation.navigate("OrderHistory" as never),
        },
      ]);
    } catch (error: any) {
      console.error("Order creation error:", error);
      Alert.alert("Error", "Failed to place order. Please try again.");
      setShowPaymentSheet(false);
    } finally {
      setLoading(false);
    }
  };

  const handleClearCart = () => {
    Alert.alert(
      "Clear Cart",
      "Are you sure you want to remove all items?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: clearCart,
        },
      ]
    );
  };

  if (cartItems.length === 0) {
    return (
      <View style={[styles.emptyContainer, { paddingTop: insets.top }]}>
        <View style={styles.emptyIconContainer}>
          <Ionicons name="cart-outline" size={80} color={COLORS.textLight} />
        </View>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>
          Start adding delicious items to your cart
        </Text>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => navigation.navigate("Home")}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            style={styles.browseButtonGradient}
          >
            <Text style={styles.browseButtonText}>Browse Menu</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }

  const nutritional = getNutritionalInfo();
  const total = getTotalPrice();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleClearCart}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={24} color={COLORS.error} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={18} color={COLORS.primary} />
            <Text style={styles.locationText}>{pickupLocation}</Text>
          </View>
          <View style={styles.cookingTimeRow}>
            <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.cookingTimeText}>we'll cook for 2-5 min</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Items */}
        {cartItems.map((item) => {
          const customizations = formatCustomizations(item.customizations);
          const sizeText = item.size || "250 ml";

          return (
            <View key={item.id} style={styles.orderItem}>
              {item.product.image_url ? (
                <Image
                  source={{ uri: item.product.image_url }}
                  style={styles.orderItemImage}
                />
              ) : (
                <View style={[styles.orderItemImage, styles.orderItemImagePlaceholder]}>
                  <Ionicons name="cafe-outline" size={32} color={COLORS.textLight} />
                </View>
              )}
              <View style={styles.orderItemContent}>
                <Text style={styles.orderItemSize}>{sizeText}</Text>
                <Text style={styles.orderItemName}>
                  {currentLanguage === "hy"
                    ? item.product.name_hy || item.product.name
                    : item.product.name}
                </Text>
                {customizations.length > 0 && (
                  <View style={styles.customizationsContainer}>
                    {customizations.map((custom, index) => (
                      <Text key={index} style={styles.customizationText}>
                        {custom}
                      </Text>
                    ))}
                  </View>
                )}
                <View style={styles.orderItemFooter}>
                  <Text style={styles.orderItemPrice}>{item.totalPrice} ₽</Text>
                  <View style={styles.quantityControls}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="remove" size={20} color={COLORS.text} />
                    </TouchableOpacity>
                    <Text style={styles.quantity}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="add" size={20} color={COLORS.text} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          );
        })}

        {/* Nutritional Info Bar */}
        <View style={styles.nutritionalBar}>
          <View style={styles.nutritionalItem}>
            <Text style={styles.nutritionalValue}>{nutritional.caffeine} mg</Text>
            <Text style={styles.nutritionalLabel}>caffeine</Text>
          </View>
          <View style={styles.nutritionalItem}>
            <Text style={styles.nutritionalValue}>{nutritional.calories} kcal</Text>
            <Text style={styles.nutritionalLabel}>energy</Text>
          </View>
          <View style={styles.nutritionalItem}>
            <Text style={styles.nutritionalValue}>{nutritional.protein} g</Text>
            <Text style={styles.nutritionalLabel}>protein</Text>
          </View>
          <View style={styles.nutritionalItem}>
            <Text style={styles.nutritionalValue}>{nutritional.fats} g</Text>
            <Text style={styles.nutritionalLabel}>fat</Text>
          </View>
          <View style={styles.nutritionalItem}>
            <Text style={styles.nutritionalValue}>{nutritional.carbs} g</Text>
            <Text style={styles.nutritionalLabel}>carbs</Text>
          </View>
        </View>

        {/* Better Together Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>better together</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionsScroll}>
            <View style={styles.suggestionItem}>
              <Image
                source={{ uri: "https://via.placeholder.com/100" }}
                style={styles.suggestionImage}
              />
              <Text style={styles.suggestionName}>Classic croissant</Text>
              <View style={styles.suggestionFooter}>
                <Text style={styles.suggestionPrice}>230 ₽</Text>
                <TouchableOpacity style={styles.suggestionAddButton}>
                  <Ionicons name="add" size={20} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.suggestionItem}>
              <Image
                source={{ uri: "https://via.placeholder.com/100" }}
                style={styles.suggestionImage}
              />
              <Text style={styles.suggestionName}>Double grilled cheese</Text>
              <View style={styles.suggestionFooter}>
                <Text style={styles.suggestionPrice}>300 ₽</Text>
                <TouchableOpacity style={styles.suggestionAddButton}>
                  <Ionicons name="add" size={20} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.suggestionItem}>
              <Image
                source={{ uri: "https://via.placeholder.com/100" }}
                style={styles.suggestionImage}
              />
              <Text style={styles.suggestionName}>Greek salad</Text>
              <View style={styles.suggestionFooter}>
                <Text style={styles.suggestionPrice}>360 ₽</Text>
                <TouchableOpacity style={styles.suggestionAddButton}>
                  <Ionicons name="add" size={20} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.suggestionItem}>
              <Image
                source={{ uri: "https://via.placeholder.com/100" }}
                style={styles.suggestionImage}
              />
              <Text style={styles.suggestionName}>Signature syrnik</Text>
              <View style={styles.suggestionFooter}>
                <Text style={styles.suggestionPrice}>250 ₽</Text>
                <TouchableOpacity style={styles.suggestionAddButton}>
                  <Ionicons name="add" size={20} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Discounts and Promotions */}
        <View style={styles.promotionCard}>
          <Image
            source={{ uri: "https://via.placeholder.com/60" }}
            style={styles.promotionImage}
          />
          <View style={styles.promotionContent}>
            <Text style={styles.promotionText}>-50% on three sandwiches</Text>
          </View>
          <Switch
            value={promotionEnabled}
            onValueChange={setPromotionEnabled}
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={COLORS.white}
          />
        </View>

        {/* Photo on Receipt */}
        <TouchableOpacity style={styles.photoCard} activeOpacity={0.7}>
          <View style={styles.photoIconContainer}>
            <Ionicons name="camera-outline" size={32} color={COLORS.textLight} />
          </View>
          <View style={styles.photoContent}>
            <Text style={styles.photoText}>
              Take a pic, we will print it out and add it as a gift to your order
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
      </ScrollView>

      {/* Payment Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + SPACING.md }]}>
        <View style={styles.paymentMethodRow}>
          <Text style={styles.paymentMethodLabel}>Payment method</Text>
          <TouchableOpacity
            style={styles.paymentMethodSelector}
            onPress={() => setShowPaymentMethods(!showPaymentMethods)}
            activeOpacity={0.7}
          >
            <Ionicons name="card" size={20} color={COLORS.primary} />
            <Text style={styles.paymentMethodText}>{selectedPaymentMethod}</Text>
            <Ionicons
              name={showPaymentMethods ? "chevron-up" : "chevron-down"}
              size={20}
              color={COLORS.textLight}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>{total} ₽</Text>
        </View>

        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            style={styles.payButtonGradient}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.payButtonText}>Pay</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Payment Processing Overlay */}
      {showPaymentSheet && (
        <View style={styles.paymentOverlay}>
          <BlurView intensity={80} tint="light" style={styles.paymentOverlayBlur}>
            <View style={styles.paymentOverlayContent}>
              <View style={styles.paymentOverlayIcon}>
                <Ionicons name="card" size={48} color={COLORS.primary} />
              </View>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.paymentOverlayText}>Processing payment...</Text>
            </View>
          </BlurView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.xl,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.transparentBlue,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    marginBottom: SPACING.xxl,
    textAlign: "center",
  },
  browseButton: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: "hidden",
    ...SHADOWS.md,
  },
  browseButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  browseButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: SPACING.md,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.xs / 2,
  },
  locationText: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.text,
  },
  cookingTimeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs / 2,
  },
  cookingTimeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  orderItem: {
    flexDirection: "row",
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  orderItemImage: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
  },
  orderItemImagePlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  orderItemContent: {
    flex: 1,
  },
  orderItemSize: {
    fontSize: FONT_SIZES.xs + 1,
    color: COLORS.textLight,
    marginBottom: SPACING.xs / 2,
  },
  orderItemName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  customizationsContainer: {
    marginBottom: SPACING.sm,
  },
  customizationText: {
    fontSize: FONT_SIZES.xs + 1,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  orderItemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  orderItemPrice: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "bold",
    color: COLORS.text,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xs / 2,
    gap: SPACING.sm,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  quantity: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    minWidth: 24,
    textAlign: "center",
    color: COLORS.text,
  },
  nutritionalBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.backgroundLight,
    marginVertical: SPACING.md,
  },
  nutritionalItem: {
    alignItems: "center",
  },
  nutritionalValue: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs / 2,
  },
  nutritionalLabel: {
    fontSize: FONT_SIZES.xs - 1,
    color: COLORS.textLight,
    textTransform: "lowercase",
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.md,
    textTransform: "lowercase",
  },
  suggestionsScroll: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  suggestionItem: {
    width: 140,
    marginRight: SPACING.md,
  },
  suggestionImage: {
    width: 140,
    height: 140,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.backgroundLight,
    marginBottom: SPACING.sm,
  },
  suggestionName: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "500",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  suggestionFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  suggestionPrice: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.text,
  },
  suggestionAddButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  promotionCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.md,
  },
  promotionImage: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.md,
  },
  promotionContent: {
    flex: 1,
  },
  promotionText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "500",
    color: COLORS.text,
  },
  photoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.md,
  },
  photoIconContainer: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  photoContent: {
    flex: 1,
  },
  photoText: {
    fontSize: FONT_SIZES.xs + 1,
    color: COLORS.textLight,
    lineHeight: 18,
  },
  footer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.lg,
  },
  paymentMethodRow: {
    marginBottom: SPACING.md,
  },
  paymentMethodLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  paymentMethodSelector: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  paymentMethodText: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: "500",
    color: COLORS.text,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  totalLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "600",
    color: COLORS.text,
  },
  totalAmount: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    color: COLORS.text,
  },
  payButton: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: "hidden",
    ...SHADOWS.md,
  },
  payButtonDisabled: {
    opacity: 0.6,
  },
  payButtonGradient: {
    padding: SPACING.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  payButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.lg,
    fontWeight: "bold",
  },
  paymentOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  paymentOverlayBlur: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  paymentOverlayContent: {
    alignItems: "center",
    gap: SPACING.lg,
  },
  paymentOverlayIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
    ...SHADOWS.lg,
  },
  paymentOverlayText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "bold",
    color: COLORS.text,
  },
});

export default CartScreen;
