import { View, Text, Pressable, FlatList, Alert } from "react-native";

import {
  getPairedPrinters,
  connectPrinter,
  sendText,
} from "@/services/printer.service";

import { useState } from "react";
import { requestBluetoothPermissions } from "@/services/bluetooth-permission";

export default function PrinterScreen() {
  const [devices, setDevices] = useState<any[]>([]);

  const [connectedDevice, setConnectedDevice] = useState<any>(null);

  const loadDevices = async () => {
    const result = await getPairedPrinters();

    const granted = await requestBluetoothPermissions();

    if (!granted) {
      Alert.alert("Permission", "Bluetooth permission diperlukan");
      return;
    }

    const devices = await getPairedPrinters();

    setDevices(result);
  };

  const handleConnect = async (device: any) => {
    if (connectedDevice) return;

    try {
      setConnectedDevice(true);

      const connected = await connectPrinter(device.address);

      console.log("CONNECTED", connected);

      setConnectedDevice(connected);

      Alert.alert("Success", `Terhubung ke ${device.name}`);
    } catch (error) {
      console.log("CONNECT ERROR", error);

      Alert.alert("Error", String(error));
    }
  };

  const handleTestConnection = () => {
    if (!connectedDevice) {
      Alert.alert("Printer belum connect");
      return;
    }

    Alert.alert("Success", "Printer aktif");
  };

  const handlePrint = async () => {
    if (!connectedDevice) {
      Alert.alert("Printer belum connect");
      return;
    }

    const receipt = `
================================
        NUANSA KASIR
================================

TEST PRINT

1x Latte       25000
1x Cake        35000

--------------------------------

TOTAL          60000

Terima Kasih

\n\n\n
`;

    try {
      await sendText(receipt);

      Alert.alert("Success", "Print berhasil");
    } catch {
      Alert.alert("Error", "Print gagal");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 24,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Printer Thermal
      </Text>

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <Pressable
          onPress={loadDevices}
          style={{
            backgroundColor: "#2563EB",
            padding: 14,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
            }}
          >
            Cari Printer
          </Text>
        </Pressable>

        <Pressable
          onPress={handleTestConnection}
          style={{
            backgroundColor: "#16A34A",
            padding: 14,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
            }}
          >
            Test Connection
          </Text>
        </Pressable>

        <Pressable
          onPress={handlePrint}
          style={{
            backgroundColor: "#EA580C",
            padding: 14,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
            }}
          >
            Test Print
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.address}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleConnect(item)}
            style={{
              backgroundColor: "#fff",
              padding: 16,
              marginBottom: 10,
              borderRadius: 10,
            }}
          >
            <Text>{item.name}</Text>

            <Text
              style={{
                fontSize: 12,
              }}
            >
              {item.address}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
