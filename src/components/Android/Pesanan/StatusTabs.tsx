import React from "react";
import { ScrollView, Pressable, Text, StyleSheet } from "react-native";

interface Props {
  items: string[];
  selected: string;
  onSelect: (value: string) => void;
}

export default function StatusTabs({ items, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{
        flexGrow: 0,
      }}
      contentContainerStyle={{
        gap: 10,
        paddingBottom: 12,
        alignItems: "center",
      }}
    >
      {items.map((item) => {
        const active = selected === item;

        return (
          <Pressable
            key={item}
            onPress={() => onSelect(item)}
            style={[styles.tab, active && styles.activeTab]}
          >
            <Text style={[styles.text, active && styles.activeText]}>
              {item}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tab: {
    height: 40,

    paddingHorizontal: 18,

    borderRadius: 999,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#FFF",

    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  activeTab: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  text: {
    fontWeight: "600",
    color: "#475569",
  },

  activeText: {
    color: "#FFF",
  },
});
