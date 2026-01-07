export const COLORS = {
  // Primary colors from blue palette
  primary: "#5483B3", // Medium blue - main color
  primaryDark: "#021024", // Very dark navy blue
  primaryLight: "#052659", // Deep blue
  secondary: "#7DA0CA", // Light blue
  accent: "#C1E8FF", // Very light sky blue

  // Background colors - main app background and variants
  background: "#F2F7F9", // Soft light blue/grey - main background
  backgroundLight: "#FFFFFF", // White
  backgroundDark: "#021024", // Very dark navy blue
  backgroundCard: "#FFFFFF", // White
  backgroundOverlay: "rgba(2, 16, 36, 0.3)", // Dark navy with transparency
  backgroundOverlayLight: "rgba(193, 232, 255, 0.3)", // Light sky blue with transparency

  // Text colors
  white: "#FFFFFF",
  text: "#021024", // Very dark navy blue - high contrast
  textLight: "#5483B3", // Medium blue for secondary text
  textSecondary: "#052659", // Deep blue
  textDark: "#021024", // Very dark navy blue

  // UI colors
  success: "#34C759",
  error: "#FF3B30",
  border: "rgba(84, 131, 179, 0.2)", // Medium blue with transparency
  cardBackground: "rgba(255, 255, 255, 0.95)", // White with slight transparency
  shadow: "rgba(2, 16, 36, 0.1)",
  overlay: "rgba(2, 16, 36, 0.6)",

  // Transparent variants
  transparent: "transparent",
  transparentDark: "rgba(2, 16, 36, 0.4)", // Dark navy with 40% opacity
  transparentLight: "rgba(255, 255, 255, 0.5)", // White with 50% opacity
  transparentMedium: "rgba(2, 16, 36, 0.5)", // Dark navy with 50% opacity
  transparentBlue: "rgba(84, 131, 179, 0.1)", // Medium blue with 10% opacity
  transparentBlueLight: "rgba(125, 160, 202, 0.2)", // Light blue with 20% opacity
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
};

export const SHADOWS = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
