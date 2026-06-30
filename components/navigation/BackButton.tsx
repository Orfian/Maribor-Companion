import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";

export default function BackButton({ action }: { action: () => void }) {
  const { theme } = useTheme();

  return (
    <Pressable
      className="flex-row items-center ml-1 overflow-hidden rounded-3xl p-2"
      onPress={action}
      android_ripple={{
        color: stringToRGB(theme.ripple + " 0.25"),
        foreground: true,
      }}
    >
      <Ionicons
        name="arrow-back"
        size={28}
        color={stringToRGB(theme.ink.DEFAULT)}
      />
    </Pressable>
  );
}
