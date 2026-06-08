import { useEffect, useState } from "react";
import { router, usePathname } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  Pressable,
  SafeAreaView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");

        if (!isLoggedIn && pathname !== "/login") {
          router.replace("/login");
        }
        console.log("isLoggedIn =", isLoggedIn);
      } catch (e) {
        console.error(e);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkLogin();
  }, []);

  const handleLogin = async () => {
    // nanti ganti dengan API login
    if (username === "admin" && password === "123456") {
      await AsyncStorage.setItem("isLoggedIn", "true");

      router.replace("/(main)");
    } else {
      Alert.alert("Login Gagal", "Username atau password salah");
    }
  };

  if (checkingAuth) {
    return (
      <View style={{ flex: 1 }}>
        <Text>Loading....</Text>
      </View>
    );
  }
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <View
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "#FFF",
          borderRadius: 24,
          padding: 32,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 20,
          shadowOffset: {
            width: 0,
            height: 10,
          },
          elevation: 10,
        }}
      >
        {/* Header */}
        <View
          style={{
            alignItems: "center",
            marginBottom: 32,
          }}
        >
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              backgroundColor: "#2563EB",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Ionicons name="storefront" size={36} color="white" />
          </View>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            Nuansa Kasir
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 8,
              textAlign: "center",
            }}
          >
            Masuk untuk mengakses sistem kasir
          </Text>
        </View>

        {/* Username */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#E2E8F0",
            borderRadius: 14,
            paddingHorizontal: 14,
            marginBottom: 16,
            height: 56,
          }}
        >
          <Ionicons name="person-outline" size={20} color="#64748B" />

          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 16,
              color: "black",
            }}
          />
        </View>

        {/* Password */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#E2E8F0",
            borderRadius: 14,
            paddingHorizontal: 14,
            marginBottom: 24,
            height: 56,
          }}
        >
          <Ionicons name="lock-closed-outline" size={20} color="#64748B" />

          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 16,
              color: "black",
            }}
          />
        </View>

        {/* Button */}
        <Pressable
          onPress={handleLogin}
          style={{
            height: 56,
            borderRadius: 14,
            backgroundColor: "#2563EB",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#FFF",
              fontWeight: "600",
              fontSize: 16,
            }}
          >
            Masuk
          </Text>
        </Pressable>

        <Text
          style={{
            textAlign: "center",
            color: "#94A3B8",
            marginTop: 24,
            fontSize: 13,
          }}
        >
          © 2025 Nuansa Kasir
        </Text>
      </View>
    </SafeAreaView>
  );
}
