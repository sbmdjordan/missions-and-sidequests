import { useState } from 'react';
import { useGame } from '../store/useGame';
import { AttributePicker } from './AttributePicker';
import { QuestTypePicker } from './QuestTypePicker';
import { WORLDS } from '../data/worlds';
import type { AttributeId, QuestType, WorldId } from '../types';

// Inline form to add your own sidequest to the Log.
// Pass a fixed `worldId` (from a world screen) or omit it to show a world picker.
export function AddSidequest({ worldId, onDone }: { worldId?: WorldId; onDone: () => void }) {
  const addUserSidequest = useGame((s) => s.addUserSidequest);
  const [title, setTitle] = useState('');
  const [blurb, setBlurb] = useState('');
  const [tags, setTags] = useState<AttributeId[]>([]);
  const [questTypes, setQuestTypes] = useState<QuestType[]>([]);
  const [xp, setXp] = useState(70);
  const [pickedWorld, setPickedWorld] = useState<WorldId>(worldId ?? 'health');

  const targetWorld = worldId ?? pickedWorld;
  const canSave = title.trim().length > 0 && tags.length > 0;

  return (
    <div className="panel">
      <h3 style={{ marginBottom: 6 }}>New sidequest</h3>
      {!worldId && (
        <>
          <label className="field" style={{ marginTop: 0 }}>World</label>
          <select value={pickedWorld} onChange={(e) => setPickedWorld(e.target.value as WorldId)}>
            {WORLDS.map((w) => (
              <option key={w.id} value={w.id}>{w.label}</option>
            ))}
          </select>
        </>
      )}
      <label className="field">What&apos;s the quest?</label>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Learn to make sourdough" autoFocus />
      <label className="field">A line about it (optional)</label>
      <input type="text" value={blurb} onChange={(e) => setBlurb(e.target.value)} placeholder="Why it's worth doing" />
      <label className="field">Attributes it trains (pick 1-3)</label>
      <AttributePicker selected={tags} onChange={setTags} />
      <label className="field">Quest type (pick 1-3)</label>
      <QuestTypePicker selected={questTypes} onChange={setQuestTypes} />
      <label className="field">XP reward: {xp}</label>
      <input type="range" min={40} max={120} step={10} value={xp} onChange={(e) => setXp(Number(e.target.value))} style={{ width: '100%' }} />
      <div className="row spread" style={{ marginTop: 14 }}>
        <button className="btn btn-sm" onClick={onDone}>Cancel</button>
        <button
          className="btn btn-sm btn-primary"
          disabled={!canSave}
          onClick={() => {
            addUserSidequest({ worldId: targetWorld, title, blurb, attributeTags: tags, questTypes, xpReward: xp });
            onDone();
          }}
        >
          Add to Log
        </button>
      </div>
    </div>
  );
}
