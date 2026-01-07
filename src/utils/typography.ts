import { TextStyle } from "react-native";
import { COLORS, FONT_SIZES } from "./constants";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "body"
  | "bodySmall"
  | "caption"
  | "label"
  | "button"
  | "price"
  | "priceLarge";

export interface TypographyStyle {
  fontSize: number;
  fontWeight: TextStyle["fontWeight"];
  color: string;
  lineHeight?: number;
}

export const TYPOGRAPHY: Record<TypographyVariant, TypographyStyle> = {
  h1: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    color: COLORS.text,
    lineHeight: 40,
  },
  h2: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    color: COLORS.text,
    lineHeight: 32,
  },
  h3: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 28,
  },
  body: {
    fontSize: FONT_SIZES.md,
    fontWeight: "400",
    color: COLORS.text,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "400",
    color: COLORS.text,
    lineHeight: 20,
  },
  caption: {
    fontSize: FONT_SIZES.xs,
    fontWeight: "400",
    color: COLORS.textLight,
    lineHeight: 16,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 20,
  },
  button: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.white,
    lineHeight: 24,
  },
  price: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.primary,
    lineHeight: 24,
  },
  priceLarge: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    color: COLORS.primary,
    lineHeight: 32,
  },
};

export const getTypographyStyle = (variant: TypographyVariant): TextStyle => {
  const style = TYPOGRAPHY[variant];
  return {
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    color: style.color,
    lineHeight: style.lineHeight,
  };
};

