import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import { View, Text } from "react-native";

export default function InternetStatus() {
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setConnected(!!state.isConnected && state.isInternetReachable !== false);
    });

    return () => unsubscribe();
  }, []);

  if (connected) return null;

  return (
    <View
      style={{
        position: "absolute",
        bottom: 20,
        right: 20,
        backgroundColor: "#dc2626",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 999,
        zIndex: 9999,
      }}
    >
      <Text
        style={{
          color: "white",
          fontWeight: "600",
        }}
      >
        Internet Terputus
      </Text>
    </View>
  );
}
