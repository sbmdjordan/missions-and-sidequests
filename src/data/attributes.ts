import type { AttributeDef, AttributeId } from '../types';

export const ATTRIBUTES: AttributeDef[] = [
  { id: 'vitality', label: 'Vitality', what: 'Physical health, energy, fitness' },
  { id: 'discipline', label: 'Discipline', what: 'Consistency, follow-through, structure' },
  { id: 'intellect', label: 'Intellect', what: 'Learning, analysis, problem-solving' },
  { id: 'craft', label: 'Craft', what: 'Hands-on skill, making, dexterity' },
  { id: 'creativity', label: 'Creativity', what: 'Expression, art, novel ideas' },
  { id: 'charisma', label: 'Charisma', what: 'Influence, leadership, social presence' },
  { id: 'empathy', label: 'Empathy', what: 'Connection, care, depth of relationships' },
  { id: 'resolve', label: 'Resolve', what: 'Composure, resilience, calm under pressure' },
];

export const ATTRIBUTE_IDS: AttributeId[] = ATTRIBUTES.map((a) => a.id);

export const ATTRIBUTE_LABEL: Record<AttributeId, string> = Object.fromEntries(
  ATTRIBUTES.map((a) => [a.id, a.label]),
) as Record<AttributeId, string>;
