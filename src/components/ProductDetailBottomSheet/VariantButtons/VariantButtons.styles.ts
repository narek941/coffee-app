import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createVariantButtonsStyles = (bottomInset: number = 0) =>
  StyleSheet.create({
    variantButtonsContainerBottom: {
      position: "absolute",
      bottom: bottomInset + 250,
      left: 0,
      right: 0,
      paddingHorizontal: SPACING.lg,
      paddingTop: SPACING.md,
      paddingBottom: SPACING.lg,
      zIndex: 999,
    },
    variantButtonsHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: SPACING.md,
    },
    variantButtonsTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: COLORS.white,
    },
    variantCloseButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      justifyContent: "center",
      alignItems: "center",
    },
    variantButtonsScroll: {
      paddingRight: SPACING.lg,
    },
    variantButton: {
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: 20,
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      marginRight: SPACING.sm,
      borderWidth: 1,
      borderColor: "rgba(255, 255, 255, 0.3)",
    },
    variantButtonActive: {
      backgroundColor: COLORS.white,
      borderColor: COLORS.white,
    },
    variantButtonText: {
      fontSize: 14,
      fontWeight: "600",
      color: COLORS.white,
    },
    variantButtonTextActive: {
      color: COLORS.text,
    },
  });
