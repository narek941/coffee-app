import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../../utils/constants";
import { SelectedCustomizations } from "../hooks/useProductDetail";
import { createVariantButtonsStyles } from "./VariantButtons.styles";

interface VariantButtonsProps {
  activeVariantType: "temperature" | "sugar" | "milk" | null;
  activeCustomizationType: string | null;
  flavorOptions: Array<{
    id: string;
    name: string;
    icon: string;
    color: string;
    price: number;
  }>;
  temperatureOptions: string[];
  sugarOptions: string[];
  safeSugar: (string | number)[];
  safeMilk: (string | number)[];
  selectedCustomizations: SelectedCustomizations;
  onSelectVariant: (value: string) => void;
  onSelectFlavor: (flavorId: string, isSelected: boolean) => void;
  onClose: () => void;
}

export const VariantButtons: React.FC<VariantButtonsProps> = ({
  activeVariantType,
  activeCustomizationType,
  flavorOptions,
  temperatureOptions,
  sugarOptions,
  safeSugar,
  safeMilk,
  selectedCustomizations,
  onSelectVariant,
  onSelectFlavor,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const styles = createVariantButtonsStyles(insets.bottom);

  if (!activeVariantType && !activeCustomizationType) return null;

  const getTitle = () => {
    if (activeCustomizationType) {
      switch (activeCustomizationType) {
        case "iced_version":
          return "Iced version";
        case "healthy_addons":
          return "Healthy add-ons";
        case "cheese_foam":
          return "Cheese foam & mousse";
        default:
          return "Options";
      }
    }
    switch (activeVariantType) {
      case "temperature":
        return "Temperature";
      case "sugar":
        return "Sugar";
      case "milk":
        return "Milk";
      default:
        return "";
    }
  };

  return (
    <View style={styles.variantButtonsContainerBottom}>
      <View style={styles.variantButtonsHeader}>
        <Text style={styles.variantButtonsTitle}>{getTitle()}</Text>
        <TouchableOpacity
          style={styles.variantCloseButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.variantButtonsScroll}
      >
        {activeCustomizationType && flavorOptions.length > 0
          ? flavorOptions.map((flavor) => {
              const isSelected = selectedCustomizations.flavors?.includes(
                flavor.id
              );
              return (
                <TouchableOpacity
                  key={flavor.id}
                  style={[
                    styles.variantButton,
                    isSelected && styles.variantButtonActive,
                  ]}
                  onPress={() => onSelectFlavor(flavor.id, !!isSelected)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.variantButtonText,
                      isSelected && styles.variantButtonTextActive,
                    ]}
                  >
                    {flavor.name}
                  </Text>
                </TouchableOpacity>
              );
            })
          : (() => {
              let options: string[] = [];
              if (activeVariantType === "temperature") {
                options = temperatureOptions;
              } else if (activeVariantType === "sugar") {
                options =
                  safeSugar.length > 0 ? safeSugar.map(String) : sugarOptions;
              } else if (activeVariantType === "milk") {
                options = safeMilk.map(String);
              }

              return options.map((option) => {
                const isSelected =
                  activeVariantType === "temperature"
                    ? selectedCustomizations.temperature === option
                    : activeVariantType === "sugar"
                    ? selectedCustomizations.sugar === option
                    : selectedCustomizations.milk === option;

                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.variantButton,
                      isSelected && styles.variantButtonActive,
                    ]}
                    onPress={() => onSelectVariant(option)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.variantButtonText,
                        isSelected && styles.variantButtonTextActive,
                      ]}
                    >
                      {String(option)}
                    </Text>
                  </TouchableOpacity>
                );
              });
            })()}
      </ScrollView>
    </View>
  );
};
