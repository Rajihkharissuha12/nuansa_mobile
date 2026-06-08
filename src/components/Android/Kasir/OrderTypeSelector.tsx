import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

interface Props {
  value: "Dine In" | "Take Away" | "Delivery";

  onChange: (value: "Dine In" | "Take Away" | "Delivery") => void;
}

export default function OrderTypeSelector({ value, onChange }: Props) {
  const options = ["Dine In", "Take Away", "Delivery"] as const;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tipe Pesanan</Text>

      <View style={styles.row}>
        {options.map((item) => {
          const active = value === item;

          return (
            <Pressable
              key={item}
              onPress={() => onChange(item)}
              style={[styles.button, active && styles.activeButton]}
            >
              <Text style={[styles.buttonText, active && styles.activeText]}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>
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
    fontWeight: "700",
    marginBottom: 12,
    fontSize: 15,
  },

  row: {
    flexDirection: "row",
    gap: 10,
  },

  button: {
    flex: 1,

    paddingVertical: 12,

    borderRadius: 14,

    backgroundColor: "#F8FAFC",

    alignItems: "center",
  },

  activeButton: {
    backgroundColor: "#2563EB",
  },

  buttonText: {
    fontWeight: "600",
    color: "#334155",
  },

  activeText: {
    color: "#FFF",
  },
});
