import { View } from "react-native";

import { EntryType } from "@/types/EntryTypes";

import TextBase from "@/components/common/texts/TextBase";

export default function EntryText({ entry }: { entry: EntryType }) {
  if (entry.type !== "TEXT") return null;

  return (
    <View>
      {entry.entries.map((text, idx) => (
        <TextBase key={idx}>{"\u2003" + text}</TextBase>
      ))}
    </View>
  );
}
