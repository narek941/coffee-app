import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createNutritionalInfoStyles = () =>
  StyleSheet.create({
    nutritionalRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.lg,
      zIndex: 1,
    },
    nutritionalItem: {
      alignItems: "center",
    },
    nutritionalValue: {
      fontSize: 16,
      fontWeight: "bold",
      color: COLORS.white,
      marginBottom: SPACING.xs / 2,
    },
    nutritionalValueActive: {
      textDecorationLine: "underline",
      textDecorationColor: COLORS.primary,
    },
    nutritionalLabel: {
      fontSize: 11,
      color: "rgba(255, 255, 255, 0.7)",
      textTransform: "lowercase",
    },
  });

