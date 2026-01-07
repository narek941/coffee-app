import React from "react";
import { View, Text } from "react-native";
import { styles } from "./HomeScreen.styles";

interface HomeScreenCategorySectionProps {
  title: string;
  hasCategories: boolean;
  renderCategoryProducts: () => React.ReactNode;
}

const HomeScreenCategorySection: React.FC<HomeScreenCategorySectionProps> = ({
  title,
  hasCategories,
  renderCategoryProducts,
}) => {
  if (!hasCategories) return null;

  return (
    <View style={styles.categorySection}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {renderCategoryProducts()}
    </View>
  );
};

export default HomeScreenCategorySection;


