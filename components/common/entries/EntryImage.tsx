import { Dimensions } from "react-native";
import { Image } from "expo-image";

import { EntryType } from "@/types/EntryTypes";

import { getImage } from "@/utils/getImages";

export default function EntryImage({ entry }: { entry: EntryType }) {
  if (entry.type !== "IMAGE") return null;

  const screenHeight = Dimensions.get("window").height;
  const localImage = getImage(entry.image);
  const source =
    entry.source === "LOCAL"
      ? localImage === null
        ? getImage("placeholder")
        : localImage
      : { uri: entry.image };

  return (
    <Image
      source={source}
      style={{
        width: "100%",
        height: screenHeight * 0.4,
      }}
      contentFit="contain"
    />
  );
}
