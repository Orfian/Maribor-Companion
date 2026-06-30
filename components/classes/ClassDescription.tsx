import { Class } from "@/types/ClassTypes";

import EntryRenderer from "@/components/common/entries/EntryRenderer";
import InsetScrollView from "@/components/common/InsetScrollView";
import Container from "@/components/common/Container";

export default function ClassDescription({
  selectedClass,
}: {
  selectedClass: Class;
}) {
  const description = selectedClass.description;

  return (
    <InsetScrollView>
      <Container>
        {description.map((entry, index) => (
          <EntryRenderer key={index} entry={entry} />
        ))}
      </Container>
    </InsetScrollView>
  );
}
