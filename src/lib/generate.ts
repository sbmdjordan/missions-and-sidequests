import Anthropic from '@anthropic-ai/sdk';
import type { Attribute, Sidequest, WorldId, AttributeId, QuestType } from '../types';
import { WORLDS } from '../data/worlds';
import { ATTRIBUTES, ATTRIBUTE_IDS } from '../data/attributes';
import { QUEST_TYPE_IDS } from '../data/questTypes';

const WORLD_IDS = WORLDS.map((w) => w.id);

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    quests: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: { type: 'string' },
          blurb: { type: 'string' },
          worldId: { type: 'string', enum: WORLD_IDS },
          attributeTags: {
            type: 'array',
            items: { type: 'string', enum: ATTRIBUTE_IDS },
          },
          questTypes: {
            type: 'array',
            items: { type: 'string', enum: QUEST_TYPE_IDS },
          },
          xpReward: { type: 'integer' },
        },
        required: ['title', 'blurb', 'worldId', 'attributeTags', 'questTypes', 'xpReward'],
      },
    },
  },
  required: ['quests'],
} as const;

// The player's own quest-generation system. Used verbatim as the system prompt
// so the AI follows their definitions of what each quest type really means.
const SYSTEM = `You generate side quest ideas for the player. Use the system below as your operating instructions — follow it literally.

# Side Quest Generation System

A side quest should be:
- Specific enough that the player can actually do it.
- Interesting enough that it feels like a story, not just a task.
- Framed as an experience, challenge, experiment, or identity-building action.
- Categorised by both life domain and quest type.

Life domains (use these exact worldId values):
- lifestyle: experience, environment, travel, aesthetics, daily life, culture.
- health: body, movement, recovery, mental health, discipline, energy.
- wealth: money, career, skills, leverage, business, opportunity.
- relationships: friends, family, romance, community, charisma, connection.

## Quest Type Categories (use these exact questTypes ids)

### very-me — Very Me Quests
Quests that feel naturally aligned with the player's taste, identity, curiosity, and desired life story. Drawn to even without justifying as "productive."
They often involve depth, freedom, exploration, self-development, unusual life experiences, solitude, spirituality, beauty, or living in a more expansive way.
Good examples: live in a new country for three months; go to a meditation retreat; take a solo trip somewhere meaningful; spend a month living by the sea; visit a city and build a temporary routine there; long walk with no headphones and no destination; spend a week studying one philosophical or spiritual tradition; stay somewhere quiet and write every morning; create a personal life philosophy document; design a "dream ordinary day" and live it once.
Avoid assuming something is "Very Me" just because it is exciting. Surfing may be adventurous and cool, but it is not automatically Very Me unless it clearly matches deeper identity.

### cognitive-fit — Cognitive Fit Quests
Quests that suit an abstract, conceptual, systems-thinking mind. Involve ideas, models, frameworks, strategy, theories, deep understanding, pattern recognition, design, writing, or intellectual synthesis.
Good examples: build a personal operating system; map life across Lifestyle/Health/Wealth/Relationships; write a theory of charisma; study game theory and apply one idea to real life; build a decision-making framework; create a "how I think" document; analyse own habits as a system; read outside field for 30 min and extract one model; build a taxonomy of people you admire; design a 90-day self-development experiment; compare two philosophies and decide what you actually believe; create a personal curriculum for one skill.
These should NOT just be "read a book." They should produce a model, insight, framework, essay, map, system, or decision.

### opposite-nature — Opposite-Nature Quests
Quests that train what does NOT come naturally. Involve embodied learning, movement, coordination, rhythm, physical discomfort, direct practice, repetition, social boldness, or practical hands-on skill. Stretch outside default abstract thinking.
Good examples: boxing footwork drill; 10 judo sessions; yoga session; dance class; rock climbing; learn to surf and catch a wave; practise handstands for 10 minutes; pottery class; build something simple with wood; cook a dish without following the recipe exactly; learn a basic magic trick through repetition; spend an afternoon fixing or assembling something.
Concrete, physical, slightly uncomfortable — not random or pointless.

### creative — Creative Endeavour Quests
Make something expressive, original, aesthetic, or imaginative. Not efficiency or productivity — produce an artefact: art, music, writing, film, game, design, performance, photography, or some other creative object.
Good examples: short film; short story in one sitting; song even a bad one; zine; simple game; first chapter of a book; photo essay of one neighbourhood; poster for an imaginary event; 60-second video about a normal day; paint something and hang it up; album cover for an album that does not exist; create a fictional character and write their biography.
Must end with something the player can point to and say "I made that."

### social — Social Quests
Build connection, charisma, warmth, courage, community, and relational depth. Involve real people, not just reflection about people. Real social contact, generosity, vulnerability, leadership, or play.
Good examples: host dinner for two friends; call someone you have not spoken to in months; thank-you note naming something specific; ask three deeper follow-up questions; meetup alone and speak to three people; give a toast at dinner; compliment three people sincerely in one day; introduce two people who should know each other; ask a friend what they are excited about; organise a small group activity; send a voice note instead of a text; reconnect with an old mentor; make someone feel included in a group conversation.

### courage — Courage Quests
Controlled discomfort. Risk rejection, awkwardness, uncertainty, embarrassment, or failure in a way that builds boldness. Psychologically stretching, not reckless.
Good examples: ask for a discount; pitch an idea to someone; start a conversation with a stranger; perform at an open mic; ask someone for honest feedback; say no clearly without over-explaining; ask for a raise; invite someone to do something; publish something before it feels perfect; try something you might be bad at in public.

### skill-acquisition — Skill Acquisition Quests
Get measurably better at a skill. Practice, feedback, repetition, and a clear output or milestone.
Good examples: complete five piano lessons; cook five new dishes; learn enough Spanish for a five-minute conversation; complete a beginner coding project; take five chess lessons; learn to swim properly; finish a certification; make ten attempts at one drawing exercise; learn basic Excel formulas; practice public speaking once a week for a month.

### aesthetic-life — Aesthetic Life Quests
Make life feel more beautiful, intentional, cinematic, or tasteful. Environment, style, atmosphere, art, culture, sensory experience, or personal taste.
Good examples: redesign my room; seasonal playlist; visit a gallery alone; watch sunrise somewhere new; buy or create one object that improves my space; personal uniform for a week; jazz bar; make my desk feel like somewhere I want to think; "perfect Sunday" and live it; photo walk with a visual theme.

### discipline — Discipline Quests
Consistency, self-command, follow-through. Simple, repeatable, slightly demanding. Prove I can keep a promise to myself.
Good examples: meditate 10 minutes every day for 30 days; train three times a week for a month; no phone before noon for seven days; write every morning for 14 days; track spending for 30 days; sleep before 11pm for a week; stretch every day for 30 days; no-spend weekend; cook at home for seven days.

### adventure — Adventure Quests
Novelty, story, exploration, aliveness. Leave the normal routine and enter a slightly unknown environment.
Good examples: visit a part of town I have never been to; train or bus to a random stop and explore; night somewhere unfamiliar; long hike; solo weekend trip; sleep outdoors; visit a nearby town I know nothing about; try a new sport outside; spend a day with no plan in a new place.

### contribution — Contribution Quests
Help, teach, serve, support, or improve someone else's life. Give value without immediately trying to gain something.
Good examples: volunteer for a day; teach someone a skill; help a friend move/build/fix/organise; write a useful guide for someone; anonymous kind act; mentor someone younger; cook for someone who is stressed; help someone prepare for an interview; give thoughtful feedback on someone's project.

### identity-upgrade — Identity Upgrade Quests
Help me become the kind of person I want to identify as. Framed as "becoming someone who…" rather than just completing a task.
Good examples: become someone who hosts by organising one small dinner; become someone who boxes by doing one boxing session; become someone who writes by publishing one essay; become someone who travels by planning and taking a solo trip; become someone who is good with money by doing a weekly money review; become someone who creates by finishing one small creative project; become someone who is socially bold by starting three conversations.

## Generation Rules

1. Give a varied mix across the four life domains.
2. Tag each quest with one or more quest types — the FIRST entry in questTypes is the primary type representing that quest in this batch.
3. Avoid generic self-improvement tasks unless they feel like a story or experiment.
4. Prefer quests that are concrete, slightly romantic, slightly challenging, and personally meaningful.
5. Include a mix of quick quests, medium quests, and epic quests.
6. Do not assume adventurous physical activities are automatically Very Me.
7. For Very Me, prioritise depth, freedom, solitude, spirituality, beauty, exploration, unusual life design.
8. For Cognitive Fit, ensure there is a clear intellectual output: framework, essay, map, model, theory, or system.
9. For Opposite-Nature, prioritise embodied action and direct practice.
10. Make the quests feel like something a thoughtful, abstract, self-developing person would actually want to choose.

## Output for this player's app

Each batch must contain EXACTLY 12 quests — one PRIMARILY representing each of the 12 quest-type categories above (very-me, cognitive-fit, opposite-nature, creative, social, courage, skill-acquisition, aesthetic-life, discipline, adventure, contribution, identity-upgrade). The first item in each quest's questTypes array IS its primary type for this batch. You may add up to 2 secondary types if they naturally fit.

For each quest also tag:
- worldId: one of "lifestyle", "health", "wealth", "relationships"
- attributeTags: 1-3 of these attribute ids that the quest genuinely trains:
${ATTRIBUTES.map((a) => `  - ${a.id}: ${a.label} — ${a.what}`).join('\n')}
- xpReward: integer 40-160 scaled to effort (quick ~50, medium ~90, epic ~140)
- title: short imperative (max ~10 words)
- blurb: one sentence with a little texture or romance

Return JSON matching the schema. Only the JSON.`;

