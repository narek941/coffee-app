import React, { useCallback, useMemo, useRef, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
  BottomSheetModal,
} from "@gorhom/bottom-sheet";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { useTranslation } from "../hooks/useTranslation";
import { createStyles } from "./ProductDetailBottomSheet.styles";
import { useProductDetail } from "./ProductDetailBottomSheet/hooks";
import {
  ProductHeader,
  NutritionalInfo,
  IngredientsButton,
  CustomizationButtons,
  VariantButtons,
  BottomBar,
  LoadingState,
  BackgroundGif,
} from "./ProductDetailBottomSheet/";

interface ProductDetailBottomSheetProps {
  visible: boolean;
  productId: string | null;
  onClose: () => void;
}

const BACKGROUND_GIF_URL =
  "https://i.pinimg.com/originals/9c/6a/74/9c6a744b49ca7330327d67245cc35883.gif";

const ProductDetailBottomSheet: React.FC<ProductDetailBottomSheetProps> = ({
  visible,
  productId,
  onClose,
}) => {
  const { addToCart } = useCart();
  const { t, currentLanguage } = useTranslation();
  const styles = useMemo(() => createStyles(), []);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const ingredientsSheetRef = useRef<BottomSheetModal>(null);
  const flavorsSheetRef = useRef<BottomSheetModal>(null);

  const {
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
    sizes,
    customizationButtons,
    flavorOptions,
    categoryOptions,
    temperatureOptions,
    sugarOptions,
    safeSugar,
    safeMilk,
    getCurrentPrice,
    selectVariant,
  } = useProductDetail(visible, productId);

  // Snap points
  const snapPoints = useMemo(() => ["95%"], []);

  useEffect(() => {
    if (visible) {
      // Open immediately without waiting for product or GIF to load
      const timer = setTimeout(() => {
        bottomSheetRef.current?.snapToIndex(0);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose]
  );

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  const handleAddToCart = () => {
    if (!product) return;
    const finalPrice = getCurrentPrice();

    const productWithPrice: Product = {
      ...product,
      price: finalPrice,
    };

    addToCart(
      productWithPrice,
      1,
      selectedSize || undefined,
      Object.keys(selectedCustomizations).length > 0
        ? selectedCustomizations
        : undefined
    );
    onClose();
  };

  const handleSelectFlavor = (flavorId: string, isSelected: boolean) => {
    const currentFlavors = selectedCustomizations.flavors || [];
    if (isSelected) {
      setSelectedCustomizations((prev) => ({
        ...prev,
        flavors: currentFlavors.filter((f) => f !== flavorId),
      }));
    } else {
      setSelectedCustomizations((prev) => ({
        ...prev,
        flavors: [...currentFlavors, flavorId],
      }));
    }
  };

  const handleCloseVariants = () => {
    setActiveCustomizationType(null);
    setActiveVariantType(null);
  };

  if (!visible || !productId) {
    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        enableDynamicSizing={false}
        animateOnMount={false}
      >
        <View />
      </BottomSheet>
    );
  }

  // Show sheet immediately even while loading
  if (!product && loading) {
    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={visible ? 0 : -1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        enableDynamicSizing={false}
        animateOnMount={true}
      >
        <LoadingState backgroundGifUrl={BACKGROUND_GIF_URL} />
      </BottomSheet>
    );
  }

  if (!product) {
    return null;
  }

  const currentPrice = getCurrentPrice();

  return (
    <>
      <BottomSheet
        ref={bottomSheetRef}
        index={visible ? 0 : -1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        enableDynamicSizing={false}
        animateOnMount={true}
      >
        <BackgroundGif backgroundGifUrl={BACKGROUND_GIF_URL} />

        <ProductHeader
          product={product}
          currentLanguage={currentLanguage}
          isFavorite={isFavorite}
          onToggleFavorite={() => setIsFavorite(!isFavorite)}
          onClose={onClose}
        />

        <BottomSheetScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <NutritionalInfo nutritionalInfo={product.nutritional_info} />

          <IngredientsButton
            composition={product.composition || []}
            onPress={() => ingredientsSheetRef.current?.present()}
            t={t}
          />
        </BottomSheetScrollView>

        {/* Variant Buttons - replaces customization buttons when selected */}
        <VariantButtons
          activeVariantType={activeVariantType}
          activeCustomizationType={activeCustomizationType}
          flavorOptions={flavorOptions}
          temperatureOptions={temperatureOptions}
          sugarOptions={sugarOptions}
          safeSugar={safeSugar}
          safeMilk={safeMilk}
          selectedCustomizations={selectedCustomizations}
          onSelectVariant={selectVariant}
          onSelectFlavor={handleSelectFlavor}
          onClose={handleCloseVariants}
        />

        {/* Customization Buttons - shown when no variant is active */}
        {customizationButtons.length > 0 && (
          <CustomizationButtons buttons={customizationButtons} />
        )}

        <BottomBar
          sizes={sizes}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          currentPrice={currentPrice}
          onAddToCart={handleAddToCart}
        />
      </BottomSheet>

      {/* Ingredients Bottom Sheet */}
      <BottomSheetModal
        ref={ingredientsSheetRef}
        snapPoints={["50%"]}
        enablePanDownToClose
        backgroundStyle={styles.variantSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
      >
        <View style={styles.ingredientsSheetContent}>
          <Text style={styles.ingredientsSheetTitle}>
            {t("product.ingredients") || "Ingredients"}
          </Text>
          {product.composition && product.composition.length > 0 ? (
            product.composition.map((ingredient, index) => (
              <View key={index} style={styles.ingredientItem}>
                <Text style={styles.ingredientText}>• {ingredient}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyStateText}>No ingredients listed</Text>
          )}
        </View>
      </BottomSheetModal>

      {/* Flavors/Add-ons Grid Bottom Sheet */}
      <BottomSheetModal
        ref={flavorsSheetRef}
        snapPoints={["70%"]}
        enablePanDownToClose
        enableDismissOnClose
        backgroundStyle={styles.variantSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={0.5}
            pressBehavior="close"
          />
        )}
      >
        <BottomSheetScrollView
          contentContainerStyle={styles.flavorsSheetContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.variantSheetTitle}>
            {activeCustomizationType === "iced_version"
              ? "Iced version"
              : activeCustomizationType === "healthy_addons"
              ? "Healthy add-ons"
              : activeCustomizationType === "cheese_foam"
              ? "Cheese foam & mousse"
              : "Cow milk"}
          </Text>

          {/* Flavor Grid */}
          {flavorOptions.length > 0 ? (
            <View style={styles.flavorGrid}>
              {flavorOptions.map((flavor) => {
                const isSelected = selectedCustomizations.flavors?.includes(
                  flavor.id
                );
                return (
                  <TouchableOpacity
                    key={flavor.id}
                    style={styles.flavorCard}
                    onPress={() => handleSelectFlavor(flavor.id, !!isSelected)}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.flavorIconContainer,
                        { backgroundColor: flavor.color },
                      ]}
                    >
                      <Text style={styles.flavorEmoji}>{flavor.icon}</Text>
                    </View>
                    <Text style={styles.flavorName}>{flavor.name}</Text>
                    <Text style={styles.flavorPrice}>+{flavor.price} ₽</Text>
                    <TouchableOpacity
                      style={styles.flavorAddButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleSelectFlavor(flavor.id, false);
                      }}
                    >
                      <Text style={styles.flavorAddButtonText}>+</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateText}>No options available</Text>
            </View>
          )}

          {/* Category Cards */}
          {categoryOptions.length > 0 && (
            <View style={styles.categoryGrid}>
              {categoryOptions.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={styles.categoryCard}
                  onPress={() => {
                    flavorsSheetRef.current?.dismiss();
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.categoryIconContainer}>
                    <Text style={styles.categoryPlusIcon}>+</Text>
                  </View>
                  <Text style={styles.categoryName}>{category.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </BottomSheetScrollView>
      </BottomSheetModal>
    </>
  );
};

export default ProductDetailBottomSheet;
