import React, { useState } from "react";
import { View, Text } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function SalesChart() {
  const [width, setWidth] = useState(300);

  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    value: number;
  } | null>(null);

  return (
    <View
      style={{
        width: "100%",
        position: "relative",
      }}
      onLayout={(e) => {
        setWidth(e.nativeEvent.layout.width);
      }}
    >
      <LineChart
        width={width}
        height={240}
        data={{
          labels: [
            "Sen",
            "Sel",
            "Rab",
            "Kam",
            "Jum",
            "Sab",
            "Min",
            "Sen",
            "Sel",
            "Rabu",
            "Kamis",
            "Jumat",
          ],
          datasets: [
            {
              data: [
                1800000, 2200000, 1700000, 2500000, 2800000, 3200000, 2900000,
              ],
            },
          ],
        }}
        bezier
        chartConfig={{
          backgroundGradientFrom: "#FFF",
          backgroundGradientTo: "#FFF",
          color: (opacity = 1) => `rgba(37,99,235,${opacity})`,
          labelColor: () => "#64748B",
        }}
        onDataPointClick={(data) => {
          setTooltip({
            x: data.x,
            y: data.y,
            value: data.value,
          });
        }}
      />

      {tooltip && (
        <View
          style={{
            position: "absolute",
            left: tooltip.x - 50,
            top: tooltip.y - 60,
            backgroundColor: "#111827",
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#FFF",
              fontWeight: "600",
            }}
          >
            Rp {tooltip.value.toLocaleString("id-ID")}
          </Text>
        </View>
      )}
    </View>
  );
}
