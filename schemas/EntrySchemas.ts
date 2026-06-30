import { z } from "zod";

import {
  AbilityBonusSchema,
  SavingThrowProficiencySchema,
  SkillProficiencySchema,
  SpeedTypeSchema,
  TableColumnSchema,
} from "@/schemas/HelperSchemas";

import {
  Alignment,
  Condition,
  CreatureType,
  Damage,
  Entry,
  ImageSource,
  Size,
} from "@/enums";
import type { EntryType } from "@/types/EntryTypes";

export const EntryTypeSchema: z.ZodSchema<EntryType> = z.lazy(() =>
  z.discriminatedUnion("type", [
    TextEntrySchema,
    ImageEntrySchema,
    FeatureEntrySchema,
    SubfeatureEntrySchema,
    ListEntrySchema,
    NoteEntrySchema,
    TableEntrySchema,
    TraitEntrySchema,
    CreatureEntrySchema,
  ]),
);

export const TextEntrySchema = z.object({
  type: z.literal(Entry.TEXT),
  entries: z.array(z.string()),
});

export const ImageEntrySchema = z.object({
  type: z.literal(Entry.IMAGE),
  source: z.nativeEnum(ImageSource),
  image: z.string(),
});

export const FeatureEntrySchema = z.object({
  type: z.literal(Entry.FEATURE),
  name: z.string(),
  additional: z.array(z.string()).optional(),
  entries: z.array(EntryTypeSchema),
});

export const SubfeatureEntrySchema = z.object({
  type: z.literal(Entry.SUBFEATURE),
  name: z.string(),
  entries: z.array(EntryTypeSchema),
});

export const ListEntrySchema = z.object({
  type: z.literal(Entry.LIST),
  entries: z.array(z.string()),
});

export const NoteEntrySchema = z.object({
  type: z.literal(Entry.NOTE),
  name: z.string(),
  entries: z.array(EntryTypeSchema),
});

export const TableEntrySchema = z.object({
  type: z.literal(Entry.TABLE),
  name: z.string(),
  columns: z.array(TableColumnSchema),
});

export const TraitEntrySchema = z.object({
  type: z.literal(Entry.TRAIT),
  name: z.string(),
  entries: z.array(EntryTypeSchema),
});

export const CreatureEntrySchema = z.object({
  type: z.literal(Entry.CREATURE),
  name: z.string(),
  size: z.nativeEnum(Size),
  creatureType: z.nativeEnum(CreatureType),
  swarm: z.nativeEnum(Size).optional(),
  creatureTypeSpecifier: z.string().optional(),
  alignment: z.nativeEnum(Alignment),
  ac: z.number(),
  acSpecifier: z.string().optional(),
  hp: z.number(),
  hpSpecifier: z.string().optional(),
  speed: z.array(SpeedTypeSchema),
  initiativeBonus: z.number().optional(),
  abilities: AbilityBonusSchema,
  savingThrows: z.array(SavingThrowProficiencySchema).optional(),
  skills: z.array(SkillProficiencySchema).optional(),
  damageResistances: z.array(z.nativeEnum(Damage)).optional(),
  damageImmunities: z.array(z.nativeEnum(Damage)).optional(),
  damageVulnerabilities: z.array(z.nativeEnum(Damage)).optional(),
  conditionImmunities: z.array(z.nativeEnum(Condition)).optional(),
  senses: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  cr: z.number().optional(),
  pbSpecifier: z.string().optional(),
  traits: z.array(EntryTypeSchema).optional(),
  actions: z.array(EntryTypeSchema).optional(),
  reactions: z.array(EntryTypeSchema).optional(),
  legendaryActions: z.array(EntryTypeSchema).optional(),
  mythicActions: z.array(EntryTypeSchema).optional(),
  lairActions: z.array(EntryTypeSchema).optional(),
  regionalEffects: z.array(EntryTypeSchema).optional(),
  description: z.array(EntryTypeSchema).optional(),
});
