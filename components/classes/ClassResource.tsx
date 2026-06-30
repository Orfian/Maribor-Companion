import { Entry } from "@/enums";
import { EntryType } from "@/types/EntryTypes";

import EntryRenderer from "@/components/common/entries/EntryRenderer";
import Accordion from "@/components/common/Accordion";
import InsetScrollView from "@/components/common/InsetScrollView";
import Container from "@/components/common/Container";

export default function ClassResource({
  selectedClass,
  selectedResource,
}: {
  selectedClass: any;
  selectedResource: any;
}) {
  const description = selectedResource.description;
  const categories = selectedResource.categories;

  return (
    <InsetScrollView>
      <Container>
        {description.map((entry: EntryType, index: number) => (
          <EntryRenderer key={index} entry={entry} />
        ))}
      </Container>

      {selectedResource.entries.map(
        (entriesForCategory: EntryType[], i: number) => {
          const entries = entriesForCategory.filter(
            (entry) => entry.type === Entry.FEATURE,
          );

          if (entries.length === 0) return null;

          return (
            <Accordion key={categories[i]} title={categories[i]}>
              {entries.map((entry, entryIndex) => (
                <EntryRenderer key={entryIndex} entry={entry} />
              ))}
            </Accordion>
          );
        },
      )}
    </InsetScrollView>
  );
}
