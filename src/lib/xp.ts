import type { Attribute, AttributeId } from '../types';

// XP cost to advance FROM `level` to `level + 1`. Rises with level: 100 * level.
// Guard the level-0 case so the first level always costs something.
export function xpForNext(level: number): number {
  return 100 * Math.max(level, 1);
}

export interface LevelUp {
  id: AttributeId;
  from: number;
  to: number;
}

// Split a quest's XP reward across its tagged attributes (even split, remainder
// goes to the first tag). Returns xp-per-attribute keyed by attribute id.
export function splitXp(total: number, tags: AttributeId[]): Record<string, number> {
  const out: Record<string, number> = {};
  if (tags.length === 0) return out;
  const base = Math.floor(total / tags.length);
  let remainder = total - base * tags.length;
  for (const t of tags) {
    out[t] = base + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder--;
  }
  return out;
}

// Apply XP to an attribute, leveling up as many times as the XP allows.
// Mutates a copy and returns it plus how many levels were gained.
export function applyXp(attr: Attribute, amount: number): { attr: Attribute; gained: number } {
  let { level, xp } = attr;
  xp += amount;
  let gained = 0;
  while (xp >= xpForNext(level)) {
    xp -= xpForNext(level);
    level++;
    gained++;
  }
  return { attr: { ...attr, level, xp }, gained };
}

// Rank/title from the sum of all attribute levels.
const RANKS: { min: number; label: string }[] = [
  { min: 0, label: 'Novice' },
  { min: 40, label: 'Apprentice' },
  { min: 70, label: 'Adept' },
  { min: 110, label: 'Veteran' },
  { min: 160, label: 'Master' },
  { min: 220, label: 'Grandmaster' },
  { min: 300, label: 'Legend' },
];

export function rankFromLevels(totalLevel: number): string {
  let rank = RANKS[0].label;
  for (const r of RANKS) if (totalLevel >= r.min) rank = r.label;
  return rank;
}
