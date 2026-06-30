import { Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";

export default function SideMenuToggle({
  label,
  action,
}: {
  label: string;
  action: () => void;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      className="flex-row items-center mr-1 overflow-hidden rounded-3xl p-2"
      onPress={action}
      android_ripple={{
        color: stringToRGB(theme.ripple + " 0.25"),
        foreground: true,
      }}
    >
      <Text className="text-lg mr-0.5 text-ink">{label}</Text>
      <Ionicons name="menu" size={28} color={stringToRGB(theme.ink.DEFAULT)} />
    </Pressable>
  );
}
