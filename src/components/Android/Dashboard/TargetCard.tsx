import { View, Text } from "react-native";

interface Props {
  current: number;
  target: number;
}

export default function TargetCard({ current, target }: Props) {
  const percent = (current / target) * 100;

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
        }}
      >
        Target Bulanan
      </Text>

      <Text
        style={{
          marginTop: 14,
          fontSize: 24,
          fontWeight: "700",
        }}
      >
        {percent.toFixed(0)}%
      </Text>

      <View
        style={{
          marginTop: 16,
          height: 10,
          borderRadius: 999,
          backgroundColor: "#E2E8F0",
        }}
      >
        <View
          style={{
            width: `${percent}%`,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#2563EB",
          }}
        />
      </View>
    </View>
  );
}
