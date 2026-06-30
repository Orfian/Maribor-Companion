import { proficiencyBonusColumn } from "@/consts/columns";

import { Entry, TableAlignment } from "@/enums";
import { Class } from "@/types/ClassTypes";
import { FeatureEntry } from "@/types/EntryTypes";
import { TableColumn } from "@/types/HelperTypes";

import Table from "@/components/common/Table";
import InsetScrollView from "@/components/common/InsetScrollView";
import Container from "@/components/common/Container";

import { splitColumns } from "@/utils/splitColumns";
import TextHeader from "@/components/common/texts/TextHeader";

export default function ClassTables({
  selectedClass,
}: {
  selectedClass: Class;
}) {
  const featuresColumn: TableColumn = {
    label: "Features",
    align: TableAlignment.LEFT,
    rows: selectedClass.features.map((featuresList) => {
      const features = featuresList
        .filter((f): f is FeatureEntry => f.type === Entry.FEATURE)
        .map((f) => f.name)
        .filter(Boolean);

      return features.length > 0 ? features.join(", ") : "—";
    }),
    break: true,
  };

  const resourcesTables = splitColumns(selectedClass.featuresTable.columns, 3);

  return (
    <InsetScrollView>
      <Container>
        <TextHeader>{selectedClass.name} Features</TextHeader>
        <Table
          name={""}
          columns={[proficiencyBonusColumn, featuresColumn]}
          levels={true}
        />
        {resourcesTables.map((columns, index) => (
          <Table
            key={index}
            name={""}
            columns={columns}
            levels={true}
            className={"mt-4"}
          />
        ))}
        <Table
          name={""}
          columns={[]}
          caster={selectedClass.featuresTable.caster}
          levels={true}
          className={"mt-4"}
        />
      </Container>
    </InsetScrollView>
  );
}
