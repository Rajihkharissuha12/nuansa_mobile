import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

import { User, UtensilsCrossed } from "lucide-react-native";

export default function CustomerInfoCard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informasi Pesanan</Text>

      <Pressable style={styles.item}>
        <User size={18} color="#2563EB" />

        <View>
          <Text style={styles.label}>Customer</Text>

          <Text style={styles.value}>Walk In Customer</Text>
        </View>
      </Pressable>

      <Pressable style={styles.item}>
        <UtensilsCrossed size={18} color="#2563EB" />

        <View>
          <Text style={styles.label}>Meja</Text>

          <Text style={styles.value}>A-03</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",

    borderRadius: 20,

    padding: 16,

    marginBottom: 16,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",

    marginBottom: 14,
  },

  item: {
    flexDirection: "row",

    alignItems: "center",

    gap: 12,

    backgroundColor: "#F8FAFC",

    borderRadius: 14,

    padding: 14,

    marginBottom: 10,
  },

  label: {
    color: "#64748B",
    fontSize: 12,
  },

  value: {
    marginTop: 2,

    fontWeight: "600",

    color: "#0F172A",
  },
});
