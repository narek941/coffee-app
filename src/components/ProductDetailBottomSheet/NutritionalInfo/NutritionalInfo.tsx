import React from "react";
import { View, Text } from "react-native";
import { BlurView } from "expo-blur";
import { Product } from "../../../types";
import { createNutritionalInfoStyles } from "./NutritionalInfo.styles";

interface NutritionalInfoProps {
  nutritionalInfo: Product["nutritional_info"];
}

export const NutritionalInfo: React.FC<NutritionalInfoProps> = ({
  nutritionalInfo,
}) => {
  const styles = createNutritionalInfoStyles();

  if (!nutritionalInfo) return null;

  return (
    <BlurView intensity={40} tint="light" style={styles.nutritionalRow}>
      {nutritionalInfo.caffeine !== undefined && (
        <View style={styles.nutritionalItem}>
          <Text style={styles.nutritionalValue}>
            {nutritionalInfo.caffeine} mg
          </Text>
          <Text style={styles.nutritionalLabel}>caffeine</Text>
        </View>
      )}
      {nutritionalInfo.calories !== undefined && (
        <View style={styles.nutritionalItem}>
          <Text style={styles.nutritionalValue}>
            {nutritionalInfo.calories} kcal
          </Text>
          <Text style={styles.nutritionalLabel}>energy</Text>
        </View>
      )}
      {nutritionalInfo.proteins !== undefined && (
        <View style={styles.nutritionalItem}>
          <Text
            style={[styles.nutritionalValue, styles.nutritionalValueActive]}
          >
            {nutritionalInfo.proteins} g
          </Text>
          <Text style={styles.nutritionalLabel}>protein</Text>
        </View>
      )}
      {nutritionalInfo.fats !== undefined && (
        <View style={styles.nutritionalItem}>
          <Text style={styles.nutritionalValue}>{nutritionalInfo.fats} g</Text>
          <Text style={styles.nutritionalLabel}>fas</Text>
        </View>
      )}
      {nutritionalInfo.carbs !== undefined && (
        <View style={styles.nutritionalItem}>
          <Text style={styles.nutritionalValue}>{nutritionalInfo.carbs} g</Text>
          <Text style={styles.nutritionalLabel}>carbs</Text>
        </View>
      )}
    </BlurView>
  );
};

