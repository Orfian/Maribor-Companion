import { z } from "zod";

import {
  TableColumnSchema,
  SpeedTypeSchema,
  AbilityBonusSchema,
  SavingThrowProficiencySchema,
  SkillProficiencySchema,
  SkillsSchema,
} from "@/schemas/HelperSchemas";

export type TableColumn = z.infer<typeof TableColumnSchema>;
export type SpeedType = z.infer<typeof SpeedTypeSchema>;
export type AbilityBonus = z.infer<typeof AbilityBonusSchema>;
export type SavingThrowProficiency = z.infer<
  typeof SavingThrowProficiencySchema
>;
export type SkillProficiency = z.infer<typeof SkillProficiencySchema>;
export type Skills = z.infer<typeof SkillsSchema>;

/*
import { Ability, Skill, Speed, TableAlignment } from '@/enums';

export interface TableColumn {
  topLabel?: string;
  label: string;
  rows: string[];
  align: TableAlignment;
  break?: boolean;
}

export interface SpeedType {
  type: Speed;
  number: number;
  hover?: boolean;
}

export interface AbilityBonus {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

export interface SavingThrowProficiency {
  type: Ability;
  specifier?: string;
}

export interface SkillProficiency {
  type: Skill;
  specifier?: string;
}

export interface Skills {
  count: number;
  choices: Skill[];
}
*/
