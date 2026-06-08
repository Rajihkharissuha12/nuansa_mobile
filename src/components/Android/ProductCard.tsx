import { Pressable, Text } from "react-native";

export default function ProductCard({ item, onPress }: any) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 20,
        width: 180,
      }}
    >
      <Text
        style={{
          fontSize: 40,
        }}
      >
        {item.emoji}
      </Text>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          marginTop: 10,
        }}
      >
        {item.name}
      </Text>

      <Text>Rp {item.price.toLocaleString()}</Text>
    </Pressable>
  );
}
