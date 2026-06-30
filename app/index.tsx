import { View, Dimensions, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import MainMenuButton from "@/components/menu/MainMenuButton";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import ThemeToggle from "@/components/common/ThemeToggle";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";
import { getImage } from "@/utils/getImages";

const screenWidth = Dimensions.get("window").width;

export default function Index() {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <BackgroundContainer>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: useSafeAreaInsets().bottom,
          paddingTop: useSafeAreaInsets().top,
        }}
        className="pt-10"
      >
        <View className="absolute top-5 right-1 z-10">
          <ThemeToggle />
        </View>
        <Image
          source={getImage("logo")}
          tintColor={stringToRGB(theme.ink.DEFAULT)}
          style={{ width: screenWidth, height: screenWidth * 0.33, marginTop: 20 }}
          contentFit="contain"
        />
        <Text className="mt-2 mb-5 text-2xl text-ink">
          App for the Knights of Maribor.
        </Text>

        <View className="flex-row justify-between w-[90%]">
          <View className="flex-col justify-between w-[48%]">
            <MainMenuButton
              label="Spells"
              onPress={() => router.push(`/spells`)}
            />
            <MainMenuButton
              label="Items"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
            <MainMenuButton
              label="Bestiary"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
            <MainMenuButton
              label="Rules"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
          </View>

          <View className="flex-col justify-between w-[48%]">
            <MainMenuButton
              label="Classes"
              onPress={() => router.push(`/classes`)}
            />
            <MainMenuButton
              label="Races"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
            <MainMenuButton
              label="Backgrounds"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
            <MainMenuButton
              label="Feats"
              onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
            />
          </View>
        </View>

        <View className="w-[90%]">
          <MainMenuButton
            label="Characters"
            onPress={() => alert("Not implemented yet. \nOnly currently implemented features are Spells and Classes.")}
          />
        </View>
      </ScrollView>
    </BackgroundContainer>
  );
}
