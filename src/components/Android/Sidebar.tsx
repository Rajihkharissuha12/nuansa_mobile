import { View, Text, Pressable, ScrollView } from "react-native";
import { router, usePathname, Href } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const menus = [
  {
    title: "Dashboard",
    route: "/",
    icon: "grid-outline",
  },
  {
    title: "Kasir",
    route: "/kasir",
    icon: "cash-outline",
  },
  {
    title: "Pesanan",
    route: "/pesanan",
    icon: "receipt-outline",
  },
  // {
  //   title: "Printer",
  //   route: "/printer",
  //   icon: "print-outline",
  // },
] as const;

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const sidebarWidth = collapsed ? 70 : 240;

  const handleLogout = async () => {
    setShowProfileMenu(false);
    await AsyncStorage.removeItem("isLoggedIn");
    router.replace("/login");
  };

  return (
    <View
      style={{
        width: sidebarWidth,
        backgroundColor: "#0F172A",
        padding: 10,
        transitionDuration: "200ms", // (optional, works better on web)
      }}
    >
      {/* Header + toggle button */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          marginBottom: 30,
        }}
      >
        {!collapsed && (
          <Text
            style={{
              color: "#fff",
              fontSize: 22,
              fontWeight: "bold",
            }}
          >
            Nuansa Kasir
          </Text>
        )}

        <Pressable
          onPress={() => setCollapsed(!collapsed)}
          style={{
            padding: 8,
            backgroundColor: "#1E293B",
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 14 }}>
            {collapsed ? "→" : "←"}
          </Text>
        </Pressable>
      </View>

      {/* Menu */}
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {menus.map((menu) => {
          const active = pathname === menu.route;

          return (
            <Pressable
              key={menu.title}
              onPress={() => router.push(menu.route)}
              style={{
                padding: 14,
                borderRadius: 10,
                marginBottom: 8,
                backgroundColor: active ? "#334155" : "transparent",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: collapsed ? "center" : "flex-start",
              }}
            >
              <Ionicons name={menu.icon} size={22} color="#fff" />

              {!collapsed && (
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    marginLeft: 12,
                  }}
                >
                  {menu.title}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={{ marginTop: "auto" }}>
        {/* Popup Menu */}
        {showProfileMenu && (
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 10,
              marginBottom: 10,
              overflow: "hidden",
            }}
          >
            <Pressable
              onPress={() => {
                setShowProfileMenu(false);
                // router.push("/profile");
              }}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Ionicons name="person-outline" size={20} color="#fff" />
              {!collapsed && (
                <Text
                  style={{
                    color: "#fff",
                    marginLeft: 10,
                  }}
                >
                  Profiles
                </Text>
              )}
            </Pressable>

            <Pressable
              onPress={handleLogout}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              {!collapsed && (
                <Text
                  style={{
                    color: "#ef4444",
                    marginLeft: 10,
                  }}
                >
                  Logout
                </Text>
              )}
            </Pressable>
          </View>
        )}

        {/* Tombol User */}
        <Pressable
          onPress={() => setShowProfileMenu(!showProfileMenu)}
          style={{
            backgroundColor: "#1E293B",
            padding: 14,
            borderRadius: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <Ionicons name="person-circle-outline" size={24} color="#fff" />

          {!collapsed && (
            <View style={{ marginLeft: 10 }}>
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                Admin
              </Text>

              <Text
                style={{
                  color: "#94A3B8",
                  fontSize: 12,
                }}
              >
                Administrator
              </Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}
