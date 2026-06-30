import {
  Alignment,
  Condition,
  CreatureType,
  Damage,
  Entry,
  ImageSource,
  Size,
} from "@/enums";
import {
  AbilityBonus,
  SavingThrowProficiency,
  SkillProficiency,
  SpeedType,
  TableColumn,
} from "@/types/HelperTypes";

export type EntryType =
  | TextEntry
  | ImageEntry
  | FeatureEntry
  | SubfeatureEntry
  | ListEntry
  | NoteEntry
  | TableEntry
  | TraitEntry
  | CreatureEntry;

export interface TextEntry {
  type: Entry.TEXT;
  entries: string[];
}

export interface ImageEntry {
  type: Entry.IMAGE;
  source: ImageSource;
  image: string;
}

export interface FeatureEntry {
  type: Entry.FEATURE;
  name: string;
  additional?: string[];
  entries: EntryType[];
}

export interface SubfeatureEntry {
  type: Entry.SUBFEATURE;
  name: string;
  entries: EntryType[];
}

export interface ListEntry {
  type: Entry.LIST;
  entries: string[];
}

export interface NoteEntry {
  type: Entry.NOTE;
  name: string;
  entries: EntryType[];
}

export interface TableEntry {
  type: Entry.TABLE;
  name: string;
  columns: TableColumn[];
}

export interface TraitEntry {
  type: Entry.TRAIT;
  name: string;
  entries: EntryType[];
}

export interface CreatureEntry {
  type: Entry.CREATURE;
  name: string;
  size: Size;
  creatureType: CreatureType;
  swarm?: Size;
  creatureTypeSpecifier?: string;
  alignment: Alignment;
  ac: number;
  acSpecifier?: string;
  hp: number;
  hpSpecifier?: string;
  speed: SpeedType[];
  initiativeBonus?: number;
  abilities: AbilityBonus;
  savingThrows?: SavingThrowProficiency[];
  skills?: SkillProficiency[];
  damageResistances?: Damage[];
  damageImmunities?: Damage[];
  damageVulnerabilities?: Damage[];
  conditionImmunities?: Condition[];
  senses?: string[];
  languages?: string[];
  cr?: number;
  pbSpecifier?: string;
  traits?: EntryType[];
  actions?: EntryType[];
  reactions?: EntryType[];
  legendaryActions?: EntryType[];
  mythicActions?: EntryType[];
  lairActions?: EntryType[];
  regionalEffects?: EntryType[];
  description?: EntryType[];
}
