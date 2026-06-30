import { ReactNode } from "react";
import { View, Text } from "react-native";

import { EntryType } from "@/types/EntryTypes";
import Container from "@/components/common/Container";

export default function EntryNote({
  entry,
  renderEntry,
}: {
  entry: EntryType;
  renderEntry: (entry: EntryType, idx: number) => ReactNode;
}) {
  if (entry.type !== "NOTE") return null;

  return (
    <View className="bg-accent-muted">
      <Container>
        <Text className="text-2xl text-ink-base">
          {entry.name}
        </Text>
        {entry.entries.map((subEntry, idx) => renderEntry(subEntry, idx))}
      </Container>
    </View>
  );
}
