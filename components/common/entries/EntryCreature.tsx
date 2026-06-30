import { Text, View } from "react-native";

import { EntryType } from "@/types/EntryTypes";

export default function EntryCreature({ entry }: { entry: EntryType }) {
  if (entry.type !== "CREATURE") return null;

  return (
    <View>
      <Text>{entry.name}</Text>
      <Text>TO BE IMPLEMENTED</Text>
    </View>
  );
}
