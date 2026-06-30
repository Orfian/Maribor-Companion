export enum Ability {
  STRENGTH = "STRENGTH",
  DEXTERITY = "DEXTERITY",
  CONSTITUTION = "CONSTITUTION",
  INTELLIGENCE = "INTELLIGENCE",
  WISDOM = "WISDOM",
  CHARISMA = "CHARISMA",
}

export const AbilityInfo: Record<
  Ability,
  { label: string; abbreviation: string }
> = {
  [Ability.STRENGTH]: { label: "Strength", abbreviation: "STR" },
  [Ability.DEXTERITY]: { label: "Dexterity", abbreviation: "DEX" },
  [Ability.CONSTITUTION]: { label: "Constitution", abbreviation: "CON" },
  [Ability.INTELLIGENCE]: { label: "Intelligence", abbreviation: "INT" },
  [Ability.WISDOM]: { label: "Wisdom", abbreviation: "WIS" },
  [Ability.CHARISMA]: { label: "Charisma", abbreviation: "CHA" },
};
