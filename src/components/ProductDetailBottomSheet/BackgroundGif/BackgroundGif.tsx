import React from "react";
import { Image } from "react-native";
import { createBackgroundGifStyles } from "./BackgroundGif.styles";

interface BackgroundGifProps {
  backgroundGifUrl: string;
}

export const BackgroundGif: React.FC<BackgroundGifProps> = ({
  backgroundGifUrl,
}) => {
  const styles = createBackgroundGifStyles();

  return (
    <Image
      source={{ uri: backgroundGifUrl }}
      style={styles.backgroundGif as any}
      resizeMode="cover"
    />
  );
};

