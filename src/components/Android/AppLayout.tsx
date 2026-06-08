import { ReactNode } from "react";
import { View } from "react-native";
import Sidebar from "./Sidebar";

interface Props {
  children: ReactNode;
}

export default function AppLayout({ children }: Props) {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        backgroundColor: "#F8FAFC",
      }}
    >
      <Sidebar />

      <View
        style={{
          flex: 1,
        }}
      >
        {children}
      </View>
    </View>
  );
}
