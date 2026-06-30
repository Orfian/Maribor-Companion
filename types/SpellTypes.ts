import { z } from "zod";

import {
  SpellSchema,
  SpellCastingTimeSchema,
  SpellComponentsSchema,
  SpellAreaSchema,
  SpellRangeSchema,
  SpellDurationSchema,
  SpellTraitsSchema,
  SpellEffectSchema,
  SpellClassesSchema,
  SpellMetadataSchema,
} from "@/schemas/SpellSchemas";

export type Spell = z.infer<typeof SpellSchema>;
export type SpellCastingTime = z.infer<typeof SpellCastingTimeSchema>;
export type SpellComponents = z.infer<typeof SpellComponentsSchema>;
export type SpellArea = z.infer<typeof SpellAreaSchema>;
export type SpellRange = z.infer<typeof SpellRangeSchema>;
export type SpellDuration = z.infer<typeof SpellDurationSchema>;
export type SpellTraits = z.infer<typeof SpellTraitsSchema>;
export type SpellEffect = z.infer<typeof SpellEffectSchema>;
export type SpellClasses = z.infer<typeof SpellClassesSchema>;
export type SpellMetadata = z.infer<typeof SpellMetadataSchema>;
