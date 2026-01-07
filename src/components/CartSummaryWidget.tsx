import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from "react-native";
import { BlurView } from "expo-blur";
import { useCart } from "../context/CartContext";
import { COLORS, SPACING, BORDER_RADIUS } from "../utils/constants";
import SVGIcon from "./SVGIcon";
import { useTranslation } from "../hooks/useTranslation";

const { width } = Dimensions.get("window");

interface CartSummaryWidgetProps {
  onPress?: () => void;
}

const CartSummaryWidget: React.FC<CartSummaryWidgetProps> = ({ onPress }) => {
  const { t } = useTranslation();
  const { cartItems, getTotalPrice, getTotalItems } = useCart();
  const [showWidget, setShowWidget] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    if (cartItems.length > 0) {
      setShowWidget(true);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 100,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowWidget(false);
      });
    }
  }, [cartItems.length]);

  if (!showWidget || cartItems.length === 0) {
    return null;
  }

  // Get last 3 products
  const lastProducts = cartItems.slice(-3).reverse();
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.widget}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <BlurView intensity={30} tint="light" style={styles.blur}>
          <View style={styles.content}>
            {/* Product Icons */}
            <View style={styles.productsContainer}>
              {lastProducts.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.productIcon,
                    { zIndex: lastProducts.length - index },
                    index > 0 && { marginLeft: -12 },
                  ]}
                >
                  {item.product.image_url ? (
                    <Image
                      source={{ uri: item.product.image_url }}
                      style={styles.productImage}
                    />
                  ) : (
                    <View style={styles.productPlaceholder}>
                      <SVGIcon name="cafe" size={16} color={COLORS.textLight} />
                    </View>
                  )}
                </View>
              ))}
            </View>

            {/* Summary Info */}
            <View style={styles.summary}>
              <Text style={styles.itemsText}>
                {totalItems}{" "}
                {totalItems === 1 ? t("cart.item") : t("cart.items")}
              </Text>
              <Text style={styles.priceText}>{totalPrice} ₽</Text>
            </View>

            {/* Arrow */}
            <SVGIcon name="chevron-forward" size={20} color={COLORS.text} />
          </View>
        </BlurView>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 80,
    left: SPACING.lg,
    right: SPACING.lg,
    zIndex: 1000,
  },
  widget: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: "hidden",
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  blur: {
    backgroundColor: COLORS.transparentLight,
    borderWidth: 1,
    borderColor: COLORS.transparentBlueLight,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
  },
  productsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  productIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.white,
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  productPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  summary: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  itemsText: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  priceText: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
  },
});

export default CartSummaryWidget;
