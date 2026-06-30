export enum SpellAttack {
  MELEE = "MELEE",
  RANGED = "RANGED",
}

export const SpellAttackInfo: Record<SpellAttack, { label: string }> = {
  [SpellAttack.MELEE]: { label: "Melee" },
  [SpellAttack.RANGED]: { label: "Ranged" },
};
