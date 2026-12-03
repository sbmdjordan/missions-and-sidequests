import { useState } from 'react';
import { useGame, type RewardSummary } from './store/useGame';
import { NavContext, type View } from './nav';
import { CompletionContext, type CompletionTarget } from './completion';
import type { WorldId } from './types';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { World } from './screens/World';
import { SidequestLog } from './screens/SidequestLog';
import { Character } from './screens/Character';
import { Logbook } from './screens/Logbook';
import { Settings } from './screens/Settings';
import { CompleteModal } from './components/CompleteModal';
import { GemBurst } from './components/GemBurst';

const NAV: { view: View; ico: string; label: string }[] = [
  { view: 'home', ico: '🏠', label: 'Home' },
  { view: 'log', ico: '📜', label: 'Quests' },
  { view: 'character', ico: '⬡', label: 'Hero' },
  { view: 'logbook', ico: '📖', label: 'Log' },
  { view: 'settings', ico: '⚙', label: 'Settings' },
];

export default function App() {
  const locked = useGame((s) => s.character.locked);
  const mission = useGame((s) => s.mission);
  const completeSidequest = useGame((s) => s.completeSidequest);
  const completeMission = useGame((s) => s.completeMission);

  const [view, setView] = useState<View>('home');
  const [worldId, setWorldId] = useState<WorldId>();
  const [target, setTarget] = useState<CompletionTarget | null>(null);
  const [reward, setReward] = useState<RewardSummary | null>(null);

  function go(v: View, w?: WorldId) {
    setView(v);
    if (w) setWorldId(w);
    window.scrollTo(0, 0);
  }

  if (!locked) return <Onboarding />;

  function confirmComplete(note: string, photoKey?: string) {
    if (!target) return;
    const summary =
      target.kind === 'sidequest'
        ? completeSidequest(target.quest.id, note, photoKey)
        : completeMission(note, photoKey);
    setTarget(null);
    setReward(summary);
  }

  return (
    <NavContext.Provider value={{ view, worldId, go }}>
      <CompletionContext.Provider value={setTarget}>
        {view === 'home' && <Home />}
        {view === 'world' && worldId && <World worldId={worldId} />}
        {view === 'log' && <SidequestLog />}
        {view === 'character' && <Character />}
        {view === 'logbook' && <Logbook />}
        {view === 'settings' && <Settings />}

        <nav className="navbar">
          {NAV.map((n) => (
            <button
              key={n.view}
              className={view === n.view || (n.view === 'home' && view === 'world') ? 'active' : ''}
              onClick={() => go(n.view)}
            >
              <span className="nav-ico">{n.ico}</span>
              {n.label}
            </button>
          ))}
        </nav>

        {target && (
          <CompleteModal
            title={target.kind === 'sidequest' ? target.quest.title : target.title}
            attributeTags={target.kind === 'sidequest' ? target.quest.attributeTags : mission?.attributeTags ?? []}
            xpReward={target.kind === 'sidequest' ? target.quest.xpReward : mission?.xpReward ?? 0}
            onConfirm={confirmComplete}
            onCancel={() => setTarget(null)}
          />
        )}
        {reward && <GemBurst reward={reward} onDone={() => setReward(null)} />}
      </CompletionContext.Provider>
    </NavContext.Provider>
  );
}
