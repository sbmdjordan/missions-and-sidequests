import type { WorldDef, WorldId } from '../types';

// Each world is a Spyro-style "homeworld" with its own gem color.
export const WORLDS: WorldDef[] = [
  {
    id: 'health',
    label: 'Health',
    tagline: 'Body & mind',
    color: '#2ecc71',
    accent: '#7bed9f',
  },
  {
    id: 'wealth',
    label: 'Wealth',
    tagline: 'Work & money',
    color: '#f5a623',
    accent: '#ffd166',
  },
  {
    id: 'relationships',
    label: 'Relationships',
    tagline: 'People & bonds',
    color: '#e84393',
    accent: '#ff7eb6',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    tagline: 'Play & living',
    color: '#9b59b6',
    accent: '#c08fe0',
  },
];

export const WORLD_BY_ID: Record<WorldId, WorldDef> = Object.fromEntries(
  WORLDS.map((w) => [w.id, w]),
) as Record<WorldId, WorldDef>;
