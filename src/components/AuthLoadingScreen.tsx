import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { COLORS } from "../utils/constants";
import DigitcupLogo from "./DigitcupLogo";

const AuthLoadingScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <DigitcupLogo size={80} showText={true} />
      <ActivityIndicator
        size="large"
        color={COLORS.primary}
        style={styles.loader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  loader: {
    marginTop: 32,
  },
});

export default AuthLoadingScreen;
