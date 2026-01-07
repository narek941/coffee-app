import React from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { TYPOGRAPHY, TypographyVariant } from "../utils/typography";

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  weight?: TextStyle["fontWeight"];
  size?: number;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body",
  color,
  weight,
  size,
  style,
  children,
  ...props
}) => {
  const baseStyle = TYPOGRAPHY[variant];
  
  const textStyle: TextStyle = {
    fontSize: size || baseStyle.fontSize,
    fontWeight: weight || baseStyle.fontWeight,
    color: color || baseStyle.color,
    lineHeight: baseStyle.lineHeight,
  };

  return (
    <Text style={[textStyle, style]} {...props}>
      {children}
    </Text>
  );
};

export default Typography;

