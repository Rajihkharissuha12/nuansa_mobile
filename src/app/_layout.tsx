import {
  SplashScreen,
  Stack,
  router,
  usePathname,
  useRootNavigationState,
} from "expo-router";
import { useEffect, useState } from "react";
import AnimatedSplash from "@/components/Android/AnimatedSplash";
import * as ScreenOrientation from "expo-screen-orientation";
import InternetStatus from "@/components/Android/InternetStatus";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  Pressable,
  SafeAreaView,
  Alert,
} from "react-native";
import * as NavigationBar from "expo-navigation-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const pathname = usePathname();

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");

        if (!isLoggedIn && pathname !== "/login") {
          router.replace("/login");
        }
      } catch (e) {
        console.error(e);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkLogin();
  }, []);

  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden");
  }, []);

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    ScreenOrientation.unlockAsync();
  }, []);

  if (showSplash) {
    return <AnimatedSplash onFinish={() => setShowSplash(false)} />;
  }

  if (checkingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Checking Auth...</Text>
      </View>
    );
  }

  return (
    <>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }} />
        <InternetStatus />
      </SafeAreaProvider>
    </>
  );
}
