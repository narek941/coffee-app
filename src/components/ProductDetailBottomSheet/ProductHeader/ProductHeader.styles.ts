import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

export const createProductHeaderStyles = () =>
  StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: SPACING.lg,
      paddingTop: SPACING.md,
      paddingBottom: SPACING.sm,
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
    },
    headerButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      overflow: "hidden",
    },
    headerButtonBlur: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: COLORS.white,
      flex: 1,
      textAlign: "center",
    },
  });
