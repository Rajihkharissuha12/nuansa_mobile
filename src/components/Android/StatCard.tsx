import { View, Text } from "react-native";

interface Props {
  title: string;
  value: string;
}

export default function StatCard({ title, value }: Props) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fff",
        padding: 18,
        borderRadius: 20,
        minHeight: 100,
        justifyContent: "center",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
      }}
    >
      <Text
        style={{
          color: "#64748B",
          fontSize: 14,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          marginTop: 8,
        }}
      >
        {value}
      </Text>
    </View>
  );
}
