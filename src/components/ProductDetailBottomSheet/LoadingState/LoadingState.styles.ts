import { StyleSheet, Dimensions } from "react-native";
import { COLORS, SPACING } from "../../../utils/constants";

const { width } = Dimensions.get("window");

export const createLoadingStateStyles = () =>
  StyleSheet.create({
    backgroundGif: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: width,
      height: "100%",
      zIndex: 0,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: SPACING.xl,
    },
  });

