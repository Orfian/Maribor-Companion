import { multiclassTraitsColumn, traitsColumn } from "@/consts/columns";

import { AbilityInfo, SkillInfo, TableAlignment } from "@/enums";
import { Class } from "@/types/ClassTypes";
import { TableColumn } from "@/types/HelperTypes";

import TraitsTable from "@/components/common/TraitsTable";
import InsetScrollView from "@/components/common/InsetScrollView";
import Container from "@/components/common/Container";
import TextHeader from "@/components/common/texts/TextHeader";

import {
  formatEquipment,
  formatJoinAnd,
  formatJoinOr,
} from "@/utils/formatters";
import { getEnumInfoArray } from "@/utils/getEnumInfo";

export default function ClassTraits({
  selectedClass,
}: {
  selectedClass: Class;
}) {
  const traits = selectedClass.traits;

  const labels = traitsColumn;
  const values: TableColumn = {
    label: "",
    rows: [
      formatJoinAnd(
        traits.primaryAbility.map((innerArray) =>
          formatJoinOr(getEnumInfoArray(innerArray, AbilityInfo, "label")),
        ),
      ),
      "D" + traits.hitDie.toString(),
      formatJoinAnd(
        getEnumInfoArray(traits.savingThrows, AbilityInfo, "label"),
      ),
      "Choose " +
        traits.skills.count +
        " from: " +
        formatJoinOr(
          getEnumInfoArray(traits.skills.choices, SkillInfo, "label"),
        ),
      formatJoinAnd(traits.weapons || []),
      formatJoinAnd(traits.armor || []),
      formatJoinAnd(traits.tools || []),
      formatEquipment(traits.equipment),
    ],
    align: TableAlignment.LEFT,
    break: true,
  };

  const multiclassTraits = selectedClass.multiclass;

  const multiclassLabels = multiclassTraitsColumn;
  const multiclassValues: TableColumn = {
    label: "",
    rows: [
      multiclassTraits.skills
        ? `Choose ${multiclassTraits.skills} from: ${formatJoinOr(getEnumInfoArray(traits.skills.choices, SkillInfo, "label"))}`
        : "None",
      formatJoinAnd(multiclassTraits.weapons || []),
      formatJoinAnd(multiclassTraits.armor || []),
      formatJoinAnd(multiclassTraits.tools || []),
    ],
    align: TableAlignment.LEFT,
    break: true,
  };

  return (
    <InsetScrollView>
      <Container>
        <TextHeader>Core {selectedClass.name} Traits</TextHeader>
        <TraitsTable name="" columns={[labels, values]} />
        <TextHeader className="mt-8">Multiclassing Traits</TextHeader>
        <TraitsTable name="" columns={[multiclassLabels, multiclassValues]} />
      </Container>
    </InsetScrollView>
  );
}
