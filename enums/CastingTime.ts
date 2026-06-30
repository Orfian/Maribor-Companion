export enum CastingTime {
  ACTION = "ACTION",
  BONUS_ACTION = "BONUS_ACTION",
  REACTION = "REACTION",
  SPECIAL = "SPECIAL",
}

export const CastingTimeInfo: Record<
  CastingTime,
  { label: string; plural?: string }
> = {
  [CastingTime.ACTION]: { label: "Action" },
  [CastingTime.BONUS_ACTION]: { label: "Bonus Action" },
  [CastingTime.REACTION]: { label: "Reaction" },
  [CastingTime.SPECIAL]: { label: "Special" },
};