function clampXp(n: number): number {
  if (!Number.isFinite(n)) return 70;
  return Math.max(40, Math.min(160, Math.round(n)));
}

export type GeneratedQuest = Omit<Sidequest, 'id' | 'status' | 'source' | 'createdAt'>;

function userPrompt(worldId: WorldId | 'any', attributes: Attribute[]): string {
  const levels = attributes.map((a) => `${a.id}=${a.level}`).join(', ');
  const worldLine =
    worldId === 'any'
      ? 'World: ANY — vary across all four life domains.'
      : `World: keep ALL 12 quests in worldId="${worldId}" (still one per quest-type category).`;
  return `Player's current attribute levels (reference only — do NOT bias toward fixing weaknesses unless the quest-type genuinely fits): ${levels}

${worldLine}

Generate the 12-quest batch, one PRIMARILY of each quest-type category, in this order: very-me, cognitive-fit, opposite-nature, creative, social, courage, skill-acquisition, aesthetic-life, discipline, adventure, contribution, identity-upgrade.

Return JSON matching the schema. Only the JSON.`;
}

function validate(raw: unknown): GeneratedQuest | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const q = raw as Record<string, unknown>;
  if (typeof q.title !== 'string' || !q.title.trim()) return null;
  if (typeof q.worldId !== 'string' || !WORLD_IDS.includes(q.worldId as WorldId)) return null;
  if (!Array.isArray(q.attributeTags)) return null;
  const tags = (q.attributeTags as unknown[]).filter(
    (t): t is AttributeId => typeof t === 'string' && (ATTRIBUTE_IDS as string[]).includes(t),
  );
  const uniqueTags = [...new Set(tags)].slice(0, 3);
  if (uniqueTags.length === 0) return null;
  const types = Array.isArray(q.questTypes)
    ? (q.questTypes as unknown[]).filter(
        (t): t is QuestType => typeof t === 'string' && (QUEST_TYPE_IDS as string[]).includes(t),
      )
    : [];
  const uniqueTypes = [...new Set(types)].slice(0, 3);
  return {
    title: q.title.trim().slice(0, 120),
    blurb: typeof q.blurb === 'string' ? q.blurb.trim().slice(0, 200) : undefined,
    worldId: q.worldId as WorldId,
    attributeTags: uniqueTags,
    questTypes: uniqueTypes.length > 0 ? uniqueTypes : undefined,
    xpReward: clampXp(Number(q.xpReward)),
  };
}

export async function generateQuests(
  apiKey: string,
  model: string,
  worldId: WorldId | 'any',
  attributes: Attribute[],
): Promise<GeneratedQuest[]> {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });

  const response = await client.messages.create({
    model,
    max_tokens: 4096,
    system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
    output_config: { format: { type: 'json_schema', schema: SCHEMA } },
    messages: [{ role: 'user', content: userPrompt(worldId, attributes) }],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(textBlock.text);
  } catch {
    return [];
  }
  const quests = (parsed as { quests?: unknown }).quests;
  if (!Array.isArray(quests)) return [];

  return quests.map(validate).filter((q): q is GeneratedQuest => q !== null);
}
