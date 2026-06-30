import "@/global.css";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useFonts } from "expo-font";

import { ThemeProvider } from "@/contexts/ThemeContext";
import Navigator from "@/components/navigation/Navigator";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <GestureHandlerRootView className="flex-1">
        <Navigator />
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}
