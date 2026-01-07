import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Product } from "../../../types";
import { COLORS } from "../../../utils/constants";
import { createProductHeaderStyles } from "./ProductHeader.styles";

interface ProductHeaderProps {
  product: Product;
  currentLanguage: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  product,
  currentLanguage,
  isFavorite,
  onToggleFavorite,
  onClose,
}) => {
  const styles = createProductHeaderStyles();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={onToggleFavorite}
        activeOpacity={0.7}
      >
        <BlurView intensity={40} tint="light" style={styles.headerButtonBlur}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={20}
            color={isFavorite ? COLORS.error : COLORS.white}
          />
        </BlurView>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>
        {currentLanguage === "hy"
          ? product.name_hy || product.name
          : product.name}
      </Text>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={onClose}
        activeOpacity={0.7}
      >
        <BlurView intensity={40} tint="light" style={styles.headerButtonBlur}>
          <Ionicons name="close" size={20} color={COLORS.white} />
        </BlurView>
      </TouchableOpacity>
    </View>
  );
};
