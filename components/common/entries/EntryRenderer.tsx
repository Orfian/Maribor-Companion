import { Text, View } from "react-native";

import { Entry } from "@/enums";
import type { EntryType } from "@/types/EntryTypes";

import EntryTable from "@/components/common/entries/EntryTable";
import EntryImage from "@/components/common/entries/EntryImage";
import EntryText from "@/components/common/entries/EntryText";
import EntryFeature from "@/components/common/entries/EntryFeature";
import EntrySubfeature from "@/components/common/entries/EntrySubfeature";
import EntryNote from "@/components/common/entries/EntryNote";
import EntryTrait from "@/components/common/entries/EntryTrait";
import EntryList from "@/components/common/entries/EntryList";
import EntryCreature from "@/components/common/entries/EntryCreature";

export default function EntryRenderer({ entry }: { entry: EntryType }) {
  const renderEntry = (entry: EntryType, idx: number) => (
    <EntryRenderer key={idx} entry={entry} />
  );

  switch (entry.type) {
    case Entry.TEXT:
      return <EntryText entry={entry} />;

    case Entry.IMAGE:
      return <EntryImage entry={entry} />;

    case Entry.FEATURE:
      return <EntryFeature entry={entry} renderEntry={renderEntry} />;

    case Entry.SUBFEATURE:
      return <EntrySubfeature entry={entry} renderEntry={renderEntry} />;

    case Entry.NOTE:
      return <EntryNote entry={entry} renderEntry={renderEntry} />;

    case Entry.TRAIT:
      return <EntryTrait entry={entry} />;

    case Entry.LIST:
      return <EntryList entry={entry} />;

    case Entry.TABLE:
      return <EntryTable entry={entry} />;

    case Entry.CREATURE:
      return <EntryCreature entry={entry} />;

    default:
      return (
        <View>
          <Text>Unknown entry type.</Text>
        </View>
      );
  }
}
