export enum Alignment {
  LAWFUL_GOOD = "LAWFUL_GOOD",
  NEUTRAL_GOOD = "NEUTRAL_GOOD",
  CHAOTIC_GOOD = "CHAOTIC_GOOD",
  LAWFUL_NEUTRAL = "LAWFUL_NEUTRAL",
  NEUTRAL = "NEUTRAL",
  CHAOTIC_NEUTRAL = "CHAOTIC_NEUTRAL",
  LAWFUL_EVIL = "LAWFUL_EVIL",
  NEUTRAL_EVIL = "NEUTRAL_EVIL",
  CHAOTIC_EVIL = "CHAOTIC_EVIL",
  UNALIGNED = "UNALIGNED",
  ANY = "ANY",
}

export const AlignmentInfo: Record<Alignment, { label: string }> = {
  [Alignment.LAWFUL_GOOD]: { label: "Lawful Good" },
  [Alignment.NEUTRAL_GOOD]: { label: "Neutral Good" },
  [Alignment.CHAOTIC_GOOD]: { label: "Chaotic Good" },
  [Alignment.LAWFUL_NEUTRAL]: { label: "Lawful Neutral" },
  [Alignment.NEUTRAL]: { label: "Neutral" },
  [Alignment.CHAOTIC_NEUTRAL]: { label: "Chaotic Neutral" },
  [Alignment.LAWFUL_EVIL]: { label: "Lawful Evil" },
  [Alignment.NEUTRAL_EVIL]: { label: "Neutral Evil" },
  [Alignment.CHAOTIC_EVIL]: { label: "Chaotic Evil" },
  [Alignment.UNALIGNED]: { label: "Unaligned" },
  [Alignment.ANY]: { label: "Any" },
};
