import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

import { Wallet, QrCode, CreditCard } from "lucide-react-native";

interface Props {
  selected: string;
  onSelect: (method: string) => void;
}

export default function PaymentMethods({ selected, onSelect }: Props) {
  const methods = [
    {
      label: "Cash",
      icon: Wallet,
    },
    {
      label: "QRIS",
      icon: QrCode,
    },
    {
      label: "Debit",
      icon: CreditCard,
    },
    {
      label: "Kredit",
      icon: CreditCard,
    },
    {
      label: "E-Wallet",
      icon: Wallet,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Metode Pembayaran</Text>

      <View style={styles.grid}>
        {methods.map((item) => {
          const active = selected === item.label;

          const Icon = item.icon;

          return (
            <Pressable
              key={item.label}
              onPress={() => onSelect(item.label)}
              style={[styles.card, active && styles.activeCard]}
            >
              <Icon size={20} color={active ? "#2563EB" : "#64748B"} />

              <Text style={[styles.label, active && styles.activeLabel]}>
                {item.label}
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

    borderRadius: 24,

    padding: 18,

    marginBottom: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",

    marginBottom: 14,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",

    gap: 10,
  },

  card: {
    width: "48%",

    backgroundColor: "#F8FAFC",

    paddingVertical: 16,

    borderRadius: 16,

    alignItems: "center",

    gap: 8,
  },

  activeCard: {
    borderWidth: 1,

    borderColor: "#2563EB",

    backgroundColor: "#EFF6FF",
  },

  label: {
    fontWeight: "600",
  },

  activeLabel: {
    color: "#2563EB",
  },
});
