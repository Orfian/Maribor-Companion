import { z } from "zod";

import { Ability, Skill, Speed, TableAlignment } from "@/enums";

export const TableColumnSchema = z.object({
  topLabel: z.string().optional(),
  label: z.string(),
  rows: z.array(z.string()),
  align: z.nativeEnum(TableAlignment),
  break: z.boolean().optional(),
});

export const SpeedTypeSchema = z.object({
  type: z.nativeEnum(Speed),
  number: z.number(),
  hover: z.boolean().optional(),
});

export const AbilityBonusSchema = z.object({
  strength: z.number(),
  dexterity: z.number(),
  constitution: z.number(),
  intelligence: z.number(),
  wisdom: z.number(),
  charisma: z.number(),
});

export const SavingThrowProficiencySchema = z.object({
  type: z.nativeEnum(Ability),
  specifier: z.string().optional(),
});

export const SkillProficiencySchema = z.object({
  type: z.nativeEnum(Skill),
  specifier: z.string().optional(),
});

export const SkillsSchema = z.object({
  count: z.number(),
  choices: z.array(z.nativeEnum(Skill)),
});
