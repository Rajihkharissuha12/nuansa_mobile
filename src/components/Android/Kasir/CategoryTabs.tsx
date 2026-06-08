import React from "react";
import { ScrollView, Pressable, Text, StyleSheet } from "react-native";

interface Props {
  categories: string[];
  selectedCategory: string;
  onSelect: (value: string) => void;
}

export default function CategoryTabs({
  categories,
  selectedCategory,
  onSelect,
}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: 10,
        paddingBottom: 16,
      }}
    >
      {categories.map((item) => {
        const active = selectedCategory === item;

        return (
          <Pressable
            key={item}
            onPress={() => onSelect(item)}
            style={[styles.tab, active && styles.activeTab]}
          >
            <Text style={[styles.tabText, active && styles.activeTabText]}>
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
    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 999,

    backgroundColor: "#FFF",

    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  activeTab: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
  },

  activeTabText: {
    color: "#FFF",
  },
});
