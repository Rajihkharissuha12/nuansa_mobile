import React from "react";

import { View, Text, Image, Pressable, StyleSheet } from "react-native";

import { Plus } from "lucide-react-native";

import { formatCurrency } from "@/utils/currency";

interface Props {
  item: Product;
  isTablet?: boolean;
  onAdd?: (product: Product) => void;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  bestseller?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  note?: string;
  discount?: number;
}

export default function ProductCard({ item, isTablet, onAdd }: Props) {
  return (
    <View
      style={[
        styles.card,
        {
          width: isTablet ? "23%" : "48%",
        },
      ]}
    >
      <Image
        source={{
          uri: item.image,
        }}
        style={styles.image}
      />

      <View style={styles.content}>
        {item.bestseller && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>BEST SELLER</Text>
          </View>
        )}

        <Text numberOfLines={2} style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.stock}>Stok {item.stock}</Text>

        <Text style={styles.price}>{formatCurrency(item.price)}</Text>

        <Pressable onPress={() => onAdd?.(item)} style={styles.button}>
          <Plus size={18} color="#FFF" />

          <Text style={styles.buttonText}>Tambah</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 120,
  },

  content: {
    padding: 12,
  },

  badge: {
    backgroundColor: "#FEF3C7",
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 8,
  },

  badgeText: {
    color: "#D97706",
    fontSize: 11,
    fontWeight: "700",
  },

  name: {
    fontSize: 14,
    fontWeight: "700",
    minHeight: 40,
  },

  stock: {
    color: "#64748B",
    marginTop: 4,
  },

  price: {
    marginTop: 8,
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 16,
  },

  button: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "700",
  },
});
