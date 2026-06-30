import { Pressable, Text } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";

export default function MenuButton({
  icon,
  label,
  onPress,
}: {
  icon: any;
  label: string;
  onPress: () => void;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center py-2 border-b border-secondary"
      android_ripple={{
        color: stringToRGB(theme.ripple + " 0.25"),
        foreground: true,
      }}
    >
      <Image
        source={icon}
        style={{ width: 32, height: 32, marginLeft: 10 }}
        contentFit="contain"
        tintColor={stringToRGB(theme.ink.DEFAULT)}
      />
      <Text className="flex-1 text-ink ml-4 pt-2 font-light text-3xl">
        {label}
      </Text>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={stringToRGB(theme.ink.DEFAULT)}
        className="mr-2"
      />
    </Pressable>
  );
}
