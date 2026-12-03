import type { AttributeId } from '../types';
import { ATTRIBUTE_IDS } from './attributes';
import { TEST_QUESTIONS } from './testQuestions';

export type Answers = Record<string, number>; // questionId -> 1..5

// Convert raw Likert answers into a 0-10 seed score per attribute.
// Each attribute has N questions, raw range [N, 5N]; mapped linearly to 0-10.
export function scoreSeeds(answers: Answers): Record<AttributeId, number> {
  const seeds = {} as Record<AttributeId, number>;
  for (const attr of ATTRIBUTE_IDS) {
    const qs = TEST_QUESTIONS.filter((q) => q.attribute === attr);
    const n = qs.length;
    const raw = qs.reduce((sum, q) => sum + (answers[q.id] ?? 3), 0);
    const min = n * 1;
    const max = n * 5;
    const score = ((raw - min) / (max - min)) * 10;
    seeds[attr] = Math.round(score);
  }
  return seeds;
}

// Derive an MBTI-flavour type + title from final attribute scores (flavour only).
const TITLES: Record<string, string> = {
  INTJ: 'The Architect', INTP: 'The Thinker', ENTJ: 'The Commander', ENTP: 'The Debater',
  INFJ: 'The Advocate', INFP: 'The Dreamer', ENFJ: 'The Protagonist', ENFP: 'The Spark',
  ISTJ: 'The Logistician', ISFJ: 'The Defender', ESTJ: 'The Director', ESFJ: 'The Host',
  ISTP: 'The Maker', ISFP: 'The Artisan', ESTP: 'The Daredevil', ESFP: 'The Performer',
};

export function deriveType(scores: Record<AttributeId, number>): string {
  const e = scores.charisma >= 5 ? 'E' : 'I';
  const n = (scores.creativity + scores.intellect) / 2 >= scores.craft ? 'N' : 'S';
  const t = scores.intellect >= scores.empathy ? 'T' : 'F';
  const j = scores.discipline >= 5 ? 'J' : 'P';
  return TITLES[`${e}${n}${t}${j}`] ?? 'The Adventurer';
}

// Strip any legacy "XXXX — " MBTI prefix from a stored character.type
// so already-locked characters display just the title going forward.
export function displayTitle(type: string): string {
  const idx = type.indexOf('— ');
  return idx >= 0 ? type.slice(idx + 2).trim() : type;
}

export function totalBudget(seeds: Record<AttributeId, number>): number {
  return ATTRIBUTE_IDS.reduce((sum, a) => sum + seeds[a], 0);
}
