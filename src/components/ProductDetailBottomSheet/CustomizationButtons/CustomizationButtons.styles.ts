import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createCustomizationButtonsStyles = (bottomInset: number = 0) =>
  StyleSheet.create({
    customizationSectionBottom: {
      position: "absolute",
      bottom: bottomInset + 140,
      left: 0,
      right: 0,
      paddingHorizontal: SPACING.sm,
      paddingVertical: SPACING.sm,
      zIndex: 998,
    },
    customizationScroll: {
      paddingRight: SPACING.sm,
    },
    customizationCard: {
      width: 60,
      alignItems: "center",
      marginRight: SPACING.sm,
      paddingVertical: SPACING.sm,
    },
    customizationIconContainer: {
      width: 60,
      height: 60,
      borderRadius: 20,
      backgroundColor: COLORS.white,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.sm,
      shadowColor: COLORS.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
    customizationPlusIcon: {
      fontSize: 32,
      fontWeight: "300",
      color: COLORS.text,
    },
    customizationEmojiIcon: {
      fontSize: 40,
    },
    customizationLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: COLORS.white,
      textAlign: "center",
      paddingHorizontal: SPACING.xs,
    },
  });
