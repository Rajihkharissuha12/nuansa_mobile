import { Slot } from "expo-router";
import { View } from "react-native";
import Sidebar from "@/components/Android/Sidebar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MainLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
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
          <Slot />
        </View>
      </View>
    </SafeAreaView>
  );
}
