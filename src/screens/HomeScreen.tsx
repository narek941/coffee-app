import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Text,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { TabView, TabBar } from "react-native-tab-view";
import { useCart } from "../context/CartContext";
import CartSummaryWidget from "../components/CartSummaryWidget";
import {
  RootStackParamList,
  Product,
  Category,
  Story,
  Heroblock,
} from "../types";
import {
  fetchFeaturedProducts,
  fetchProducts,
  fetchCategories,
  fetchStories,
  fetchHeroblocks,
  fetchProductsByCategoryId,
} from "../lib/supabase-helpers";
import ProductDetailBottomSheet from "../components/ProductDetailBottomSheet";
import ProfileBottomSheet from "../components/ProfileBottomSheet";
import { COLORS } from "../utils/constants";
import { useTranslation } from "../hooks/useTranslation";
import { styles } from "./HomeScreen.styles";
import {
  FOR_YOU_COUNT,
  NEW_ITEMS_START,
  NEW_ITEMS_COUNT,
  WORTH_TRYING_START,
  WORTH_TRYING_COUNT,
} from "./HomeScreen.constants";
import { CategoryRoute } from "./HomeScreen.utils";
import HomeScreenHero from "./HomeScreenHero";
import HomeScreenStories from "./HomeScreenStories";
import HomeScreenProductsRow from "./HomeScreenProductsRow";

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const initialLayout = { width: Dimensions.get("window").width };

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const insets = useSafeAreaInsets();
  const { cartItems } = useCart();
  const { t, currentLanguage } = useTranslation();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [heroblocks, setHeroblocks] = useState<Heroblock[]>([]);
  const [loading, setLoading] = useState(true);

  // Category data
  const [categoryRoutes, setCategoryRoutes] = useState<CategoryRoute[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<
    Record<string, Product[]>
  >({});

  // Main tab view state
  const [tabIndex, setTabIndex] = useState(0);

  // Get all active heroblocks (not filtered by category)
  const allHeroblocks = heroblocks.filter((hb) => hb.is_active);

  // Bottom Sheet states
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [productBottomSheetVisible, setProductBottomSheetVisible] =
    useState(false);
  const [profileBottomSheetVisible, setProfileBottomSheetVisible] =
    useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [products, allProds, cats, storiesData, heroblocksData] =
        await Promise.all([
          fetchFeaturedProducts(),
          fetchProducts(),
          fetchCategories(),
          fetchStories(),
          fetchHeroblocks(),
        ]);
      setFeaturedProducts(products);
      setAllProducts(allProds);
      setCategories(cats);
      setStories(storiesData);
      setHeroblocks(heroblocksData);

      // Setup category routes
      const routes: CategoryRoute[] = [{ key: "all", title: t("common.all") }];
      cats.forEach((cat) => {
        // Use name_hy for Armenian, name for Russian/English
        const categoryName =
          currentLanguage === "hy"
            ? cat.name_hy || cat.name
            : currentLanguage === "en"
            ? cat.name
            : cat.name;
        routes.push({
          key: cat.id,
          title: categoryName,
          id: cat.id,
        });
      });
      setCategoryRoutes(routes);

      // Load products for each category
      const productsByCategory: Record<string, Product[]> = {
        all: allProds,
      };
      for (const cat of cats) {
        try {
          const catProducts = await fetchProductsByCategoryId(cat.id);
          productsByCategory[cat.id] = catProducts;
        } catch (error) {
          productsByCategory[cat.id] = [];
        }
      }
      setCategoryProducts(productsByCategory);
    } catch (error) {
      console.error("Error loading home data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductPress = (productId: string) => {
    setSelectedProductId(productId);
    setProductBottomSheetVisible(true);
  };

  const handleHeroblockPress = (item: Heroblock) => {
    if (item.link_type === "product" && item.link_target_id) {
      handleProductPress(item.link_target_id);
    } else if (item.link_type === "category" && item.link_target_id) {
      // In the future we could scroll to the matching category row
      // based on item.link_target_id if desired.
    } else if (item.link_url) {
      // Handle external link if needed
    }
  };

  const renderProductCard = (product: Product, isGrid: boolean = false) => {
    const basePrice =
      product.sizes && product.sizes.length > 0
        ? typeof product.sizes[0] === "string"
          ? product.price
          : product.sizes[0].price
        : product.price;

    const cardContent = (
      <>
        <View style={styles.productImageContainer}>
          {product.image_url && (
            <Image
              source={{ uri: product.image_url }}
              style={styles.productImage}
            />
          )}
        </View>
        <BlurView intensity={20} tint="light" style={styles.productCardBlur}>
          <View style={styles.productInfo}>
            <Text style={styles.productName} numberOfLines={2}>
              {currentLanguage === "hy"
                ? product.name_hy || product.name
                : product.name}
            </Text>
            <Text style={styles.productPrice}>{basePrice} ₽</Text>
          </View>
        </BlurView>
      </>
    );

    if (isGrid) {
      // For grid layout, return just the content (TouchableOpacity is in the wrapper)
      return <View style={styles.productCard}>{cardContent}</View>;
    }

    // For horizontal scroll, wrap in TouchableOpacity
    return (
      <TouchableOpacity
        key={product.id}
        style={styles.productCard}
        onPress={() => handleProductPress(product.id)}
        activeOpacity={0.9}
      >
        {cardContent}
      </TouchableOpacity>
    );
  };

  // Simple derived product groups for mock tab content (hooks must be before any early returns)
  const coffeeProducts = useMemo(
    () => allProducts.filter((p) => p.category_name === "Кофе"),
    [allProducts]
  );

  const notCoffeeProducts = useMemo(
    () =>
      allProducts.filter((p) => p.category_name && p.category_name !== "Кофе"),
    [allProducts]
  );

  const waffleProducts = useMemo(
    () =>
      allProducts.filter(
        (p) =>
          p.category_name === "Выпечка" ||
          p.name.toLowerCase().includes("ваф") ||
          (p.description || "").toLowerCase().includes("waffle")
      ),
    [allProducts]
  );

  const foodProducts = useMemo(
    () =>
      allProducts.filter((p) =>
        ["Десерты", "Выпечка", "Сэндвичи"].includes(p.category_name || "")
      ),
    [allProducts]
  );

  const tabRoutes = useMemo(
    () => [
      { key: "forYou", title: t("home.forYou") || "For You" },
      { key: "season", title: "Season of wonder" },
      { key: "coffee", title: "Coffee" },
      { key: "notCoffee", title: "Not coffee" },
      { key: "waffle", title: "Wafle" },
      { key: "food", title: "Food" },
    ],
    [t]
  );

  const getHeroblocksForTab = (key: string): Heroblock[] => {
    if (!allHeroblocks.length) return [];
    const tabCount = tabRoutes.length || 1;
    const perTab = Math.max(1, Math.ceil(allHeroblocks.length / tabCount));
    const index = tabRoutes.findIndex((r) => r.key === key);
    const start = Math.max(0, index) * perTab;
    return allHeroblocks.slice(start, start + perTab);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const forYouProducts = featuredProducts.slice(0, FOR_YOU_COUNT);
  const newProducts = featuredProducts.slice(
    NEW_ITEMS_START,
    NEW_ITEMS_START + NEW_ITEMS_COUNT
  );
  const worthTryingProducts = featuredProducts.slice(
    WORTH_TRYING_START,
    WORTH_TRYING_START + WORTH_TRYING_COUNT
  );

  const renderTabContent = (
    tabTitle: string,
    heroblocksForTab: Heroblock[],
    rows: Array<{ title: string; products: Product[] }>
  ) => (
    <ScrollView
      style={styles.scrollView}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
    >
      <HomeScreenHero
        heroblocks={heroblocksForTab}
        topInset={insets.top}
        locationLabel={t("home.location")}
        onPressHeroblockItem={handleHeroblockPress}
        onPressProfile={() => setProfileBottomSheetVisible(true)}
      />

      {/* Simple banner for the tab */}
      <View style={styles.bannerContainer}>
        <View style={styles.bannerCard}>
          <Text style={styles.bannerTitle}>{tabTitle}</Text>
          <Text style={styles.bannerSubtitle}>
            {t("home.specialOffers") ||
              "Discover our curated drinks and snacks"}
          </Text>
        </View>
      </View>

      <HomeScreenStories
        stories={stories}
        onPressStory={(story) => navigation.navigate("StoryView", { story })}
      />

      {rows.map((row) => (
        <HomeScreenProductsRow
          key={row.title}
          title={row.title}
          products={row.products}
          renderProductCard={(product) => renderProductCard(product)}
        />
      ))}
    </ScrollView>
  );

  const renderScene = ({
    route,
  }: {
    route: { key: string; title: string };
  }) => {
    const heroblocksForTab = getHeroblocksForTab(route.key);
    switch (route.key) {
      case "forYou":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: t("home.forYou") || "For You", products: forYouProducts },
          { title: t("home.newItems") || "New items", products: newProducts },
        ]);
      case "season":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: "Winter specials", products: featuredProducts },
        ]);
      case "coffee":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: "Signature coffee", products: coffeeProducts },
        ]);
      case "notCoffee":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: "Tea & more", products: notCoffeeProducts },
        ]);
      case "waffle":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: "Wafle treats", products: waffleProducts },
        ]);
      case "food":
        return renderTabContent(route.title, heroblocksForTab, [
          { title: "Food", products: foodProducts },
        ]);
      default:
        return renderTabContent(route.title, heroblocksForTab, [
          { title: t("home.forYou") || "For You", products: forYouProducts },
        ]);
    }
  };

  return (
    <View style={styles.container}>
      <TabView
        navigationState={{ index: tabIndex, routes: tabRoutes }}
        renderScene={renderScene}
        onIndexChange={setTabIndex}
        initialLayout={initialLayout}
        renderTabBar={() => null}
      />

      {/* Product Detail Bottom Sheet */}
      <ProductDetailBottomSheet
        visible={productBottomSheetVisible}
        productId={selectedProductId}
        onClose={() => {
          setProductBottomSheetVisible(false);
          setSelectedProductId(null);
        }}
      />

      {/* Profile Bottom Sheet */}
      <ProfileBottomSheet
        visible={profileBottomSheetVisible}
        onClose={() => setProfileBottomSheetVisible(false)}
        onLogin={() => {
          navigation.navigate("Login");
        }}
      />

      {/* Cart Summary Widget */}
      <CartSummaryWidget onPress={() => navigation.navigate("Cart")} />
    </View>
  );
};

export default HomeScreen;
