import { View, Text } from "react-native";

export default function TopProducts({ data }: any) {
  const max = data[0].sold;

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
        Produk Terlaris
      </Text>

      {data.map((item: any) => {
        const progress = (item.sold / max) * 100;

        return (
          <View
            key={item.name}
            style={{
              marginBottom: 14,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>{item.name}</Text>
              <Text>{item.sold}</Text>
            </View>

            <View
              style={{
                height: 8,
                marginTop: 8,
                borderRadius: 999,
                backgroundColor: "#E2E8F0",
              }}
            >
              <View
                style={{
                  width: `${progress}%`,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "#2563EB",
                }}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}
