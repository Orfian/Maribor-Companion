import { Spell } from "@/types/SpellTypes";

import InsetScrollView from "@/components/common/InsetScrollView";
import EntryRenderer from "@/components/common/entries/EntryRenderer";
import TextSpellLabel from "@/components/common/texts/TextSpellLabel";

import { getNumberSuffix } from "@/utils/textHelpers";
import { getEnumInfo } from "@/utils/getEnumInfo";
import {
  AreaShapeInfo,
  CastingTime,
  CastingTimeInfo,
  DistanceUnit,
  DistanceUnitInfo,
  Duration,
  DurationInfo,
  MagicSchoolInfo,
  Range,
  RangeInfo,
  TimeUnit,
  TimeUnitInfo,
} from "@/enums";
import Container from "../common/Container";
import { View } from "react-native";

export default function SpellDescription({
  selectedSpell,
}: {
  selectedSpell: Spell;
}) {
  const isTimeUnit = (unit: unknown): unit is TimeUnit =>
    Object.values(TimeUnit).includes(unit as TimeUnit);
  const isDistanceUnit = (unit: unknown): unit is DistanceUnit =>
    Object.values(DistanceUnit).includes(unit as DistanceUnit);
  const isPlural = (number: number | null | undefined): "label" | "plural" =>
    number === 1 ? "label" : "plural";

  const traits = selectedSpell.traits;

  const level =
    traits.level === 0
      ? "Cantrip"
      : `${traits.level}${getNumberSuffix(traits.level)}`;

  const school = getEnumInfo(traits.school, MagicSchoolInfo, "label");

  const castingUnitLabel = isTimeUnit(traits.castingTime.unit)
    ? getEnumInfo(
        traits.castingTime.unit as TimeUnit,
        TimeUnitInfo,
        isPlural(traits.castingTime.number ?? 1),
      )
    : getEnumInfo(
        traits.castingTime.unit as CastingTime,
        CastingTimeInfo,
        "label",
      );
  const castingTime = `${traits.castingTime.number ?? ""} ${castingUnitLabel}${traits.castingTime.specifier ? `, ${traits.castingTime.specifier}` : ""} ${traits.castingTime.ritual ? "(Ritual)" : ""}`;

  const components =
    [
      traits.components.verbal && "V",
      traits.components.somatic && "S",
      traits.components.material && "M",
    ]
      .filter(Boolean)
      .join(", ") +
    (traits.components.materialsNeeded
      ? ` (${traits.components.materialsNeeded})`
      : "");

  const rangeUnitLabel = isDistanceUnit(traits.range.unit)
    ? getEnumInfo(
        traits.range.unit as DistanceUnit,
        DistanceUnitInfo,
        isPlural(traits.range.number ?? 1),
      )
    : getEnumInfo(traits.range.unit as Range, RangeInfo, "label");
  const area = traits.range.area
    ? `${traits.range.area.size} ${getEnumInfo(traits.range.area.unit, DistanceUnitInfo, "abbreviation")} ${getEnumInfo(traits.range.area.shape, AreaShapeInfo, "label")}`
    : null;
  const range = `${traits.range.number} ${rangeUnitLabel}${area ? ` (${area})` : ""}`;

  const durationUnitLabel = isTimeUnit(traits.duration.unit)
    ? getEnumInfo(
        traits.duration.unit as TimeUnit,
        TimeUnitInfo,
        isPlural(traits.duration.number ?? 1),
      )
    : getEnumInfo(traits.duration.unit as Duration, DurationInfo, "label");
  const duration = `${traits.duration.number ?? ""} ${durationUnitLabel} ${traits.duration.concentration ? "(Concentration)" : ""}`;

  return (
    <InsetScrollView>
      <Container>
        <TextSpellLabel label={"Level"}>{level}</TextSpellLabel>
        <TextSpellLabel label={"School"}>{school}</TextSpellLabel>
        <TextSpellLabel label={"Casting Time"}>{castingTime}</TextSpellLabel>
        <TextSpellLabel label={"Components"}>{components}</TextSpellLabel>
        <TextSpellLabel label={"Range"}>{range}</TextSpellLabel>
        <TextSpellLabel label={"Duration"} className="mb-0">
          {duration}
        </TextSpellLabel>
        <View className="border-t border-secondary my-4" />
        {selectedSpell.description.map((line, idx) => (
          <EntryRenderer key={idx} entry={line} />
        ))}
      </Container>
    </InsetScrollView>
  );
}
