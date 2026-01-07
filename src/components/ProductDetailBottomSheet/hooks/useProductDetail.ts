import { useState, useEffect, useMemo, useCallback } from "react";
import { Product } from "../../../types";
import { fetchProductById } from "../../../lib/supabase-helpers";

export interface SelectedCustomizations {
  temperature?: string;
  sugar?: string;
  milk?: string;
  ice_version?: boolean;
  flavors?: string[];
  addons?: string[];
}

export const useProductDetail = (
  visible: boolean,
  productId: string | null
) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedCustomizations, setSelectedCustomizations] =
    useState<SelectedCustomizations>({});
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeVariantType, setActiveVariantType] = useState<
    "temperature" | "sugar" | "milk" | null
  >(null);
  const [activeCustomizationType, setActiveCustomizationType] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (visible && productId) {
      loadProduct();
      setSelectedCustomizations({});
      setIsFavorite(false);
    }
  }, [visible, productId]);

  const loadProduct = async () => {
    if (!productId) return;
    setLoading(true);
    try {
      const prod = await fetchProductById(productId);
      setProduct(prod);
      if (prod?.sizes && prod.sizes.length > 0) {
        const firstSize = prod.sizes[0];
        setSelectedSize(
          typeof firstSize === "string" ? firstSize : firstSize.label
        );
      }
    } catch (error) {
      console.error("Error loading product:", error);
    } finally {
      setLoading(false);
    }
  };

  // Get product data safely
  const customizations = product?.customizations || {};
  const sizes = Array.isArray(product?.sizes) ? product.sizes : [];
  const calories = product?.nutritional_info?.calories || 0;

  // Ensure customizations properties are arrays
  const safeExtras = Array.isArray(customizations.extras)
    ? customizations.extras
    : [];
  const safeMilk = Array.isArray(customizations.milk)
    ? customizations.milk
    : [];
  const safeSugar = Array.isArray(customizations.sugar)
    ? customizations.sugar
    : [];

  // Build customization buttons based on available product data
  const customizationButtons = useMemo(() => {
    if (!product) return [];
    const buttons = [];

    // Temperature - always available for hot drinks
    buttons.push({
      id: "temperature",
      label: "Temperature",
      icon: "🌡️",
      onPress: () => {
        setActiveVariantType(
          activeVariantType === "temperature" ? null : "temperature"
        );
      },
    });

    // Sugar - always available
    if (safeSugar.length > 0) {
      buttons.push({
        id: "sugar",
        label: "Sugar",
        icon: "🍬",
        onPress: () => {
          setActiveVariantType(activeVariantType === "sugar" ? null : "sugar");
        },
      });
    } else {
      // Show default sugar options if not in product data
      buttons.push({
        id: "sugar",
        label: "Sugar",
        icon: "🍬",
        onPress: () => {
          setActiveVariantType(activeVariantType === "sugar" ? null : "sugar");
        },
      });
    }

    // Milk options - show if milk customizations are available
    if (safeMilk.length > 0) {
      buttons.push({
        id: "milk",
        label: "Milk",
        icon: "🥛",
        onPress: () => {
          setActiveVariantType(activeVariantType === "milk" ? null : "milk");
        },
      });
    }

    // Iced version - only show if available
    if (customizations.ice_version) {
      buttons.push({
        id: "iced_version",
        label: "Iced version",
        icon: "❄️",
        onPress: () => {
          setActiveCustomizationType(
            activeCustomizationType === "iced_version" ? null : "iced_version"
          );
        },
      });
    }

    // Healthy add-ons - show if extras are available
    if (safeExtras.length > 0) {
      buttons.push({
        id: "healthy_addons",
        label: "Add-ons",
        icon: "+",
        onPress: () => {
          setActiveCustomizationType(
            activeCustomizationType === "healthy_addons"
              ? null
              : "healthy_addons"
          );
        },
      });
    }

    // Cheese foam & mousse - only show if available
    if (customizations.cheese_foam) {
      buttons.push({
        id: "cheese_foam",
        label: "Foam",
        icon: "☁️",
        onPress: () => {
          setActiveCustomizationType(
            activeCustomizationType === "cheese_foam" ? null : "cheese_foam"
          );
        },
      });
    }

    // Syrups - if extras contain syrup-like items
    const hasSyrups = safeExtras.some(
      (extra) =>
        typeof extra === "string" &&
        (extra.toLowerCase().includes("сироп") ||
          extra.toLowerCase().includes("syrup") ||
          extra.toLowerCase().includes("ваниль") ||
          extra.toLowerCase().includes("карамель") ||
          extra.toLowerCase().includes("шоколад"))
    );
    if (hasSyrups) {
      buttons.push({
        id: "syrups",
        label: "Syrups",
        icon: "🍯",
        onPress: () => {
          setActiveCustomizationType(
            activeCustomizationType === "syrups" ? null : "syrups"
          );
        },
      });
    }

    return buttons;
  }, [
    product,
    customizations,
    safeExtras,
    safeMilk,
    safeSugar,
    activeCustomizationType,
    activeVariantType,
  ]);

  // Get options for the active customization type
  const flavorOptions = useMemo(() => {
    if (!activeCustomizationType || !product) return [];

    switch (activeCustomizationType) {
      case "iced_version":
        return [
          { id: "iced", name: "Iced", icon: "❄️", color: "#87CEEB", price: 0 },
          {
            id: "extra_ice",
            name: "Extra ice",
            icon: "🧊",
            color: "#B0E0E6",
            price: 0,
          },
        ];
      case "healthy_addons":
        return safeExtras.length > 0
          ? safeExtras.map((extra, index) => ({
              id: `extra_${index}`,
              name: typeof extra === "string" ? extra : "Add-on",
              icon: "🌿",
              color: "#90EE90",
              price: 0,
            }))
          : [
              {
                id: "protein",
                name: "Protein",
                icon: "💪",
                color: "#FF6B6B",
                price: 50,
              },
              {
                id: "vitamins",
                name: "Vitamins",
                icon: "💊",
                color: "#4ECDC4",
                price: 30,
              },
              {
                id: "fiber",
                name: "Fiber",
                icon: "🌾",
                color: "#FFE66D",
                price: 20,
              },
            ];
      case "cheese_foam":
        return [
          {
            id: "cheese_foam",
            name: "Cheese foam",
            icon: "🧀",
            color: "#FFD700",
            price: 50,
          },
          {
            id: "mousse",
            name: "Mousse",
            icon: "☁️",
            color: "#FFFFFF",
            price: 40,
          },
          {
            id: "whipped_cream",
            name: "Whipped cream",
            icon: "🍦",
            color: "#FFF8DC",
            price: 30,
          },
        ];
      case "syrups":
        const syrupExtras = safeExtras.filter(
          (extra) =>
            typeof extra === "string" &&
            (extra.toLowerCase().includes("сироп") ||
              extra.toLowerCase().includes("syrup") ||
              extra.toLowerCase().includes("ваниль") ||
              extra.toLowerCase().includes("карамель") ||
              extra.toLowerCase().includes("шоколад"))
        );
        if (syrupExtras.length > 0) {
          return syrupExtras.map((extra, index) => ({
            id: `syrup_${index}`,
            name: typeof extra === "string" ? extra : "Syrup",
            icon: "🍯",
            color: "#FFA500",
            price: 30,
          }));
        }
        return [
          {
            id: "vanilla",
            name: "Vanilla",
            icon: "🌿",
            color: "#FFF8DC",
            price: 30,
          },
          {
            id: "caramel",
            name: "Caramel",
            icon: "🍮",
            color: "#D2691E",
            price: 30,
          },
          {
            id: "chocolate",
            name: "Chocolate",
            icon: "🍫",
            color: "#8B4513",
            price: 30,
          },
          {
            id: "hazelnut",
            name: "Hazelnut",
            icon: "🥜",
            color: "#DEB887",
            price: 30,
          },
        ];
      default:
        return [];
    }
  }, [activeCustomizationType, product, safeExtras, safeMilk]);

  // Category options for extras
  const categoryOptions = useMemo(() => {
    if (!product) return [];
    const categories = [];
    if (safeExtras.length > 0) {
      categories.push({ id: "toppings", name: "Toppings" });
      categories.push({ id: "syrups", name: "Syrups" });
    }
    return categories;
  }, [product, safeExtras]);

  // Variant options - use product data when available
  const temperatureOptions = ["Hotter", "Standard", "Warm"];
  const sugarOptions =
    safeSugar.length > 0
      ? safeSugar.map((s) => (typeof s === "string" ? s : String(s)))
      : ["No sugar", "1 spoon", "2 spoons", "3 spoons"];

  const getCurrentPrice = useCallback(() => {
    if (!product) return 0;
    let basePrice = product.price;

    if (product.sizes && product.sizes.length > 0) {
      const size = product.sizes.find(
        (s) => (typeof s === "string" ? s : s.label) === selectedSize
      );
      if (size && typeof size !== "string") {
        basePrice = size.price;
      }
    }

    return basePrice;
  }, [product, selectedSize]);

  const selectVariant = useCallback(
    (value: string) => {
      if (activeVariantType === "temperature") {
        setSelectedCustomizations((prev) => ({ ...prev, temperature: value }));
      } else if (activeVariantType === "sugar") {
        setSelectedCustomizations((prev) => ({ ...prev, sugar: value }));
      } else if (activeVariantType === "milk") {
        setSelectedCustomizations((prev) => ({ ...prev, milk: value }));
      }
    },
    [activeVariantType]
  );

  return {
    product,
    loading,
    selectedSize,
    setSelectedSize,
    selectedCustomizations,
    setSelectedCustomizations,
    isFavorite,
    setIsFavorite,
    activeVariantType,
    setActiveVariantType,
    activeCustomizationType,
    setActiveCustomizationType,
    customizations,
    sizes,
    calories,
    safeExtras,
    safeMilk,
    safeSugar,
    customizationButtons,
    flavorOptions,
    categoryOptions,
    temperatureOptions,
    sugarOptions,
    getCurrentPrice,
    selectVariant,
  };
};

