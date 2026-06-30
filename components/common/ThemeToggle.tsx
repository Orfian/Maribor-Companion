import { Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/contexts/ThemeContext";

import { colors } from "@/consts/colors";

import { stringToRGB } from "@/utils/stringToRGB";

export default function ThemeToggle() {
  const { colorScheme, toggleTheme } = useTheme();
  const isDark = colorScheme === "dark";

  const circleColorDark = stringToRGB(colors.dark.ink.contrast);
  const circleColorLight = stringToRGB(colors.light.ink.contrast);

  const trackColorDark = stringToRGB(colors.dark.secondary);
  const trackColorLight = stringToRGB(colors.light.secondary);

  const rCircleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withTiming(isDark ? 20 : 0) }],
    backgroundColor: withTiming(isDark ? circleColorDark : circleColorLight),
  }));

  const rContainerStyle = useAnimatedStyle(() => ({
    backgroundColor: withTiming(isDark ? trackColorDark : trackColorLight),
  }));

  return (
    <Pressable onPress={toggleTheme} className="mr-4">
      <Animated.View
        className="w-14 h-8 rounded-full justify-center px-1"
        style={rContainerStyle}
      >
        <Animated.View
          className="w-6 h-6 rounded-full items-center justify-center shadow-sm"
          style={rCircleStyle}
        >
          <Ionicons
            name={isDark ? "moon" : "sunny"}
            size={16}
            color={
              isDark
                ? stringToRGB(colors.dark.ink.DEFAULT)
                : stringToRGB(colors.light.ink.DEFAULT)
            }
          />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}
