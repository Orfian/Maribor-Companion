import { Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";

export default function MainMenuButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  const { theme } = useTheme();

  return (
    <View className="mb-4 rounded-xl shadow-md shadow-black">
      <View className="bg-primary rounded-xl overflow-hidden border-2 border-primary">
        <Pressable
          onPress={onPress}
          className="py-4 relative"
          android_ripple={{
            color: stringToRGB(theme.ripple + " 0.25"),
            foreground: true,
          }}
        >
          <LinearGradient
            colors={[
              "rgba(255,255,255,0.25)",
              "transparent",
              "rgba(0,0,0,0.25)",
            ]}
            className="absolute inset-0"
          />

          <View className="absolute inset-1 rounded-lg border border-contrast/20 pointer-events-none" />

          <Text className="text-ink text-center font-light text-3xl pt-1">
            {label}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
