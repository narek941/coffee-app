import React, { useEffect } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolate,
} from "react-native-reanimated";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../utils/constants";

const { width } = Dimensions.get("window");
const TAB_ICON_SIZE = 22;
const TAB_BAR_PADDING = 12;
const TAB_COUNT = 3; // Home, Cart, Profile
const TAB_WIDTH = (width - TAB_BAR_PADDING * 2) / TAB_COUNT;

// Calculate tab bar height dynamically
export const getTabBarHeight = (insets: { bottom: number }) => {
  const baseHeight = 56;
  const safeAreaBottom = insets.bottom || (Platform.OS === "ios" ? 34 : 24);
  return baseHeight + safeAreaBottom;
};

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const tabBarHeight = getTabBarHeight(insets);
  const translateX = useSharedValue(0);

  useEffect(() => {
    const activeIndex = state.index;
    if (activeIndex !== -1) {
      translateX.value = withSpring(activeIndex * TAB_WIDTH, {
        damping: 25,
        stiffness: 400,
        mass: 0.8,
        overshootClamping: true,
      });
    }
  }, [state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const TabButton: React.FC<{
    route: any;
    index: number;
    isFocused: boolean;
  }> = ({ route, index, isFocused }) => {
    const { options } = descriptors[route.key];

    const iconStyle = useAnimatedStyle(() => {
      const xPosition = index * TAB_WIDTH;
      const distance = Math.abs(translateX.value - xPosition);

      const scaleValue = interpolate(
        distance,
        [0, TAB_WIDTH],
        [1.15, 0.85],
        Extrapolate.CLAMP
      );

      const opacity = interpolate(
        distance,
        [0, TAB_WIDTH],
        [1, 0.65],
        Extrapolate.CLAMP
      );

      return {
        transform: [{ scale: scaleValue }],
        opacity,
      };
    });

    const onPress = () => {
      const event = navigation.emit({
        type: "tabPress",
        target: route.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name);
      }
    };

    const onLongPress = () => {
      navigation.emit({
        type: "tabLongPress",
        target: route.key,
      });
    };

    // Get icon name
    let iconName: keyof typeof Ionicons.glyphMap = "home-outline";
    if (route.name === "Home") {
      iconName = isFocused ? "home" : "home-outline";
    } else if (route.name === "Menu") {
      iconName = isFocused ? "cafe" : "cafe-outline";
    } else if (route.name === "Cart") {
      iconName = isFocused ? "cart" : "cart-outline";
    } else if (route.name === "Profile") {
      iconName = isFocused ? "person" : "person-outline";
    }

    return (
      <AnimatedTouchable
        key={route.key}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={options.tabBarAccessibilityLabel}
        onPress={onPress}
        onLongPress={onLongPress}
        style={styles.tab}
        activeOpacity={0.7}
      >
        <Animated.View style={iconStyle}>
          <Ionicons
            name={iconName}
            size={TAB_ICON_SIZE}
            color={isFocused ? COLORS.white : COLORS.textLight}
            style={styles.icon}
          />
        </Animated.View>
      </AnimatedTouchable>
    );
  };

  return (
    <View
      style={[styles.wrapper, { bottom: insets.bottom, height: tabBarHeight }]}
    >
      <BlurView intensity={30} tint="dark" style={styles.absolute} />
      <View style={styles.container}>
        <Animated.View style={[styles.indicator, indicatorStyle]} />
        {state.routes.map((route, index) => (
          <TabButton
            key={route.key}
            route={route}
            index={index}
            isFocused={state.index === index}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: TAB_BAR_PADDING,
    right: TAB_BAR_PADDING,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: COLORS.textDark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  container: {
    flexDirection: "row",
    minHeight: 56,
    paddingBottom: Platform.OS === "ios" ? 0 : 8,
    backgroundColor: COLORS.backgroundOverlay, // rgba(34, 39, 46, 0.3) - dark gray (#22272E) with 30% opacity
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.transparentLight, // rgba(242, 247, 249, 0.3) - light gray (#F2F7F9) with 30% opacity
    alignItems: "center",
    justifyContent: "center",
  },
  indicator: {
    position: "absolute",
    width: TAB_WIDTH - 12,
    height: 40,
    backgroundColor: COLORS.primary, // #253FD9 - main blue color
    borderRadius: 20,
    left: 6,
    top: 8,
    shadowColor: COLORS.white,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  tab: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  icon: {
    width: 28,
    height: 28,
    textAlign: "center",
    textAlignVertical: "center",
  },
});

export default CustomTabBar;
