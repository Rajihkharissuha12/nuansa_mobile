import {
  ScrollView,
  View,
  Text,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";

import {
  ShoppingCart,
  Receipt,
  Clock3,
  Star,
  Plus,
  Package,
  FileText,
  Wallet,
} from "lucide-react-native";

import KpiCard from "@/components/Android/Dashboard/KpiCard";
import SalesChart from "@/components/Android/Dashboard/SalesChart";
import TopProducts from "@/components/Android/Dashboard/TopProducts";
import LowStock from "@/components/Android/Dashboard/LowStock";
import { dashboardData } from "@/data/dashboardDummy";

export default function DashboardPage() {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
      }}
      contentContainerStyle={{
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "700",
        }}
      >
        Dashboard
      </Text>

      <Text
        style={{
          color: "#64748B",
          marginTop: 4,
          marginBottom: 20,
        }}
      >
        Ringkasan bisnis hari ini
      </Text>

      {/* KPI */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <KpiCard
          title="Penjualan Hari Ini"
          value="Rp 3.250.000"
          color="#DBEAFE"
          icon={<ShoppingCart color="#2563EB" size={24} />}
        />

        <KpiCard
          title="Jumlah Transaksi"
          value="127"
          color="#DCFCE7"
          icon={<Receipt color="#16A34A" size={24} />}
        />

        <KpiCard
          title="Produk Terlaris"
          value="Es Kopi Susu"
          color="#FEF3C7"
          icon={<Star color="#D97706" size={24} />}
        />

        <KpiCard
          title="Pending"
          value="4"
          color="#FEE2E2"
          icon={<Clock3 color="#DC2626" size={24} />}
        />
      </View>

      {/* Quick Action */}
      <Text
        style={{
          marginTop: 24,
          marginBottom: 12,
          fontSize: 18,
          fontWeight: "700",
        }}
      >
        Aksi Cepat
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {[
          {
            title: "Transaksi Baru",
            icon: <Plus size={20} />,
          },
          {
            title: "Produk",
            icon: <Package size={20} />,
          },
          {
            title: "Laporan",
            icon: <FileText size={20} />,
          },
          {
            title: "Kas",
            icon: <Wallet size={20} />,
          },
        ].map((item) => (
          <TouchableOpacity
            key={item.title}
            style={{
              flexGrow: 1,
              minWidth: isTablet ? 160 : "45%",
              backgroundColor: "#FFF",
              borderRadius: 16,
              padding: 16,
              alignItems: "center",
              gap: 8,
            }}
          >
            {item.icon}

            <Text
              style={{
                fontWeight: "600",
              }}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Grafik */}
      <View
        style={{
          marginTop: 24,
          backgroundColor: "#FFF",
          borderRadius: 24,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 16,
          }}
        >
          Omzet Per Jam
        </Text>

        <SalesChart />
      </View>

      {/* Produk & Stok */}
      <View
        style={{
          marginTop: 20,
          flexDirection: isTablet ? "row" : "column",
          gap: 16,
        }}
      >
        <View style={{ flex: 1 }}>
          <TopProducts data={dashboardData.topProducts} />
        </View>

        <View style={{ flex: 1 }}>
          <LowStock data={dashboardData.lowStock} />
        </View>
      </View>

      {/* Kas & Notifikasi */}
      <View
        style={{
          marginTop: 20,
          flexDirection: isTablet ? "row" : "column",
          gap: 16,
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#FFF",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              marginBottom: 12,
            }}
          >
            Ringkasan Kas
          </Text>

          <Text>Kas Masuk : Rp 2.500.000</Text>
          <Text>Kas Keluar : Rp 350.000</Text>
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: "#FFF",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              marginBottom: 12,
            }}
          >
            Notifikasi
          </Text>

          <Text>• Gula Aren tersisa 2 kg</Text>
          <Text>• 4 transaksi belum dibayar</Text>
          <Text>• Susu Fresh hampir habis</Text>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}
