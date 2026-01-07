import React from "react";
import { View, Image, ActivityIndicator } from "react-native";
import { COLORS } from "../../../utils/constants";
import { createLoadingStateStyles } from "./LoadingState.styles";

interface LoadingStateProps {
  backgroundGifUrl: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  backgroundGifUrl,
}) => {
  const styles = createLoadingStateStyles();

  return (
    <>
      <Image
        source={{ uri: backgroundGifUrl }}
        style={styles.backgroundGif as any}
        resizeMode="cover"
      />
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    </>
  );
};

