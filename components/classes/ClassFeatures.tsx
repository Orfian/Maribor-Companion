import { Class } from "@/types/ClassTypes";
import { Entry } from "@/enums";

import EntryRenderer from "@/components/common/entries/EntryRenderer";
import Accordion from "@/components/common/Accordion";
import InsetScrollView from "@/components/common/InsetScrollView";

export default function ClassFeatures({
  selectedClass,
}: {
  selectedClass: Class;
}) {
  const features = selectedClass.features;
  return (
    <InsetScrollView>
      {features.map((entriesForLevel, levelIndex) => {
        const featuresForLevel = entriesForLevel.filter(
          (entry) => entry.type === Entry.FEATURE,
        );

        return (
          <Accordion key={levelIndex} title={`Level ${levelIndex + 1}`} expandable={featuresForLevel.length > 0}>
            {featuresForLevel.map((feature, featureIndex) => (
              <EntryRenderer key={featureIndex} entry={feature} />
            ))}
          </Accordion>
        );
      })}
    </InsetScrollView>
  );
}
