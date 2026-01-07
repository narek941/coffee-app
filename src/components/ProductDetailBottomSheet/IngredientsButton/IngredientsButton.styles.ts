import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createIngredientsButtonStyles = () =>
  StyleSheet.create({
    ingredientsButtonContainer: {
      alignItems: "center",
      paddingVertical: SPACING.md,
      zIndex: 1,
    },
    ingredientsButtonPill: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.sm,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    ingredientsButtonPillText: {
      fontSize: 16,
      fontWeight: "600",
      color: "rgba(0, 0, 0, 0.8)",
      marginRight: SPACING.xs,
    },
  });

