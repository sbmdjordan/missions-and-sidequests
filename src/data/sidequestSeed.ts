import type { Sidequest } from '../types';

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// Hand-written starter quests so the Log is never empty (no API key needed).
// These are seeded into the store on first run as `available`.
type SeedSpec = Omit<Sidequest, 'id' | 'status' | 'source' | 'createdAt'>;

const SEEDS: SeedSpec[] = [
  // Health
  { worldId: 'health', title: 'Take a 20-minute walk with no phone', attributeTags: ['vitality', 'resolve'], questTypes: ['very-me'], xpReward: 60, blurb: 'Just you and the outdoors. Notice five things.' },
  { worldId: 'health', title: 'Cook a meal from scratch', attributeTags: ['craft', 'vitality'], questTypes: ['opposite-nature'], xpReward: 80, blurb: 'No shortcuts, no delivery. Real ingredients.' },
  { worldId: 'health', title: 'Try a new form of movement', attributeTags: ['vitality', 'creativity'], questTypes: ['adventure'], xpReward: 90, blurb: 'Climbing, swimming, dance — anything new to your body.' },

  // Wealth
  { worldId: 'wealth', title: 'Read about something outside your field for 30 min', attributeTags: ['intellect'], questTypes: ['cognitive-fit'], xpReward: 70, blurb: 'Borrow an idea from a totally different world.' },
  { worldId: 'wealth', title: 'Ship one tiny thing you keep putting off', attributeTags: ['discipline'], questTypes: ['discipline'], xpReward: 80, blurb: 'The 15-minute task that has lived on your list for weeks.' },
  { worldId: 'wealth', title: 'Pitch an idea to someone out loud', attributeTags: ['charisma', 'intellect'], questTypes: ['courage'], xpReward: 90, blurb: 'Practise selling the vision in under two minutes.' },

  // Relationships
  { worldId: 'relationships', title: 'Call someone you have not spoken to in months', attributeTags: ['empathy', 'charisma'], questTypes: ['social'], xpReward: 80, blurb: 'No agenda. Just check in.' },
  { worldId: 'relationships', title: 'Cook or host for two friends', attributeTags: ['empathy', 'craft'], questTypes: ['contribution'], xpReward: 100, blurb: 'Make your place the place tonight.' },
  { worldId: 'relationships', title: 'Write a thank-you message that names something specific', attributeTags: ['empathy'], questTypes: ['identity-upgrade'], xpReward: 50, blurb: 'Tell someone exactly why they mattered.' },

  // Lifestyle
  { worldId: 'lifestyle', title: 'Make something with your hands today', attributeTags: ['craft', 'creativity'], questTypes: ['creative'], xpReward: 70, blurb: 'Draw, build, fix, plant — produce one object.' },
  { worldId: 'lifestyle', title: 'Visit a part of town you have never been to', attributeTags: ['creativity', 'resolve'], questTypes: ['aesthetic-life'], xpReward: 80, blurb: 'Be a tourist where you live.' },
  { worldId: 'lifestyle', title: 'Learn one new song or skill in 20-min bursts this week', attributeTags: ['craft', 'discipline'], questTypes: ['skill-acquisition'], xpReward: 90, blurb: 'Pick a real thing to get measurably better at.' },
];

export function buildSeedQuests(): Sidequest[] {
  const now = Date.now();
  return SEEDS.map((s, i) => ({
    ...s,
    id: `seed-${i}`,
    source: 'seed' as const,
    status: 'available' as const,
    createdAt: now + i,
  }));
}
