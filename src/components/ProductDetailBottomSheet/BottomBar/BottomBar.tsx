import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Product } from "../../../types";
import { COLORS } from "../../../utils/constants";
import { createBottomBarStyles } from "./BottomBar.styles";
import { BlurView } from "expo-blur";

interface BottomBarProps {
  sizes: Product["sizes"];
  selectedSize: string;
  onSelectSize: (size: string) => void;
  currentPrice: number;
  onAddToCart: () => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
  currentPrice,
  onAddToCart,
}) => {
  const insets = useSafeAreaInsets();
  const styles = createBottomBarStyles(insets.bottom);
  const safeSizes = Array.isArray(sizes) ? sizes : [];

  return (
    <BlurView style={styles.bottomBar}>
      <View style={styles.sizeContainer}>
        {safeSizes.map((size) => {
          const sizeLabel = typeof size === "string" ? size : size.label;
          const sizeVolume = typeof size === "string" ? "" : size.volume;
          const isSelected = selectedSize === sizeLabel;

          return (
            <TouchableOpacity
              key={sizeLabel}
              style={[styles.sizeButton, isSelected && styles.sizeButtonActive]}
              onPress={() => onSelectSize(sizeLabel)}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.sizeLabel, isSelected && styles.sizeLabelActive]}
              >
                {sizeLabel}
              </Text>
              {sizeVolume && isSelected && (
                <Text style={styles.sizeVolume}>{sizeVolume}</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddToCart}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          style={styles.addButtonGradient}
        >
          <Text style={styles.addButtonText}>{currentPrice}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </BlurView>
  );
};
