import { useGame } from '../store/useGame';
import { RadarStats } from '../components/RadarStats';
import { xpForNext } from '../lib/xp';
import { ATTRIBUTES } from '../data/attributes';
import { displayTitle } from '../data/seeding';

export function Character() {
  const character = useGame((s) => s.character);

  return (
    <div className="app">
      <h1 className="screen-title">{character.name}</h1>
      <p className="screen-sub">{displayTitle(character.type)}</p>

      <div className="panel">
        <RadarStats attributes={character.attributes} />
      </div>

      <div className="stack">
        {ATTRIBUTES.map((def) => {
          const a = character.attributes.find((x) => x.id === def.id)!;
          const need = xpForNext(a.level);
          const pct = Math.min(100, Math.round((a.xp / need) * 100));
          return (
            <div className="panel panel-tight" key={a.id}>
              <div className="row spread">
                <span style={{ fontWeight: 800 }}>{def.label}</span>
                <span className="display" style={{ color: 'var(--gold-deep)' }}>Lv {a.level}</span>
              </div>
              <div className="xpbar" style={{ marginTop: 6 }}><span style={{ width: `${pct}%` }} /></div>
              <div className="muted" style={{ fontSize: 11, marginTop: 4 }}>{a.xp} / {need} XP · started at {a.seedScore}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
