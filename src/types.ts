// Core domain types for Missions & Sidequests
import type { QuestType } from './data/questTypes';
export type { QuestType };

export type AttributeId =
  | 'vitality'
  | 'discipline'
  | 'intellect'
  | 'craft'
  | 'creativity'
  | 'charisma'
  | 'empathy'
  | 'resolve';

export type WorldId = 'health' | 'wealth' | 'relationships' | 'lifestyle';

export interface AttributeDef {
  id: AttributeId;
  label: string;
  what: string;
}

export interface WorldDef {
  id: WorldId;
  label: string;
  tagline: string;
  color: string; // primary gem color
  accent: string; // lighter accent
}

export interface Attribute {
  id: AttributeId;
  label: string;
  seedScore: number; // 0-10, starting frame only
  level: number; // starts = seedScore, then uncapped
  xp: number; // progress toward next level
}

export interface Character {
  name: string;
  type: string; // derived MBTI-flavor, e.g. "INTJ — The Architect"
  locked: boolean;
  attributes: Attribute[];
}

export interface Checkpoint {
  id: string;
  title: string;
  done: boolean;
}

export interface Mission {
  id: string;
  worldId: WorldId;
  title: string;
  why: string;
  checkpoints: Checkpoint[];
  attributeTags: AttributeId[];
  xpReward: number;
  status: 'active' | 'completed';
  completedAt?: number;
}

export type QuestSource = 'seed' | 'ai' | 'user';
export type QuestStatus = 'suggested' | 'available' | 'completed' | 'dismissed';

export interface Sidequest {
  id: string;
  worldId: WorldId;
  title: string;
  blurb?: string;
  attributeTags: AttributeId[];
  // Quest-type categories — first entry is the PRIMARY type for this quest.
  // Optional for backward compat with persisted state from before this field.
  questTypes?: QuestType[];
  xpReward: number;
  source: QuestSource;
  status: QuestStatus;
  createdAt: number;
  completedAt?: number;
}

export interface EvidenceEntry {
  id: string;
  refType: 'mission' | 'sidequest' | 'checkpoint';
  refId: string;
  title: string; // snapshot of what was done
  note: string;
  photoKey?: string; // idb-keyval key
  xpAwarded: number;
  attributesAwarded: AttributeId[];
  timestamp: number;
}

export interface Settings {
  anthropicApiKey?: string;
  model: string;
}

