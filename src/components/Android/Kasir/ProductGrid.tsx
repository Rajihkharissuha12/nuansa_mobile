import React from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import ProductCard, { Product } from "./ProductCard";

interface Props {
  products: Product[];
  onAdd: (product: Product) => void;
}

export default function ProductGrid({ products, onAdd }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            isTablet={isTablet}
            onAdd={onAdd}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
});
