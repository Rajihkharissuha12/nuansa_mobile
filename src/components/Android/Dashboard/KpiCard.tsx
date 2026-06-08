import { View, Text } from "react-native";

interface Props {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

export default function KpiCard({ title, value, icon, color }: Props) {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 160,
        backgroundColor: "#FFF",
        borderRadius: 24,
        padding: 18,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 12,

        elevation: 3,
      }}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 16,
          backgroundColor: color,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {icon}
      </View>

      <Text
        style={{
          marginTop: 12,
          color: "#64748B",
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          marginTop: 6,
        }}
      >
        {value}
      </Text>
    </View>
  );
}
