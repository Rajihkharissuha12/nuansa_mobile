import { View, Text } from "react-native";

export default function InsightCard() {
  return (
    <View
      style={{
        backgroundColor: "#EFF6FF",
        borderRadius: 24,
        padding: 20,
      }}
    >
      <Text
        style={{
          fontWeight: "700",
          fontSize: 18,
          marginBottom: 12,
        }}
      >
        Insight Hari Ini
      </Text>

      <Text>• Penjualan naik 12% dibanding kemarin</Text>

      <Text>• Produk terlaris Es Kopi Susu</Text>

      <Text>• QRIS mendominasi transaksi</Text>

      <Text>• Susu UHT perlu restock</Text>
    </View>
  );
}
