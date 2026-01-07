import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { BlurView } from "expo-blur";
import Svg, { Path } from "react-native-svg";
import HeroblockComponent from "../components/Heroblock";
import SVGIcon from "../components/SVGIcon";
import { COLORS, SPACING } from "../utils/constants";
import { Heroblock } from "../types";
import { styles } from "./HomeScreen.styles";

interface HomeScreenHeroProps {
  heroblocks: Heroblock[];
  topInset: number;
  locationLabel: string;
  onPressHeroblockItem: (item: Heroblock) => void;
  onPressProfile: () => void;
}

const HomeScreenHero: React.FC<HomeScreenHeroProps> = ({
  heroblocks,
  topInset,
  locationLabel,
  onPressHeroblockItem,
  onPressProfile,
}) => {
  const hasHeroblocks = heroblocks.length > 0;

  return (
    <View style={styles.heroblockContainer}>
      {hasHeroblocks && (
        <HeroblockComponent items={heroblocks} onPressItem={onPressHeroblockItem} />
      )}

      {/* Location Info Overlay */}
      <View style={[styles.locationOverlay, { top: topInset + SPACING.md }]}>
        <View style={styles.locationBlur}>
          <Svg width={40} height={40} viewBox="0 0 48 48">
            <Path
              d="M1.14684 43C4.6094 43 11.2699 35.6117 14.8207 29.8996H14.9309C14.4678 31.7522 13.5856 33.9797 12.4167 35.7882C14.7104 36.8909 17.4672 37.3981 20.1799 37.3981C21.9443 37.3981 23.6645 37.1776 25.2745 36.7806V36.8909C24.5467 37.332 23.2234 37.9275 21.9884 38.3685C22.8485 39.78 25.7818 43 27.1492 43C27.7887 43 27.9872 42.3163 27.9872 41.3239C27.9872 39.7139 27.48 37.4643 27.0609 36.0969C31.2072 34.4869 34.1184 31.3993 35.7284 27.9147L35.6843 27.8706C34.8683 28.5763 33.8537 28.9071 32.8172 28.9071C31.1851 28.9071 29.531 28.0911 28.4945 26.6576H28.6048C29.4428 27.1207 30.325 27.3192 31.2734 27.3192C33.7214 27.3192 36.4341 25.8636 38 23.5699C37.3384 23.2612 37.0737 22.9083 37.0737 22.2687C37.0737 21.0557 38 16.5786 38 13.6895C38 9.6094 36.1474 5 31.0528 5C21.2165 5 11.3801 22.0702 5.75624 22.0702C5.05049 22.0702 4.76378 21.7174 4.76378 21.166C4.76378 18.6297 10.5862 11.7046 11.6889 11.7046C11.7992 11.7046 11.8433 11.7487 11.8433 11.8149C11.8433 12.4985 7.63088 16.3802 7.63088 17.5932C7.63088 17.8358 7.80731 17.9681 8.18224 17.9681C11.336 17.9681 18.7464 8.37435 18.7464 5.79396C18.7464 5.28671 18.4597 5 17.8642 5C16.0778 5 12.4608 7.49216 8.62333 11.3958H8.51306C10.0128 9.89611 11.7551 7.29367 11.7551 5.90424C11.7551 5.35287 11.4904 5 10.7185 5C7.10157 5 0 12.9396 0 16.7771C0 17.549 0.286709 17.9681 1.01451 17.9681C3.83749 17.9681 7.0354 11.7046 8.22635 11.7046C9.24086 11.7046 3.79338 15.5421 3.79338 22.9304C3.79338 26.0621 4.76378 28.8851 6.3076 30.8479C2.86709 34.9721 0 39.6698 0 41.8311C0 42.6692 0.419037 43 1.14684 43ZM25.7818 24.1654C25.7818 23.5479 26.267 23.0847 26.8624 23.0847C27.4579 23.0847 27.9211 23.5479 27.9211 24.1654C27.9211 24.7609 27.48 25.224 26.8624 25.224C26.2449 25.224 25.7818 24.7609 25.7818 24.1654Z"
              fill="#334CDB"
            />
          </Svg>
          <Text style={styles.locationText}>{locationLabel}</Text>
        </View>
      </View>

      {/* User Button */}
      <TouchableOpacity
        style={[styles.userButton, { top: topInset + SPACING.md }]}
        onPress={onPressProfile}
      >
        <BlurView intensity={40} tint="light" style={styles.userButtonBlur}>
          <SVGIcon name="person" size={20} color={COLORS.white} />
        </BlurView>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreenHero;


