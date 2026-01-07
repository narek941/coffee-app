import React from "react";
import Svg, { Path, Circle } from "react-native-svg";

interface IconProps {
  size?: number;
  color?: string;
}

export const TemperatureIcon: React.FC<IconProps> = ({
  size = 24,
  color = "#FF6B35",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 1.1.9 2 2 2s2-.9 2-2v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm0 2c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5z"
      fill={color}
    />
    <Circle cx="12" cy="9" r="2" fill={color} />
  </Svg>
);

export const SugarIcon: React.FC<IconProps> = ({
  size = 24,
  color = "#FFD700",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke={color}
      strokeWidth="2"
      fill="none"
    />
  </Svg>
);

export const MilkIcon: React.FC<IconProps> = ({
  size = 24,
  color = "#FFFFFF",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 2h12v4H6V2zm0 6h12v14H6V8z" fill={color} />
    <Path d="M8 10h8v2H8v-2zm0 4h8v2H8v-2z" fill={color} opacity="0.5" />
  </Svg>
);

