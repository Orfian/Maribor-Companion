import { ReactNode } from "react";
import { ImageBackground } from "react-native";

import { getImage } from "@/utils/getImages";
import { useColorScheme } from "nativewind";

export default function BackgroundContainer({
  children,
}: {
  children: ReactNode;
}) {
  const { colorScheme } = useColorScheme();

  return (
    <ImageBackground
      source={
        colorScheme === "dark"
          ? getImage("background_dark")
          : getImage("background")
      }
      className="flex-1 bg-parchment"
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}
