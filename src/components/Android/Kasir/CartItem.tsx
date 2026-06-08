import React from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";

import { Minus, Plus, Trash2 } from "lucide-react-native";

type Props = {
  item: {
    id: string;
    name: string;
    price: number;
    qty: number;
    note: string;
  };

  onIncrease: () => void;
  onDecrease: () => void;
  onDelete: () => void;
  onUpdateNote: (note: string) => void;
};

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onDelete,
  onUpdateNote,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.price}>
            Rp{item.price.toLocaleString("id-ID")}
          </Text>
        </View>

        <Pressable onPress={onDelete}>
          <Trash2 size={18} color="#EF4444" />
        </Pressable>
      </View>

      <View style={styles.qtyRow}>
        <Pressable style={styles.qtyButton} onPress={onDecrease}>
          <Minus size={16} />
        </Pressable>

        <Text style={styles.qtyText}>{item.qty}</Text>

        <Pressable style={styles.qtyButton} onPress={onIncrease}>
          <Plus size={16} />
        </Pressable>
      </View>

      <TextInput
        placeholder="Tambah catatan..."
        value={item.note}
        onChangeText={onUpdateNote}
        style={styles.noteInput}
        multiline
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
  },

  price: {
    marginTop: 4,
    color: "#64748B",
    fontSize: 13,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  qtyButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },

  qtyText: {
    width: 50,
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  noteInput: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
    color: "#0F172A",
  },
});
