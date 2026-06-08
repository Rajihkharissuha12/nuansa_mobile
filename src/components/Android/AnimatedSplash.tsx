import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Image } from "react-native";

interface Props {
  onFinish: () => void;
}

export default function AnimatedSplash({ onFinish }: Props) {
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(1000),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinish();
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
        }}
      >
        <Image
          source={require("../../../assets/images/logo_nuansa.png")}
          style={{
            width: 180,
            height: 180,
          }}
          resizeMode="contain"
        />

        <Text style={styles.tagline}>Point of Sale System</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  tagline: {
    marginTop: 10,
    color: "#9ca3af",
    fontSize: 16,
    textAlign: "center",
  },
});
