import { View, Text } from "react-native";

interface Item {
  name: string;
  stock: number;
}

export default function StockList({ data }: { data: Item[] }) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 20,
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

      {data.map((item, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingVertical: 10,
          }}
        >
          <Text>{item.name}</Text>
          <Text>{item.stock}</Text>
        </View>
      ))}
    </View>
  );
}
