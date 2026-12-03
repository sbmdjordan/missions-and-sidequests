import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Attribute,
  AttributeId,
  Character,
  EvidenceEntry,
  Mission,
  QuestType,
  Settings,
  Sidequest,
  WorldId,
} from '../types';
import { ATTRIBUTES } from '../data/attributes';
import { deriveType } from '../data/seeding';
import { applyXp, splitXp, type LevelUp } from '../lib/xp';
import { buildSeedQuests, uid } from '../data/sidequestSeed';
import { deletePhoto } from '../lib/photos';

function blankAttributes(): Attribute[] {
  return ATTRIBUTES.map((a) => ({
    id: a.id,
    label: a.label,
    seedScore: 0,
    level: 0,
    xp: 0,
  }));
}

const DEFAULT_MODEL = 'claude-haiku-4-5';

export interface RewardSummary {
  xpAwarded: number;
  levelUps: LevelUp[];
}

interface GameState {
  character: Character;
  mission: Mission | null;
  missionHistory: Mission[];
  sidequests: Sidequest[];
  evidenceLog: EvidenceEntry[];
  settings: Settings;

  // onboarding
  completeOnboarding: (name: string, scores: Record<AttributeId, number>) => void;

  // mission
  setMission: (data: {
    worldId: WorldId;
    title: string;
    why: string;
    checkpoints: string[];
    attributeTags: AttributeId[];
    xpReward: number;
  }) => void;
  toggleCheckpoint: (id: string) => void;
  clearMission: () => void;

  // sidequests
  addUserSidequest: (data: {
    worldId: WorldId;
    title: string;
    blurb?: string;
    attributeTags: AttributeId[];
    questTypes?: QuestType[];
    xpReward: number;
  }) => void;
  addSuggestions: (quests: Omit<Sidequest, 'id' | 'status' | 'source' | 'createdAt'>[]) => void;
  acceptSuggestion: (id: string) => void;
  dismissSuggestion: (id: string) => void;
  deleteSidequest: (id: string) => void;

  // completion (awards XP + logs evidence)
  completeSidequest: (id: string, note: string, photoKey?: string) => RewardSummary;
  completeMission: (note: string, photoKey?: string) => RewardSummary;

  // settings
  setSettings: (patch: Partial<Settings>) => void;

  // dev
  resetGame: () => void;
}

