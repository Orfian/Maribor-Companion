import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColorScheme } from "nativewind";

import { Stack, Transition } from "@/components/navigation/Stack";
import BackButton from "@/components/navigation/BackButton";

import { useTheme } from "@/contexts/ThemeContext";
import { stringToRGB } from "@/utils/stringToRGB";

export default function Navigator() {
  const { colorScheme } = useColorScheme();
  const { theme } = useTheme();

  return (
    <View className={`flex-1 ${colorScheme === "dark" ? "dark" : ""}`}>
      <Stack
        screenOptions={{
          ...Transition,
          headerStatusBarHeight: useSafeAreaInsets().top,
          headerStyle: { backgroundColor: stringToRGB(theme.primary) },
          headerTitleStyle: {
            fontSize: 24,
            color: stringToRGB(theme.ink.DEFAULT),
          },
          headerLeft: ({ canGoBack, onPress }) =>
            canGoBack ? <BackButton action={onPress!} /> : null,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="spells/index" options={{ title: "Spells" }} />
        <Stack.Screen name="spells/[spell]/index" />
        <Stack.Screen name="classes/index" options={{ title: "Classes" }} />
        <Stack.Screen name="classes/[class]/index" />
      </Stack>
    </View>
  );
}
