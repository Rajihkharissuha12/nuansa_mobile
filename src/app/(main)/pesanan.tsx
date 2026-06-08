import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  useWindowDimensions,
} from "react-native";

import {
  Search,
  Clock3,
  ChefHat,
  CheckCircle2,
  XCircle,
} from "lucide-react-native";
import StatusTabs from "@/components/Android/Pesanan/StatusTabs";
import { SafeAreaView } from "react-native-safe-area-context";

const STATUS = [
  "Semua",
  "Menunggu",
  "Diproses",
  "Siap",
  "Selesai",
  "Dibatalkan",
];

const ORDERS = [
  {
    id: "ORD-001",
    customer: "Budi Santoso",
    table: "A1",
    orderType: "Dine In",
    total: 125000,
    status: "Menunggu",
    time: "14:20",
    items: [
      { name: "Cappuccino", qty: 2 },
      { name: "Croissant", qty: 1 },
    ],
  },
  {
    id: "ORD-002",
    customer: "Rina",
    table: "-",
    orderType: "Take Away",
    total: 78000,
    status: "Diproses",
    time: "14:25",
    items: [
      { name: "Latte", qty: 2 },
      { name: "Cheese Cake", qty: 1 },
    ],
  },
  {
    id: "ORD-003",
    customer: "Andi",
    table: "B3",
    orderType: "Dine In",
    total: 215000,
    status: "Siap",
    time: "14:28",
    items: [
      { name: "Americano", qty: 3 },
      { name: "Pizza", qty: 2 },
    ],
  },
  {
    id: "ORD-004",
    customer: "Siska",
    table: "-",
    orderType: "Delivery",
    total: 154000,
    status: "Selesai",
    time: "13:50",
    items: [
      { name: "Matcha Latte", qty: 2 },
      { name: "Sandwich", qty: 2 },
    ],
  },
];

