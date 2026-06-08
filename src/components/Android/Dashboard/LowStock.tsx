import { View, Text } from "react-native";

export default function LowStock({ data }: any) {
  return (
    <View
      style={{
        backgroundColor: "#FFF",
        borderRadius: 24,
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginBottom: 16,
        }}
      >
        Stok Menipis
      </Text>

      {data.map((item: any) => (
        <View
          key={item.name}
          style={{
            backgroundColor: "#FEF2F2",
            padding: 14,
            borderRadius: 14,
            marginBottom: 10,
          }}
        >
          <Text
            style={{
              fontWeight: "600",
            }}
          >
            {item.name}
          </Text>

          <Text
            style={{
              color: "#DC2626",
            }}
          >
            Tersisa {item.stock}
          </Text>
        </View>
      ))}
    </View>
  );
}
