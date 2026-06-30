import { Ability } from "./Ability";

export enum Skill {
  ACROBATICS = "ACROBATICS",
  ANIMAL_HANDLING = "ANIMAL_HANDLING",
  ARCANA = "ARCANA",
  ATHLETICS = "ATHLETICS",
  DECEPTION = "DECEPTION",
  HISTORY = "HISTORY",
  INSIGHT = "INSIGHT",
  INTIMIDATION = "INTIMIDATION",
  INVESTIGATION = "INVESTIGATION",
  MEDICINE = "MEDICINE",
  NATURE = "NATURE",
  PERCEPTION = "PERCEPTION",
  PERFORMANCE = "PERFORMANCE",
  PERSUASION = "PERSUASION",
  RELIGION = "RELIGION",
  SLEIGHT_OF_HAND = "SLEIGHT_OF_HAND",
  STEALTH = "STEALTH",
  SURVIVAL = "SURVIVAL",
}

export const SkillInfo: Record<Skill, { label: string; ability: Ability }> = {
  [Skill.ACROBATICS]: { label: "Acrobatics", ability: Ability.DEXTERITY },
  [Skill.ANIMAL_HANDLING]: {
    label: "Animal Handling",
    ability: Ability.WISDOM,
  },
  [Skill.ARCANA]: { label: "Arcana", ability: Ability.INTELLIGENCE },
  [Skill.ATHLETICS]: { label: "Athletics", ability: Ability.STRENGTH },
  [Skill.DECEPTION]: { label: "Deception", ability: Ability.CHARISMA },
  [Skill.HISTORY]: { label: "History", ability: Ability.INTELLIGENCE },
  [Skill.INSIGHT]: { label: "Insight", ability: Ability.WISDOM },
  [Skill.INTIMIDATION]: { label: "Intimidation", ability: Ability.CHARISMA },
  [Skill.INVESTIGATION]: {
    label: "Investigation",
    ability: Ability.INTELLIGENCE,
  },
  [Skill.MEDICINE]: { label: "Medicine", ability: Ability.WISDOM },
  [Skill.NATURE]: { label: "Nature", ability: Ability.INTELLIGENCE },
  [Skill.PERCEPTION]: { label: "Perception", ability: Ability.WISDOM },
  [Skill.PERFORMANCE]: { label: "Performance", ability: Ability.CHARISMA },
  [Skill.PERSUASION]: { label: "Persuasion", ability: Ability.CHARISMA },
  [Skill.RELIGION]: { label: "Religion", ability: Ability.INTELLIGENCE },
  [Skill.SLEIGHT_OF_HAND]: {
    label: "Sleight of Hand",
    ability: Ability.DEXTERITY,
  },
  [Skill.STEALTH]: { label: "Stealth", ability: Ability.DEXTERITY },
  [Skill.SURVIVAL]: { label: "Survival", ability: Ability.WISDOM },
};
