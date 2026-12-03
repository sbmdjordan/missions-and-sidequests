import { useEffect } from 'react';
import { Gem } from './Gem';
import { ATTRIBUTE_LABEL } from '../data/attributes';
import type { RewardSummary } from '../store/useGame';

// Celebratory overlay shown after completing a quest/mission.
export function GemBurst({ reward, onDone }: { reward: RewardSummary; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="burst" onClick={onDone}>
      <div className="panel center" style={{ maxWidth: 320 }}>
        <div className="row" style={{ justifyContent: 'center', gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="gem" style={{ animationDelay: `${i * 0.08}s` }}>
              <Gem size={40} color={i === 1 ? '#ffcc33' : '#21b8a6'} />
            </span>
          ))}
        </div>
        <h2 style={{ fontSize: 26, marginTop: 10 }}>+{reward.xpAwarded} XP</h2>
        {reward.levelUps.length > 0 && (
          <div className="stack" style={{ marginTop: 8 }}>
            {reward.levelUps.map((lu) => (
              <div key={lu.id} className="display" style={{ color: 'var(--gold-deep)', fontSize: 18 }}>
                {ATTRIBUTE_LABEL[lu.id]} → Lv {lu.to}!
              </div>
            ))}
          </div>
        )}
        <p className="muted" style={{ marginBottom: 0, marginTop: 10 }}>tap to continue</p>
      </div>
    </div>
  );
}
