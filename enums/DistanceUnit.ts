export enum DistanceUnit {
  FEET = "FEET",
  MILE = "MILE",
}

export const DistanceUnitInfo: Record<
  DistanceUnit,
  { label: string; plural: string; abbreviation: string }
> = {
  [DistanceUnit.FEET]: { label: "Foot", plural: "Feet", abbreviation: "ft." },
  [DistanceUnit.MILE]: { label: "Mile", plural: "Miles", abbreviation: "mi." },
};
