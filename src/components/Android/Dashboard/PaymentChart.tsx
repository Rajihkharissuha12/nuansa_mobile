import { PieChart } from "react-native-chart-kit";

export default function PaymentChart() {
  const data = [
    {
      name: "QRIS",
      amount: 1200000,
      color: "#2563EB",
      legendFontColor: "#334155",
      legendFontSize: 12,
    },
    {
      name: "Cash",
      amount: 900000,
      color: "#22C55E",
      legendFontColor: "#334155",
      legendFontSize: 12,
    },
    {
      name: "Debit",
      amount: 250000,
      color: "#F59E0B",
      legendFontColor: "#334155",
      legendFontSize: 12,
    },
  ];

  return (
    <PieChart
      data={data}
      width={350}
      height={220}
      accessor="amount"
      backgroundColor="transparent"
      paddingLeft="15"
      absolute
    />
  );
}
