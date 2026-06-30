import { Entry, TableAlignment } from "@/enums";
import { TableColumn } from "@/types/HelperTypes";
import { EntryType } from "@/types/EntryTypes";

import EntryRenderer from "@/components/common/entries/EntryRenderer";
import Table from "@/components/common/Table";
import Accordion from "@/components/common/Accordion";
import InsetScrollView from "@/components/common/InsetScrollView";
import Container from "@/components/common/Container";

export default function ClassSubclass({
  selectedClass,
  selectedSubclass,
}: {
  selectedClass: any;
  selectedSubclass: any;
}) {
  const featureTable: TableColumn[] = [
    {
      topLabel: selectedClass.name,
      label: "Level",
      rows: selectedClass.subclassLevels.map((level: number) =>
        level.toString(),
      ),
      align: TableAlignment.CENTER,
    },
    {
      topLabel: selectedSubclass.name,
      label: "Features",
      rows: selectedSubclass.features.map((featuresAtLevel: EntryType[]) => {
        const featureNames = featuresAtLevel
          .filter((entry) => entry.type === Entry.FEATURE)
          .map((entry) => entry.name);
        return featureNames.join(", ") || "—";
      }),
      align: TableAlignment.LEFT,
      break: true,
    },
  ];

  return (
    <InsetScrollView>
      <Container>
        {selectedSubclass.description.map((entry: EntryType, index: number) => (
          <EntryRenderer key={index} entry={entry} />
        ))}

        <Table
          name={selectedSubclass.name + " Features"}
          columns={featureTable}
        />
      </Container>

      {selectedSubclass.features.map(
        (entriesForLevel: EntryType[], i: number) => {
          const features = entriesForLevel.filter(
            (entry) => entry.type === Entry.FEATURE,
          );

          if (features.length === 0) return null;

          return (
            <Accordion
              key={selectedClass.subclassLevels[i]}
              title={`Level ${selectedClass.subclassLevels[i]}`}
            >
              {features.map((feature, featureIndex) => (
                <EntryRenderer key={featureIndex} entry={feature} />
              ))}
            </Accordion>
          );
        },
      )}
    </InsetScrollView>
  );
}
