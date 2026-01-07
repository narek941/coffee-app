import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createBottomBarStyles = (bottomInset: number = 0) =>
  StyleSheet.create({
    bottomBar: {
      position: "absolute",
      bottom: bottomInset,
      left: 0,
      right: 0,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.md,
      paddingBottom: SPACING.lg + bottomInset,
      zIndex: 1000,
      elevation: 10,
    },
    sizeContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    sizeButton: {
      width: 60,
      height: 60,
      borderRadius: 35,
      backgroundColor: "rgba(255, 255, 255, 0.15)",
      marginRight: SPACING.sm,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: "transparent",
    },
    sizeButtonActive: {
      backgroundColor: COLORS.white,
      borderColor: COLORS.white,
    },
    sizeLabel: {
      fontSize: 20,
      fontWeight: "bold",
      color: COLORS.white,
    },
    sizeLabelActive: {
      color: COLORS.text,
    },
    sizeVolume: {
      fontSize: 11,
      color: COLORS.textLight,
      marginTop: 4,
      fontWeight: "500",
    },
    addButton: {
      borderRadius: 30,
      overflow: "hidden",
      minWidth: 160,
    },
    addButtonGradient: {
      paddingVertical: SPACING.md + 4,
      paddingHorizontal: SPACING.xl,
      alignItems: "center",
      justifyContent: "center",
    },
    addButtonText: {
      color: COLORS.white,
      fontSize: 17,
      fontWeight: "bold",
    },
  });
