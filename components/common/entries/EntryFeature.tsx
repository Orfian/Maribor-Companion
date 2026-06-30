import { ReactNode } from "react";
import { View } from "react-native";

import { EntryType } from "@/types/EntryTypes";
import TextHeader from "@/components/common/texts/TextHeader";

export default function EntryFeature({
  entry,
  renderEntry,
}: {
  entry: EntryType;
  renderEntry: (entry: EntryType, idx: number) => ReactNode;
}) {
  if (entry.type !== "FEATURE") return null;

  return (
    <View className="mb-8">
      <TextHeader>{entry.name}</TextHeader>
      {entry.entries.map((subEntry, idx) => renderEntry(subEntry, idx))}
    </View>
  );
}