export default function PesananScreen() {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  const [tab, setTab] = useState<"Aktif" | "Riwayat">("Aktif");
  const [status, setStatus] = useState("Semua");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<any>(ORDERS[0]);
  const [showModal, setShowModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  const filteredOrders = useMemo(() => {
    return ORDERS.filter((order) => {
      const matchSearch = order.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus = status === "Semua" || order.status === status;

      const activeStatuses = ["Menunggu", "Diproses", "Siap"];

      const historyStatuses = ["Selesai", "Dibatalkan"];

      const matchTab =
        tab === "Aktif"
          ? activeStatuses.includes(order.status)
          : historyStatuses.includes(order.status);

      return matchSearch && matchStatus && matchTab;
    });
  }, [search, status, tab]);

  const getStatusColor = (value: string) => {
    switch (value) {
      case "Menunggu":
        return "#F59E0B";

      case "Diproses":
        return "#2563EB";

      case "Siap":
        return "#10B981";

      case "Selesai":
        return "#64748B";

      case "Dibatalkan":
        return "#EF4444";

      default:
        return "#64748B";
    }
  };

  const openOrder = (order: any) => {
    setSelectedOrder(order);

    if (!isTablet) {
      setShowModal(true);
    }
  };

  const renderDetail = () => {
    if (!selectedOrder) return null;

    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FFF",
          borderRadius: 24,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
          }}
        >
          {selectedOrder.id}
        </Text>

        <Text
          style={{
            color: "#64748B",
            marginTop: 4,
          }}
        >
          {selectedOrder.time}
        </Text>

        <View style={{ height: 20 }} />

        <Text style={{ fontWeight: "700" }}>Customer</Text>

        <Text
          style={{
            marginTop: 4,
            color: "#475569",
          }}
        >
          {selectedOrder.customer}
        </Text>

        <View style={{ height: 16 }} />

        <Text style={{ fontWeight: "700" }}>Meja</Text>

        <Text
          style={{
            marginTop: 4,
          }}
        >
          {selectedOrder.table}
        </Text>

        <View style={{ height: 16 }} />

        <Text style={{ fontWeight: "700" }}>Tipe Order</Text>

        <Text
          style={{
            marginTop: 4,
          }}
        >
          {selectedOrder.orderType}
        </Text>

        <View style={{ height: 24 }} />

        <Text
          style={{
            fontWeight: "700",
            marginBottom: 12,
          }}
        >
          Item Pesanan
        </Text>

        {selectedOrder.items.map((item: any, index: number) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <Text>
              {item.qty}x {item.name}
            </Text>
          </View>
        ))}

        <View
          style={{
            borderTopWidth: 1,
            borderColor: "#E2E8F0",
            marginTop: 16,
            paddingTop: 16,
          }}
        >
          <Text
            style={{
              fontWeight: "700",
              fontSize: 18,
            }}
          >
            Total Rp
            {selectedOrder.total.toLocaleString("id-ID")}
          </Text>
        </View>

        <View style={{ height: 24 }} />

        <Text
          style={{
            fontWeight: "700",
            marginBottom: 12,
          }}
        >
          Update Status
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {STATUS.slice(1).map((item) => (
            <Pressable
              key={item}
              style={{
                backgroundColor:
                  selectedOrder.status === item ? "#2563EB" : "#F1F5F9",

                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 12,
              }}
            >
              <Text
                style={{
                  color: selectedOrder.status === item ? "#FFF" : "#334155",
                  fontWeight: "600",
                }}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "700",
        }}
      >
        Pesanan
      </Text>
      <Text
        style={{
          color: "#64748B",
          marginTop: 4,
          marginBottom: 20,
        }}
      >
        Monitoring pesanan berjalan
      </Text>
      <View
        style={{
          backgroundColor: "#FFF",
          borderRadius: 20,
          paddingHorizontal: 16,
          paddingVertical: 14,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <Search size={20} color="#64748B" />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari nomor order..."
          style={{
            flex: 1,
          }}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#E2E8F0",
          padding: 4,
          borderRadius: 14,
          marginBottom: 16,
        }}
      >
        {["Aktif", "Riwayat"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setTab(item as any)}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderRadius: 10,
              backgroundColor: tab === item ? "#FFF" : "transparent",
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontWeight: "600",
              }}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <StatusTabs
        items={STATUS}
        selected={selectedStatus}
        onSelect={setSelectedStatus}
      />

      <View
        style={{
          flex: 1,
          flexDirection: isTablet ? "row" : "column",
          gap: 16,
        }}
      >
        <ScrollView
          style={{
            flex: 1,
          }}
        >
          {filteredOrders.map((order) => (
            <Pressable
              key={order.id}
              onPress={() => openOrder(order)}
              style={{
                backgroundColor: "#FFF",
                borderRadius: 20,
                padding: 16,
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    fontWeight: "700",
                    fontSize: 16,
                  }}
                >
                  {order.id}
                </Text>

                <View
                  style={{
                    backgroundColor: getStatusColor(order.status),

                    paddingHorizontal: 10,
                    paddingVertical: 4,

                    borderRadius: 999,
                  }}
                >
                  <Text
                    style={{
                      color: "#FFF",
                      fontSize: 12,
                      fontWeight: "600",
                    }}
                  >
                    {order.status}
                  </Text>
                </View>
              </View>

              <Text>{order.customer}</Text>

              <Text
                style={{
                  color: "#64748B",
                  marginTop: 4,
                }}
              >
                {order.orderType} • {order.table}
              </Text>

              <Text
                style={{
                  marginTop: 10,
                  fontWeight: "700",
                }}
              >
                Rp
                {order.total.toLocaleString("id-ID")}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {isTablet && (
          <View
            style={{
              width: 380,
            }}
          >
            {renderDetail()}
          </View>
        )}
      </View>
      <Modal visible={showModal} animationType="slide">
        <SafeAreaView style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: "#F8FAFC",
              padding: 20,
            }}
          >
            <Pressable
              onPress={() => setShowModal(false)}
              style={{
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  color: "#2563EB",
                  fontWeight: "600",
                }}
              >
                Tutup
              </Text>
            </Pressable>

            {renderDetail()}
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}
