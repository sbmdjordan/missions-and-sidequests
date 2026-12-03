import { useState } from 'react';
import { useGame } from '../store/useGame';
import { useNav } from '../nav';
import { useComplete } from '../completion';
import { WORLD_BY_ID } from '../data/worlds';
import { SidequestCard } from '../components/SidequestCard';
import { AddSidequest } from '../components/AddSidequest';
import { GenerateModal } from '../components/GenerateModal';
import type { WorldId } from '../types';

export function World({ worldId }: { worldId: WorldId }) {
  const world = WORLD_BY_ID[worldId];
  const nav = useNav();
  const complete = useComplete();
  const sidequests = useGame((s) => s.sidequests);
  const mission = useGame((s) => s.mission);
  const acceptSuggestion = useGame((s) => s.acceptSuggestion);
  const dismissSuggestion = useGame((s) => s.dismissSuggestion);
  const deleteSidequest = useGame((s) => s.deleteSidequest);

  const [adding, setAdding] = useState(false);
  const [generating, setGenerating] = useState(false);

  const suggestions = sidequests.filter((q) => q.worldId === worldId && q.status === 'suggested');
  const available = sidequests.filter((q) => q.worldId === worldId && q.status === 'available');

  return (
    <div className="app">
      <button className="btn btn-sm btn-ghost" onClick={() => nav.go('home')}>← Worlds</button>
      <h1 className="screen-title" style={{ marginTop: 10 }}>{world.label}</h1>
      <p className="screen-sub">{world.tagline}</p>

      {mission && mission.worldId === worldId && (
        <div className="panel" style={{ borderLeft: `8px solid ${world.color}` }}>
          <div className="chip" style={{ background: world.accent }}>Main Mission</div>
          <h2 style={{ fontSize: 20, margin: '6px 0 0' }}>{mission.title}</h2>
          <button className="btn btn-sm btn-primary" style={{ marginTop: 8 }} onClick={() => nav.go('home')}>Open on Home</button>
        </div>
      )}

      <div className="row" style={{ gap: 8, marginBottom: 12 }}>
        <button className="btn btn-sm btn-primary" onClick={() => setGenerating(true)}>✦ Generate</button>
        <button className="btn btn-sm" onClick={() => setAdding((v) => !v)}>+ Add your own</button>
      </div>

      {adding && <AddSidequest worldId={worldId} onDone={() => setAdding(false)} />}

      {suggestions.length > 0 && (
        <>
          <h3 style={{ color: 'var(--cream)', textShadow: '0 2px 0 var(--ink)' }}>Suggestions ({suggestions.length})</h3>
          <p className="screen-sub" style={{ fontSize: 13 }}>Accept the ones you like — nothing is added for you.</p>
          {suggestions.map((q) => (
            <SidequestCard key={q.id} quest={q} onAccept={acceptSuggestion ? (qq) => acceptSuggestion(qq.id) : undefined} onDismiss={(qq) => dismissSuggestion(qq.id)} />
          ))}
        </>
      )}

      <h3 style={{ color: 'var(--cream)', textShadow: '0 2px 0 var(--ink)' }}>Sidequests ({available.length})</h3>
      {available.length === 0 ? (
        <p className="screen-sub" style={{ fontSize: 13 }}>None here yet. Generate some or add your own.</p>
      ) : (
        available.map((q) => (
          <SidequestCard
            key={q.id}
            quest={q}
            onComplete={(qq) => complete({ kind: 'sidequest', quest: qq })}
            onDelete={(qq) => deleteSidequest(qq.id)}
          />
        ))
      )}

      {generating && <GenerateModal defaultWorld={worldId} onClose={() => setGenerating(false)} />}
    </div>
  );
}
