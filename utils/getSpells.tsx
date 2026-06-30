import { z } from "zod";

import spellJson from "@/assets/data/spells.json";
import { SpellSchema } from "@/schemas/SpellSchemas";

import type { Spell } from "@/types/SpellTypes";

let cachedSpells: Spell[] | null = null;

export function getSpells(): Spell[] {
  if (cachedSpells) {
    return cachedSpells;
  }

  cachedSpells = z.array(SpellSchema).parse(spellJson);

  return cachedSpells;
}

export function clearSpellCache() {
  cachedSpells = null;
}

export function getSpellById(spellId: string): Spell | null {
  const spells = getSpells();
  return spells.find((spell) => spell.id === spellId) || null;
}
