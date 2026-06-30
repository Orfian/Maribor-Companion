import { ReactNode } from "react";
import { View } from "react-native";

import { EntryType } from "@/types/EntryTypes";
import { Entry } from "@/enums/Entry";

import TextBase from "@/components/common/texts/TextBase";
import Container from "@/components/common/Container";

export default function EntrySubfeature({
  entry,
  renderEntry,
}: {
  entry: EntryType;
  renderEntry: (entry: EntryType, idx: number) => ReactNode;
}) {
  if (entry.type !== "SUBFEATURE") return null;

  const [firstEntry, ...restEntries] = entry.entries || [];

  return (
    <Container top={false} bottom={false}>
      {firstEntry?.type === Entry.TEXT ? (
        <View>
          <TextBase>
            {"\u2003"}
            <TextBase className="font-bold italic">
              {entry.name}.{" "}
            </TextBase>
            {firstEntry.entries[0] || ""}
          </TextBase>
          {firstEntry.entries.length > 1 &&
            renderEntry(
              {
                ...firstEntry,
                entries: firstEntry.entries.slice(1),
              },
              0,
            )}
        </View>
      ) : (
        <View>
          <TextBase className="font-bold italic">
            {entry.name}.{" "}
          </TextBase>
          {firstEntry && renderEntry(firstEntry, 0)}
        </View>
      )}

      {restEntries.map((subEntry, idx) => renderEntry(subEntry, idx))}
    </Container>
  );
}
