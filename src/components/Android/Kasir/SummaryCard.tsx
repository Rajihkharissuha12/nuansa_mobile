import React from "react";

import { View, Text, Pressable, StyleSheet } from "react-native";

import { CreditCard, Printer, RotateCcw } from "lucide-react-native";

import { CartItemType } from "./CartSection";
import { formatCurrency } from "@/utils/currency";

type Props = {
  cart: CartItemType[];

  orderType: "Dine In" | "Take Away" | "Delivery";

  taxPercent?: number;

  discount?: number;

  serviceCharge?: number;

  onRefund?: () => void;

  onPrint?: () => void;

  onCheckout?: () => void;
};

export default function SummaryCard({
  cart,
  orderType,
  taxPercent = 10,
  discount = 0,
  serviceCharge = 0,
  onRefund,
  onPrint,
  onCheckout,
}: Props) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );

  const PACKING_FEE_PER_ITEM = 1000;

  const packingFee =
    orderType === "Take Away"
      ? cart.reduce((total, item) => total + item.qty * PACKING_FEE_PER_ITEM, 0)
      : 0;

  const tax = ((subtotal - discount) * taxPercent) / 100;

  const grandTotal = subtotal - discount + tax + serviceCharge + packingFee;

  function Row({
    label,
    value,
    bold,
  }: {
    label: string;
    value: string;
    bold?: boolean;
  }) {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            fontWeight: bold ? "700" : "400",
          }}
        >
          {label}
        </Text>

        <Text
          style={{
            fontWeight: bold ? "700" : "500",
          }}
        >
          {value}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ringkasan Transaksi</Text>

      <Row label="Subtotal" value={formatCurrency(subtotal)} />

      {discount > 0 && (
        <Row label="Diskon" value={`- ${formatCurrency(discount)}`} />
      )}

      {packingFee > 0 && (
        <Row label="Biaya Bungkus" value={formatCurrency(packingFee)} />
      )}

      {orderType === "Take Away" && (
        <Text style={{ fontSize: 12, color: "#64748B" }}>
          Packing fee: {cart.length} item × 1.000
        </Text>
      )}

      <Row label={`Pajak ${taxPercent}%`} value={formatCurrency(tax)} />

      {serviceCharge > 0 && (
        <Row label="Service" value={formatCurrency(serviceCharge)} />
      )}

      <View style={styles.divider} />

      <Row label="Grand Total" value={formatCurrency(grandTotal)} bold />

      <View style={styles.actionRow}>
        <Pressable style={styles.smallBtn} onPress={onRefund}>
          <RotateCcw size={18} color="#475569" />
          <Text>Refund</Text>
        </Pressable>

        <Pressable style={styles.smallBtn} onPress={onPrint}>
          <Printer size={18} color="#475569" />
          <Text>Cetak</Text>
        </Pressable>
      </View>

      <Pressable style={styles.payBtn} onPress={onCheckout}>
        <CreditCard size={20} color="#FFF" />

        <Text style={styles.payText}>Bayar {formatCurrency(grandTotal)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 18,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 10,
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },

  smallBtn: {
    flex: 1,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    gap: 6,

    paddingVertical: 12,

    borderRadius: 14,

    backgroundColor: "#F8FAFC",
  },

  payBtn: {
    marginTop: 14,

    backgroundColor: "#2563EB",

    borderRadius: 16,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",

    gap: 10,
  },

  payText: {
    color: "#FFF",

    fontWeight: "700",

    fontSize: 16,
  },
});
