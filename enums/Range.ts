export enum Range {
  SELF = "SELF",
  TOUCH = "TOUCH",
  SIGHT = "SIGHT",
  UNLIMITED = "UNLIMITED",
  SPECIAL = "SPECIAL",
}

export const RangeInfo: Record<Range, { label: string }> = {
  [Range.SELF]: { label: "Self" },
  [Range.TOUCH]: { label: "Touch" },
  [Range.SIGHT]: { label: "Sight" },
  [Range.UNLIMITED]: { label: "Unlimited" },
  [Range.SPECIAL]: { label: "Special" },
};
