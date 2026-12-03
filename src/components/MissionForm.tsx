import { useState } from 'react';
import { useGame } from '../store/useGame';
import { AttributePicker } from './AttributePicker';
import { WORLDS } from '../data/worlds';
import type { AttributeId, WorldId } from '../types';

// Set the single active main mission.
export function MissionForm({ onDone }: { onDone: () => void }) {
  const setMission = useGame((s) => s.setMission);
  const [worldId, setWorldId] = useState<WorldId>('health');
  const [title, setTitle] = useState('');
  const [why, setWhy] = useState('');
  const [checkpoints, setCheckpoints] = useState('');
  const [tags, setTags] = useState<AttributeId[]>([]);
  const [xp, setXp] = useState(300);

  const canSave = title.trim().length > 0 && tags.length > 0;

  return (
    <div className="panel">
      <h3 style={{ marginBottom: 6 }}>Set your main mission</h3>
      <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>
        One big goal at a time. It lives in whichever world fits.
      </p>
      <label className="field">World</label>
      <select value={worldId} onChange={(e) => setWorldId(e.target.value as WorldId)}>
        {WORLDS.map((w) => (
          <option key={w.id} value={w.id}>{w.label}</option>
        ))}
      </select>
      <label className="field">The mission</label>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Run a half marathon" autoFocus />
      <label className="field">Why it matters (one reason per line)</label>
      <textarea
        value={why}
        onChange={(e) => setWhy(e.target.value)}
        placeholder={'So I can travel wherever I want\nSo I never worry about money'}
      />
      <label className="field">Checkpoints (one per line)</label>
      <textarea
        value={checkpoints}
        onChange={(e) => setCheckpoints(e.target.value)}
        placeholder={'Run 5k without stopping\nRun 10k\nRun 15k'}
      />
      <label className="field">Attributes it trains (pick 1-3)</label>
      <AttributePicker selected={tags} onChange={setTags} />
      <label className="field">XP reward: {xp}</label>
      <input type="range" min={100} max={600} step={50} value={xp} onChange={(e) => setXp(Number(e.target.value))} style={{ width: '100%' }} />
      <div className="row spread" style={{ marginTop: 14 }}>
        <button className="btn btn-sm" onClick={onDone}>Cancel</button>
        <button
          className="btn btn-sm btn-primary"
          disabled={!canSave}
          onClick={() => {
            setMission({
              worldId,
              title,
              why,
              checkpoints: checkpoints.split('\n'),
              attributeTags: tags,
              xpReward: xp,
            });
            onDone();
          }}
        >
          Start mission
        </button>
      </div>
    </div>
  );
}
