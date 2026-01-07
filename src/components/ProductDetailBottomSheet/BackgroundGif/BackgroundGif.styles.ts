import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const createBackgroundGifStyles = () =>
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
  });

