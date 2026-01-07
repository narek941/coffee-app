import { StyleSheet, Dimensions } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS } from "../utils/constants";

const { width } = Dimensions.get("window");

export const createStyles = () =>
  StyleSheet.create({
    sheetBackground: {
      backgroundColor: "transparent",
      borderTopLeftRadius: BORDER_RADIUS.xl,
      borderTopRightRadius: BORDER_RADIUS.xl,
      overflow: "hidden",
    },
    handleIndicator: {
      backgroundColor: COLORS.textLight,
      width: 40,
      height: 4,
    },
    scrollContent: {
      paddingTop: 60,
      paddingBottom: 200,
      zIndex: 1,
      minHeight: "100%",
    },
    variantSheetBackground: {
      backgroundColor: COLORS.backgroundLight,
      borderTopLeftRadius: BORDER_RADIUS.xl,
      borderTopRightRadius: BORDER_RADIUS.xl,
    },
    variantSheetTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: COLORS.text,
      marginBottom: SPACING.lg,
    },
    ingredientsSheetContent: {
      padding: SPACING.lg,
      paddingBottom: SPACING.xl,
    },
    ingredientsSheetTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: COLORS.text,
      marginBottom: SPACING.lg,
    },
    ingredientItem: {
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      marginBottom: SPACING.xs,
      borderRadius: BORDER_RADIUS.sm,
      backgroundColor: COLORS.backgroundLight,
    },
    ingredientText: {
      fontSize: 15,
      color: COLORS.text,
    },
    flavorGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "flex-start",
      marginTop: SPACING.lg,
      paddingHorizontal: SPACING.xs,
    },
    flavorCard: {
      width: (width - SPACING.lg * 2 - SPACING.md * 2) / 3,
      marginBottom: SPACING.lg,
      marginHorizontal: SPACING.xs,
      alignItems: "center",
      backgroundColor: "rgba(97, 64, 51, 0.4)",
      borderRadius: 20,
      padding: SPACING.md,
      minHeight: 140,
    },
    flavorIconContainer: {
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.sm,
    },
    flavorEmoji: {
      fontSize: 24,
    },
    flavorName: {
      fontSize: 13,
      fontWeight: "600",
      color: COLORS.white,
      marginBottom: SPACING.xs,
      textAlign: "center",
    },
    flavorPrice: {
      fontSize: 11,
      color: "rgba(255, 255, 255, 0.8)",
      marginBottom: SPACING.sm,
      textAlign: "center",
    },
    flavorAddButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: COLORS.white,
      justifyContent: "center",
      alignItems: "center",
      marginTop: SPACING.xs,
    },
    flavorAddButtonText: {
      fontSize: 18,
      fontWeight: "bold",
      color: COLORS.text,
    },
    categoryGrid: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: SPACING.lg,
    },
    categoryCard: {
      flex: 1,
      marginHorizontal: SPACING.sm,
      alignItems: "center",
      backgroundColor: "rgba(97, 64, 51, 0.6)",
      borderRadius: 20,
      padding: SPACING.lg,
      minHeight: 120,
    },
    categoryIconContainer: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.md,
    },
    categoryPlusIcon: {
      fontSize: 32,
      fontWeight: "300",
      color: COLORS.text,
    },
    categoryName: {
      fontSize: 14,
      fontWeight: "600",
      color: COLORS.white,
    },
    flavorsSheetContent: {
      padding: SPACING.lg,
      paddingBottom: SPACING.xl,
    },
    emptyStateContainer: {
      padding: SPACING.xl,
      alignItems: "center",
      justifyContent: "center",
    },
    emptyStateText: {
      fontSize: 16,
      color: COLORS.textLight,
      textAlign: "center",
    },
  });
