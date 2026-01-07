import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { createIngredientsButtonStyles } from "./IngredientsButton.styles";

interface IngredientsButtonProps {
  composition: string[];
  onPress: () => void;
  t: (key: string) => string;
}

export const IngredientsButton: React.FC<IngredientsButtonProps> = ({
  composition,
  onPress,
  t,
}) => {
  const styles = createIngredientsButtonStyles();

  if (!composition || composition.length === 0) return null;

  return (
    <View style={styles.ingredientsButtonContainer}>
      <TouchableOpacity
        style={styles.ingredientsButtonPill}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={styles.ingredientsButtonPillText}>
          {t("product.ingredients") || "Ingredients"}
        </Text>
        <Ionicons name="chevron-down" size={16} color="rgba(0, 0, 0, 0.8)" />
      </TouchableOpacity>
    </View>
  );
};

