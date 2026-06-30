import React from "react";
import { View, Text, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/contexts/ThemeContext";

import Container from "@/components/common/Container";

import { stringToRGB } from "@/utils/stringToRGB";

export default function Accordion({
  title,
  children,
  initiallyExpanded = false,
  expandable = true,
}: {
  title: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
  expandable?: boolean;
}) {
  const open = useSharedValue(initiallyExpanded);
  const height = useSharedValue(0);
  const { theme } = useTheme();

  const onPress = () => {
    if (expandable) {
      open.value = !open.value;
    }
  };

  const derivedHeight = useDerivedValue(() =>
    withTiming(height.value * Number(open.value), {
      duration: 300,
    }),
  );

  const bodyStyle = useAnimatedStyle(() => ({
    height: derivedHeight.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: withTiming(open.value ? "90deg" : "0deg") }],
  }));

  return (
    <View className="overflow-hidden">
      <Pressable
        onPress={onPress}
        disabled={!expandable}
        className={`flex-row items-center justify-between p-3 border-b border-secondary ${
          !expandable ? "opacity-50" : ""
        }`}
        android_ripple={{
          color: stringToRGB(theme.ripple + " 0.25"),
          foreground: true,
        }}
      >
        <Text className="text-ink text-2xl font-bold">{title}</Text>
        <Animated.View style={iconStyle}>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={stringToRGB(theme.ink.DEFAULT)}
          />
        </Animated.View>
      </Pressable>

      <Animated.View style={bodyStyle} className="w-full overflow-hidden">
        <View
          onLayout={(e) => {
            height.value = e.nativeEvent.layout.height;
          }}
          className="absolute w-full border-b border-secondary"
        >
          <Container>{children}</Container>
        </View>
      </Animated.View>
    </View>
  );
}
