export enum CreatureType {
  ABERRATION = "ABERRATION",
  BEAST = "BEAST",
  CELESTIAL = "CELESTIAL",
  CONSTRUCT = "CONSTRUCT",
  DRAGON = "DRAGON",
  ELEMENTAL = "ELEMENTAL",
  FEY = "FEY",
  FIEND = "FIEND",
  GIANT = "GIANT",
  HUMANOID = "HUMANOID",
  MONSTROSITY = "MONSTROSITY",
  OOZE = "OOZE",
  PLANT = "PLANT",
  UNDEAD = "UNDEAD",
}

export const CreatureTypeInfo: Record<
  CreatureType,
  { label: string; plural: string }
> = {
  [CreatureType.ABERRATION]: { label: "Aberration", plural: "Aberrations" },
  [CreatureType.BEAST]: { label: "Beast", plural: "Beasts" },
  [CreatureType.CELESTIAL]: { label: "Celestial", plural: "Celestials" },
  [CreatureType.CONSTRUCT]: { label: "Construct", plural: "Constructs" },
  [CreatureType.DRAGON]: { label: "Dragon", plural: "Dragons" },
  [CreatureType.ELEMENTAL]: { label: "Elemental", plural: "Elementals" },
  [CreatureType.FEY]: { label: "Fey", plural: "Fey" },
  [CreatureType.FIEND]: { label: "Fiend", plural: "Fiends" },
  [CreatureType.GIANT]: { label: "Giant", plural: "Giants" },
  [CreatureType.HUMANOID]: { label: "Humanoid", plural: "Humanoids" },
  [CreatureType.MONSTROSITY]: { label: "Monstrosity", plural: "Monstrosities" },
  [CreatureType.OOZE]: { label: "Ooze", plural: "Oozes" },
  [CreatureType.PLANT]: { label: "Plant", plural: "Plants" },
  [CreatureType.UNDEAD]: { label: "Undead", plural: "Undead" },
};
