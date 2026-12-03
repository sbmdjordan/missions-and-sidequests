import { useState } from 'react';
import { useGame } from '../store/useGame';
import { useComplete } from '../completion';
import { SidequestCard } from '../components/SidequestCard';
import { GenerateModal } from '../components/GenerateModal';
import { AddSidequest } from '../components/AddSidequest';
import { WORLDS } from '../data/worlds';
import { ATTRIBUTES } from '../data/attributes';
import { QUEST_TYPES } from '../data/questTypes';
import type { AttributeId, QuestType, WorldId } from '../types';

export function SidequestLog() {
  const sidequests = useGame((s) => s.sidequests);
  const acceptSuggestion = useGame((s) => s.acceptSuggestion);
  const dismissSuggestion = useGame((s) => s.dismissSuggestion);
  const deleteSidequest = useGame((s) => s.deleteSidequest);
  const complete = useComplete();

  const [worldFilter, setWorldFilter] = useState<WorldId | 'all'>('all');
  const [attrFilter, setAttrFilter] = useState<AttributeId | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestType | 'all'>('all');
  const [generating, setGenerating] = useState(false);
  const [adding, setAdding] = useState(false);

  const suggestions = sidequests.filter((q) => q.status === 'suggested');
  const available = sidequests
    .filter((q) => q.status === 'available')
    .filter((q) => worldFilter === 'all' || q.worldId === worldFilter)
    .filter((q) => attrFilter === 'all' || q.attributeTags.includes(attrFilter))
    .filter((q) => typeFilter === 'all' || (q.questTypes ?? []).includes(typeFilter))
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="app">
      <h1 className="screen-title">Sidequest Log</h1>
      <p className="screen-sub">Your growing pile of quests. Pick whatever you feel like.</p>

      <div className="row" style={{ gap: 8, marginBottom: 12 }}>
        <button className="btn btn-sm btn-primary" onClick={() => setGenerating(true)}>✦ Generate</button>
        <button className="btn btn-sm" onClick={() => setAdding((v) => !v)}>+ Add your own</button>
      </div>

      {adding && <AddSidequest onDone={() => setAdding(false)} />}

      {suggestions.length > 0 && (
        <div className="panel" style={{ background: 'var(--gold)' }}>
          <h3 style={{ marginTop: 0 }}>{suggestions.length} suggestion{suggestions.length > 1 ? 's' : ''} waiting</h3>
          {suggestions.map((q) => (
            <SidequestCard key={q.id} quest={q} showWorld onAccept={(qq) => acceptSuggestion(qq.id)} onDismiss={(qq) => dismissSuggestion(qq.id)} />
          ))}
        </div>
      )}

      <div className="panel panel-tight">
        <label className="field" style={{ marginTop: 0 }}>World</label>
        <select value={worldFilter} onChange={(e) => setWorldFilter(e.target.value as WorldId | 'all')}>
          <option value="all">All worlds</option>
          {WORLDS.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}
        </select>
        <label className="field">Attribute</label>
        <select value={attrFilter} onChange={(e) => setAttrFilter(e.target.value as AttributeId | 'all')}>
          <option value="all">All attributes</option>
          {ATTRIBUTES.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
        <label className="field">Quest type</label>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as QuestType | 'all')}>
          <option value="all">All types</option>
          {QUEST_TYPES.map((q) => <option key={q.id} value={q.id}>{q.label}</option>)}
        </select>
      </div>

      {available.length === 0 ? (
        <p className="screen-sub" style={{ fontSize: 13 }}>Nothing matches. Adjust the filters or generate more.</p>
      ) : (
        available.map((q) => (
          <SidequestCard
            key={q.id}
            quest={q}
            showWorld
            onComplete={(qq) => complete({ kind: 'sidequest', quest: qq })}
            onDelete={(qq) => deleteSidequest(qq.id)}
          />
        ))
      )}

      {generating && <GenerateModal onClose={() => setGenerating(false)} />}
    </div>
  );
}
