import { Text, View } from "react-native";

import { EntryType } from "@/types/EntryTypes";

export default function EntryTrait({ entry }: { entry: EntryType }) {
  if (entry.type !== "TRAIT") return null;

  return (
    <View>
      <Text>{entry.name}</Text>
      <Text>TO BE IMPLEMENTED</Text>
    </View>
  );
}
