import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Product } from "../types";
import { styles } from "./HomeScreen.styles";

interface HomeScreenProductsRowProps {
  title: string;
  products: Product[];
  renderProductCard: (product: Product) => React.ReactNode;
}

const HomeScreenProductsRow: React.FC<HomeScreenProductsRowProps> = ({
  title,
  products,
  renderProductCard,
}) => {
  if (!products.length) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.productsList}
      >
        {products.map((product) => renderProductCard(product))}
      </ScrollView>
    </View>
  );
};

export default HomeScreenProductsRow;


