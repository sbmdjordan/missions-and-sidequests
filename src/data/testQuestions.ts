import type { AttributeId } from '../types';

export interface TestQuestion {
  id: string;
  attribute: AttributeId;
  text: string;
}

// 3 statements per attribute. Rated 1 (strongly disagree) -> 5 (strongly agree).
// All positively framed toward the attribute, so higher = more of that trait.
// These synthesize MBTI / Holland / Big 5 / cognitive-motor into the 8 attributes.
export const TEST_QUESTIONS: TestQuestion[] = [
  // Vitality
  { id: 'vit1', attribute: 'vitality', text: 'I have plenty of physical energy to get through my day.' },
  { id: 'vit2', attribute: 'vitality', text: 'I move my body and stay active most days.' },
  { id: 'vit3', attribute: 'vitality', text: 'I take care of my sleep, food, and fitness on purpose.' },

  // Discipline
  { id: 'dis1', attribute: 'discipline', text: 'When I commit to something, I follow through to the end.' },
  { id: 'dis2', attribute: 'discipline', text: 'I like plans, structure, and finishing what I start.' },
  { id: 'dis3', attribute: 'discipline', text: 'I can keep going at a task even when it stops being fun.' },

  // Intellect
  { id: 'int1', attribute: 'intellect', text: 'I enjoy digging into ideas and figuring out how things work.' },
  { id: 'int2', attribute: 'intellect', text: 'I learn new concepts quickly and like analysing problems.' },
  { id: 'int3', attribute: 'intellect', text: 'I would rather think a problem through than act on instinct.' },

  // Craft
  { id: 'cra1', attribute: 'craft', text: 'I like working with my hands and making tangible things.' },
  { id: 'cra2', attribute: 'craft', text: 'I am good at practical, hands-on tasks and tools.' },
  { id: 'cra3', attribute: 'craft', text: 'I learn best by physically doing rather than reading about it.' },

  // Creativity
  { id: 'cre1', attribute: 'creativity', text: 'I often come up with new or unusual ideas.' },
  { id: 'cre2', attribute: 'creativity', text: 'I enjoy expressing myself through art, writing, or making.' },
  { id: 'cre3', attribute: 'creativity', text: 'I am drawn to possibilities and imagining what could be.' },

  // Charisma
  { id: 'cha1', attribute: 'charisma', text: 'I feel energised around people and enjoy being social.' },
  { id: 'cha2', attribute: 'charisma', text: 'I can persuade people and take the lead in a group.' },
  { id: 'cha3', attribute: 'charisma', text: 'I am comfortable being the centre of attention.' },

  // Empathy
  { id: 'emp1', attribute: 'empathy', text: 'I notice how other people are feeling and care about it.' },
  { id: 'emp2', attribute: 'empathy', text: 'I invest real time in my close relationships.' },
  { id: 'emp3', attribute: 'empathy', text: 'I would rather harmonise with people than win an argument.' },

  // Resolve
  { id: 'res1', attribute: 'resolve', text: 'I stay calm and steady under pressure.' },
  { id: 'res2', attribute: 'resolve', text: 'I bounce back quickly after setbacks.' },
  { id: 'res3', attribute: 'resolve', text: 'My mood stays stable even when things go wrong.' },
];

export const LIKERT_LABELS = [
  'Strongly disagree',
  'Disagree',
  'Neutral',
  'Agree',
  'Strongly agree',
];
