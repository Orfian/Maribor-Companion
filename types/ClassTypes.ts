import { z } from "zod";

import {
  ClassSchema,
  ClassTraitsSchema,
  MulticlassSchema,
  ClassFeaturesTableSchema,
  SubclassSchema,
  ClassResourceSchema,
} from "@/schemas/ClassSchemas";

export type Class = z.infer<typeof ClassSchema>;
export type Traits = z.infer<typeof ClassTraitsSchema>;
export type Multiclass = z.infer<typeof MulticlassSchema>;
export type FeaturesTable = z.infer<typeof ClassFeaturesTableSchema>;
export type Subclass = z.infer<typeof SubclassSchema>;
export type ClassResource = z.infer<typeof ClassResourceSchema>;

/*
import { EntryType } from "@/types/EntryTypes";
import { Skills, TableColumn } from "@/types/HelperTypes";
import { Ability, Caster } from "@/enums";

export interface Class {
  id: string;
  name: string;
  icon: string;
  description: EntryType[];
  traits: Traits;
  multiclass: Multiclass;
  featuresTable: FeaturesTable;
  features: EntryType[][];
  subclassLevels: number[];
  asiLevels: number[];
  subclasses: Subclass[];
  resources?: Resource[];
}

export interface Traits {
  primaryAbility: Ability[][];
  hitDie: number;
  savingThrows: Ability[];
  skills: Skills;
  weapons?: string[];
  armor?: string[];
  tools?: string[];
  equipment: string[][];
}

export interface Multiclass {
  skills?: number;
  weapons?: string[];
  armor?: string[];
  tools?: string[];
}

export interface FeaturesTable {
  columns: TableColumn[];
  caster: Caster;
}

export interface Subclass {
  id: string;
  name: string;
  additional?: string;
  description: EntryType[];
  features: EntryType[][];
}

export interface Resource {
  id: string;
  name: string;
  categories: string[];
  description: EntryType[];
  entries: EntryType[][];
}
*/