// Award XP across tagged attributes; returns updated attributes + a reward summary.
function award(
  attributes: Attribute[],
  tags: AttributeId[],
  xpReward: number,
): { attributes: Attribute[]; summary: RewardSummary } {
  const per = splitXp(xpReward, tags);
  const levelUps: LevelUp[] = [];
  const next = attributes.map((attr) => {
    const amount = per[attr.id] ?? 0;
    if (!amount) return attr;
    const { attr: updated, gained } = applyXp(attr, amount);
    if (gained > 0) levelUps.push({ id: attr.id, from: attr.level, to: updated.level });
    return updated;
  });
  return { attributes: next, summary: { xpAwarded: xpReward, levelUps } };
}

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      character: { name: '', type: '', locked: false, attributes: blankAttributes() },
      mission: null,
      missionHistory: [],
      sidequests: buildSeedQuests(),
      evidenceLog: [],
      settings: { model: DEFAULT_MODEL },

      completeOnboarding: (name, scores) =>
        set(() => ({
          character: {
            name: name.trim() || 'Hero',
            type: deriveType(scores),
            locked: true,
            attributes: ATTRIBUTES.map((a) => ({
              id: a.id,
              label: a.label,
              seedScore: scores[a.id],
              level: scores[a.id],
              xp: 0,
            })),
          },
        })),

      setMission: (data) =>
        set(() => ({
          mission: {
            id: uid(),
            worldId: data.worldId,
            title: data.title,
            why: data.why,
            checkpoints: data.checkpoints
              .filter((c) => c.trim())
              .map((c) => ({ id: uid(), title: c.trim(), done: false })),
            attributeTags: data.attributeTags,
            xpReward: data.xpReward,
            status: 'active',
          },
        })),

      toggleCheckpoint: (id) =>
        set((s) => {
          if (!s.mission) return {};
          return {
            mission: {
              ...s.mission,
              checkpoints: s.mission.checkpoints.map((c) =>
                c.id === id ? { ...c, done: !c.done } : c,
              ),
            },
          };
        }),

      clearMission: () => set(() => ({ mission: null })),

      addUserSidequest: (data) =>
        set((s) => ({
          sidequests: [
            {
              id: uid(),
              worldId: data.worldId,
              title: data.title.trim(),
              blurb: data.blurb?.trim() || undefined,
              attributeTags: data.attributeTags,
              questTypes: data.questTypes && data.questTypes.length > 0 ? data.questTypes : undefined,
              xpReward: data.xpReward,
              source: 'user',
              status: 'available',
              createdAt: Date.now(),
            },
            ...s.sidequests,
          ],
        })),

      addSuggestions: (quests) =>
        set((s) => ({
          sidequests: [
            ...quests.map((q, i) => ({
              ...q,
              id: uid() + i,
              source: 'ai' as const,
              status: 'suggested' as const,
              createdAt: Date.now() + i,
            })),
            ...s.sidequests,
          ],
        })),

      acceptSuggestion: (id) =>
        set((s) => ({
          sidequests: s.sidequests.map((q) =>
            q.id === id ? { ...q, status: 'available' } : q,
          ),
        })),

      dismissSuggestion: (id) =>
        set((s) => ({
          sidequests: s.sidequests.map((q) =>
            q.id === id ? { ...q, status: 'dismissed' } : q,
          ),
        })),

      deleteSidequest: (id) =>
        set((s) => ({ sidequests: s.sidequests.filter((q) => q.id !== id) })),

      completeSidequest: (id, note, photoKey) => {
        const s = get();
        const quest = s.sidequests.find((q) => q.id === id);
        if (!quest) return { xpAwarded: 0, levelUps: [] };
        const { attributes, summary } = award(
          s.character.attributes,
          quest.attributeTags,
          quest.xpReward,
        );
        const entry: EvidenceEntry = {
          id: uid(),
          refType: 'sidequest',
          refId: id,
          title: quest.title,
          note: note.trim(),
          photoKey,
          xpAwarded: quest.xpReward,
          attributesAwarded: quest.attributeTags,
          timestamp: Date.now(),
        };
        set((st) => ({
          character: { ...st.character, attributes },
          sidequests: st.sidequests.map((q) =>
            q.id === id ? { ...q, status: 'completed', completedAt: Date.now() } : q,
          ),
          evidenceLog: [entry, ...st.evidenceLog],
        }));
        return summary;
      },

      completeMission: (note, photoKey) => {
        const s = get();
        if (!s.mission) return { xpAwarded: 0, levelUps: [] };
        const m = s.mission;
        const { attributes, summary } = award(
          s.character.attributes,
          m.attributeTags,
          m.xpReward,
        );
        const entry: EvidenceEntry = {
          id: uid(),
          refType: 'mission',
          refId: m.id,
          title: m.title,
          note: note.trim(),
          photoKey,
          xpAwarded: m.xpReward,
          attributesAwarded: m.attributeTags,
          timestamp: Date.now(),
        };
        set((st) => ({
          character: { ...st.character, attributes },
          mission: null,
          missionHistory: [{ ...m, status: 'completed', completedAt: Date.now() }, ...st.missionHistory],
          evidenceLog: [entry, ...st.evidenceLog],
        }));
        return summary;
      },

      setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),

      resetGame: () => {
        // best-effort cleanup of stored photos
        get().evidenceLog.forEach((e) => e.photoKey && deletePhoto(e.photoKey));
        set(() => ({
          character: { name: '', type: '', locked: false, attributes: blankAttributes() },
          mission: null,
          missionHistory: [],
          sidequests: buildSeedQuests(),
          evidenceLog: [],
          settings: { model: DEFAULT_MODEL },
        }));
      },
    }),
    {
      name: 'missions-and-sidequests',
      version: 1,
    },
  ),
);
