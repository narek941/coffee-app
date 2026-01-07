import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createCustomizationButtonsStyles } from "./CustomizationButtons.styles";

export interface CustomizationButton {
  id: string;
  label: string;
  icon: string;
  onPress: () => void;
}

interface CustomizationButtonsProps {
  buttons: CustomizationButton[];
}

export const CustomizationButtons: React.FC<CustomizationButtonsProps> = ({
  buttons,
}) => {
  const insets = useSafeAreaInsets();
  const styles = createCustomizationButtonsStyles(insets.bottom);

  if (buttons.length === 0) return null;

  return (
    <View style={styles.customizationSectionBottom}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.customizationScroll}
      >
        {buttons.map((button) => (
          <TouchableOpacity
            key={button.id}
            style={styles.customizationCard}
            onPress={button.onPress}
            activeOpacity={0.7}
          >
            {button.icon === "+" ? (
              <View style={styles.customizationIconContainer}>
                <Text style={styles.customizationPlusIcon}>+</Text>
              </View>
            ) : (
              <View style={styles.customizationIconContainer}>
                <Text style={styles.customizationEmojiIcon}>{button.icon}</Text>
              </View>
            )}
            <Text style={styles.customizationLabel}>{button.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
