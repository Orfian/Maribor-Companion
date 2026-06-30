export enum MagicSchool {
  ABJURATION = "ABJURATION",
  CONJURATION = "CONJURATION",
  DIVINATION = "DIVINATION",
  ENCHANTMENT = "ENCHANTMENT",
  EVOCATION = "EVOCATION",
  ILLUSION = "ILLUSION",
  NECROMANCY = "NECROMANCY",
  TRANSMUTATION = "TRANSMUTATION",
}

export const MagicSchoolInfo: Record<MagicSchool, { label: string }> = {
  [MagicSchool.ABJURATION]: { label: "Abjuration" },
  [MagicSchool.CONJURATION]: { label: "Conjuration" },
  [MagicSchool.DIVINATION]: { label: "Divination" },
  [MagicSchool.ENCHANTMENT]: { label: "Enchantment" },
  [MagicSchool.EVOCATION]: { label: "Evocation" },
  [MagicSchool.ILLUSION]: { label: "Illusion" },
  [MagicSchool.NECROMANCY]: { label: "Necromancy" },
  [MagicSchool.TRANSMUTATION]: { label: "Transmutation" },
};
