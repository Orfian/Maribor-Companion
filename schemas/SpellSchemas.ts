import { z } from "zod";

import { EntryTypeSchema } from "@/schemas/EntrySchemas";
import {
  Ability,
  AreaShape,
  CastingTime,
  Condition,
  Damage,
  DistanceUnit,
  Duration,
  MagicSchool,
  Range,
  SpellAttack,
  TimeUnit,
} from "@/enums";

export const SpellCastingTimeSchema = z.object({
  number: z.number().nullish(),
  unit: z.union([z.nativeEnum(CastingTime), z.nativeEnum(TimeUnit)]),
  ritual: z.boolean(),
  specifier: z.string().nullish(),
});

export const SpellComponentsSchema = z.object({
  verbal: z.boolean(),
  somatic: z.boolean(),
  material: z.boolean(),
  materialsNeeded: z.string().nullish(),
});

export const SpellAreaSchema = z.object({
  shape: z.nativeEnum(AreaShape),
  size: z.number(),
  unit: z.nativeEnum(DistanceUnit),
});

export const SpellRangeSchema = z.object({
  number: z.number().nullish(),
  unit: z.union([z.nativeEnum(Range), z.nativeEnum(DistanceUnit)]),
  area: SpellAreaSchema.nullish(),
});

export const SpellDurationSchema = z.object({
  number: z.number().nullish(),
  unit: z.union([z.nativeEnum(Duration), z.nativeEnum(TimeUnit)]),
  concentration: z.boolean(),
});

export const SpellTraitsSchema = z.object({
  level: z.number(),
  school: z.nativeEnum(MagicSchool),
  castingTime: SpellCastingTimeSchema,
  components: SpellComponentsSchema,
  range: SpellRangeSchema,
  duration: SpellDurationSchema,
});

export const SpellEffectSchema = z.object({
  damage: z.array(z.nativeEnum(Damage)).nullish(),
  attack: z.array(z.nativeEnum(SpellAttack)).nullish(),
  save: z.array(z.nativeEnum(Ability)).nullish(),
  condition: z.array(z.nativeEnum(Condition)).nullish(),
});

export const SpellClassesSchema = z.object({
  name: z.string(),
  subclass: z.string().nullish(),
});

export const SpellMetadataSchema = z.object({
  effect: SpellEffectSchema,
  tags: z.array(z.string()),
  classes: z.array(SpellClassesSchema),
  scaling: z.boolean(),
  circle: z.boolean(),
});

export const SpellSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  source: z.string(),
  traits: SpellTraitsSchema,
  metadata: SpellMetadataSchema,
  description: z.array(EntryTypeSchema),
});
