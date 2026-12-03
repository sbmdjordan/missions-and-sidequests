// The 12 sidequest type categories. Used as a second axis (alongside worlds)
// so quests can be filtered by what KIND of thing they are.

export interface QuestTypeDef {
  id: string;
  label: string;
  what: string; // short hint shown in the picker hint panel
}

export const QUEST_TYPES = [
  { id: 'very-me', label: 'Very Me', what: 'Naturally aligned with your taste, identity, curiosity — depth, freedom, solitude, beauty, spirituality, unusual life experiences.' },
  { id: 'cognitive-fit', label: 'Cognitive Fit', what: 'Suits abstract systems-thinking — produces a framework, essay, map, model or theory.' },
  { id: 'opposite-nature', label: 'Opposite-Nature', what: 'Trains what does NOT come naturally — embodied, hands-on, physical, slightly uncomfortable.' },
  { id: 'creative', label: 'Creative Endeavour', what: 'Make something expressive — art, music, writing, film, design, performance. Ends with an artefact.' },
  { id: 'social', label: 'Social', what: 'Real human contact — connection, generosity, charisma, vulnerability, warmth.' },
  { id: 'courage', label: 'Courage', what: 'Controlled discomfort — risk rejection, awkwardness, embarrassment in a way that builds boldness.' },
  { id: 'skill-acquisition', label: 'Skill Acquisition', what: 'Measurably better at a skill — practice, feedback, a clear milestone.' },
  { id: 'aesthetic-life', label: 'Aesthetic Life', what: 'Life feels more beautiful, intentional, cinematic — environment, style, atmosphere, sensory experience.' },
  { id: 'discipline', label: 'Discipline', what: 'Consistency and self-command — simple, repeatable, slightly demanding. Keep a promise to yourself.' },
  { id: 'adventure', label: 'Adventure', what: 'Novelty and story — leave the routine, enter a slightly unknown environment.' },
  { id: 'contribution', label: 'Contribution', what: 'Help, teach, serve or support someone else — give value without trying to gain.' },
  { id: 'identity-upgrade', label: 'Identity Upgrade', what: 'Become someone who __. Framed as identity-building, not just a task.' },
] as const;

export type QuestType = (typeof QUEST_TYPES)[number]['id'];

export const QUEST_TYPE_IDS: QuestType[] = QUEST_TYPES.map((q) => q.id);

export const QUEST_TYPE_LABEL: Record<QuestType, string> = Object.fromEntries(
  QUEST_TYPES.map((q) => [q.id, q.label]),
) as Record<QuestType, string>;
