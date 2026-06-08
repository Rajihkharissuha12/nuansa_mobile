import { View, Text } from "react-native";

export default function SalesChart() {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        height: 260,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginBottom: 20,
        }}
      >
        Grafik Penjualan
      </Text>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Chart Area</Text>
      </View>
    </View>
  );
}
