import { z } from "zod";

import { EntryTypeSchema } from "@/schemas/EntrySchemas";
import { SkillsSchema, TableColumnSchema } from "@/schemas/HelperSchemas";

import { Ability, Caster } from "@/enums";

export const ClassTraitsSchema = z.object({
  primaryAbility: z.array(z.array(z.nativeEnum(Ability))),
  hitDie: z.number(),
  savingThrows: z.array(z.nativeEnum(Ability)),
  skills: SkillsSchema,
  weapons: z.array(z.string()).optional(),
  armor: z.array(z.string()).optional(),
  tools: z.array(z.string()).optional(),
  equipment: z.array(z.array(z.string())),
});

export const MulticlassSchema = z.object({
  skills: z.number().optional(),
  weapons: z.array(z.string()).optional(),
  armor: z.array(z.string()).optional(),
  tools: z.array(z.string()).optional(),
});

export const ClassFeaturesTableSchema = z.object({
  columns: z.array(TableColumnSchema),
  caster: z.nativeEnum(Caster),
});

export const SubclassSchema = z.object({
  id: z.string(),
  name: z.string(),
  additional: z.string().optional(),
  description: z.array(EntryTypeSchema),
  features: z.array(z.array(EntryTypeSchema)),
});

export const ClassResourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  categories: z.array(z.string()),
  description: z.array(EntryTypeSchema),
  entries: z.array(z.array(EntryTypeSchema)),
});

export const ClassSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  description: z.array(EntryTypeSchema),
  traits: ClassTraitsSchema,
  multiclass: MulticlassSchema,
  featuresTable: ClassFeaturesTableSchema,
  features: z.array(z.array(EntryTypeSchema)),
  subclassLevels: z.array(z.number()),
  asiLevels: z.array(z.number()),
  subclasses: z.array(SubclassSchema),
  resources: z.array(ClassResourceSchema).optional(),
});
