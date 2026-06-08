import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

import { Archive, History, Split } from "lucide-react-native";

import CartItem from "./CartItem";

export type CartItemType = {
  id: string;
  name: string;
  price: number;
  qty: number;
  note: string;
};

type Props = {
  cart: CartItemType[];

  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;

  onHold?: () => void;
  onRecall?: () => void;
  onSplit?: () => void;
};

export default function CartSection({
  cart,
  onIncrease,
  onDecrease,
  onDelete,
  onUpdateNote,
  onHold,
  onRecall,
  onSplit,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Keranjang</Text>

        <Text style={styles.subtitle}>{cart.length} Item</Text>
      </View>

      {cart.length === 0 ? (
        <Text
          style={{
            textAlign: "center",
            color: "#94A3B8",
            paddingVertical: 30,
          }}
        >
          Belum ada produk dipilih
        </Text>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={() => onIncrease(item.id)}
            onDecrease={() => onDecrease(item.id)}
            onDelete={() => onDelete(item.id)}
            onUpdateNote={(note) => onUpdateNote(item.id, note)}
          />
        ))
      )}

      <View style={styles.actionRow}>
        <Pressable style={styles.actionBtn} onPress={onHold}>
          <Archive size={18} color="#2563EB" />
          <Text style={styles.actionText}>Hold</Text>
        </Pressable>

        <Pressable style={styles.actionBtn} onPress={onRecall}>
          <History size={18} color="#2563EB" />
          <Text style={styles.actionText}>Recall</Text>
        </Pressable>

        <Pressable style={styles.actionBtn} onPress={onSplit}>
          <Split size={18} color="#2563EB" />
          <Text style={styles.actionText}>Split</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",

    borderRadius: 24,

    padding: 18,

    marginBottom: 16,
  },

  header: {
    marginBottom: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  subtitle: {
    color: "#64748B",
    marginTop: 4,
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,

    marginTop: 10,
  },

  actionBtn: {
    flex: 1,

    paddingVertical: 14,

    borderRadius: 14,

    backgroundColor: "#EFF6FF",

    alignItems: "center",

    justifyContent: "center",

    gap: 6,
  },

  actionText: {
    color: "#2563EB",
    fontWeight: "600",
  },
});
