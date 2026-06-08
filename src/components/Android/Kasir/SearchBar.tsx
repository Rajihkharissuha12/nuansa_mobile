import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

import { Search } from "lucide-react-native";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Search size={20} color="#64748B" />

      <TextInput
        placeholder="Cari produk..."
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,

    flexDirection: "row",
    alignItems: "center",
    gap: 10,

    marginBottom: 16,
  },

  input: {
    flex: 1,
    fontSize: 15,
  },
});
