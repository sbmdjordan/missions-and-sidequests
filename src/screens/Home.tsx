import { useState } from 'react';
import { useGame } from '../store/useGame';
import { useNav } from '../nav';
import { useComplete } from '../completion';
import { MissionForm } from '../components/MissionForm';
import { Gem } from '../components/Gem';
import { WORLDS, WORLD_BY_ID } from '../data/worlds';
import { displayTitle } from '../data/seeding';

export function Home() {
  const character = useGame((s) => s.character);
  const mission = useGame((s) => s.mission);
  const toggleCheckpoint = useGame((s) => s.toggleCheckpoint);
  const clearMission = useGame((s) => s.clearMission);
  const nav = useNav();
  const complete = useComplete();
  const [editing, setEditing] = useState(false);

  const totalLevel = character.attributes.reduce((s, a) => s + a.level, 0);
  const allDone = mission ? mission.checkpoints.every((c) => c.done) : false;

  return (
    <div className="app">
      <div className="row spread" style={{ alignItems: 'flex-end' }}>
        <div>
          <h1 className="screen-title" style={{ fontSize: 26 }}>{character.name}</h1>
          <p className="screen-sub" style={{ marginBottom: 8 }}>{displayTitle(character.type)}</p>
        </div>
        <div className="chip chip-on" style={{ fontSize: 14 }}>
          <Gem size={16} color="#1a1230" /> {totalLevel}
        </div>
      </div>

      {/* Main mission */}
      {editing ? (
        <MissionForm onDone={() => setEditing(false)} />
      ) : mission ? (
        <div className="panel" style={{ borderTop: `8px solid ${WORLD_BY_ID[mission.worldId].color}` }}>
          <div className="chip" style={{ background: WORLD_BY_ID[mission.worldId].accent }}>
            Main Mission · {WORLD_BY_ID[mission.worldId].label}
          </div>
          <h2 style={{ fontSize: 24, margin: '8px 0 4px' }}>{mission.title}</h2>
          {mission.why.trim() && (
            <ul className="muted" style={{ marginTop: 0, paddingLeft: 18 }}>
              {mission.why.split('\n').map((r) => r.trim()).filter(Boolean).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}

          {mission.checkpoints.length > 0 && (
            <div className="stack" style={{ marginTop: 8 }}>
              {mission.checkpoints.map((c) => (
                <button
                  key={c.id}
                  className="row"
                  style={{
                    width: '100%', textAlign: 'left', background: 'none', border: 'none',
                    cursor: 'pointer', font: 'inherit', padding: 0, gap: 8,
                  }}
                  onClick={() => toggleCheckpoint(c.id)}
                >
                  <span style={{ fontSize: 18 }}>{c.done ? '◆' : '◇'}</span>
                  <span style={{ textDecoration: c.done ? 'line-through' : 'none', opacity: c.done ? 0.6 : 1, fontWeight: 700 }}>
                    {c.title}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="row spread" style={{ marginTop: 14 }}>
            <button className="btn btn-sm" onClick={clearMission}>Abandon</button>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => complete({ kind: 'mission', title: mission.title })}
              style={{ opacity: allDone ? 1 : 0.85 }}
            >
              <Gem size={14} /> Complete {mission.xpReward} XP
            </button>
          </div>
          {!allDone && mission.checkpoints.length > 0 && (
            <p className="center muted" style={{ fontSize: 12, marginBottom: 0 }}>
              You can complete any time — checkpoints just track progress.
            </p>
          )}
        </div>
      ) : (
        <div className="panel center">
          <h2 style={{ fontSize: 22 }}>No active mission</h2>
          <p className="muted">Pick one big goal to work toward.</p>
          <button className="btn btn-primary" onClick={() => setEditing(true)}>Set your mission</button>
        </div>
      )}

      {/* Worlds */}
      <h3 style={{ color: 'var(--cream)', textShadow: '0 2px 0 var(--ink)', marginTop: 18, marginBottom: 10 }}>Worlds</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {WORLDS.map((w) => (
          <button
            key={w.id}
            className="panel"
            style={{ margin: 0, cursor: 'pointer', textAlign: 'left', background: w.color, color: '#fff', borderColor: '#1a1230' }}
            onClick={() => nav.go('world', w.id)}
          >
            <div className="display" style={{ fontSize: 22, textShadow: '0 2px 0 rgba(0,0,0,0.3)' }}>{w.label}</div>
            <div style={{ fontWeight: 700, fontSize: 12, opacity: 0.9 }}>{w.tagline}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
