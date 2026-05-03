import { Animated } from "react-native";

export const pressAnim = (scale) => {
  Animated.sequence([
    Animated.timing(scale, {
      toValue: 0.95,
      duration: 80,
      useNativeDriver: true,
    }),
    Animated.timing(scale, {
      toValue: 1,
      duration: 80,
      useNativeDriver: true,
    }),
  ]).start();
};