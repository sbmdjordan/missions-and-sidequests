import { Gem } from './Gem';
import { WORLD_BY_ID } from '../data/worlds';
import { ATTRIBUTE_LABEL } from '../data/attributes';
import { QUEST_TYPE_LABEL } from '../data/questTypes';
import type { Sidequest } from '../types';

interface Props {
  quest: Sidequest;
  onComplete?: (q: Sidequest) => void;
  onAccept?: (q: Sidequest) => void;
  onDismiss?: (q: Sidequest) => void;
  onDelete?: (q: Sidequest) => void;
  showWorld?: boolean;
}

export function SidequestCard({ quest, onComplete, onAccept, onDismiss, onDelete, showWorld }: Props) {
  const world = WORLD_BY_ID[quest.worldId];
  return (
    <div className="panel panel-tight" style={{ borderLeft: `8px solid ${world.color}` }}>
      <div style={{ fontWeight: 800, fontSize: 16 }}>{quest.title}</div>
      {quest.blurb && <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>{quest.blurb}</div>}
      {quest.questTypes && quest.questTypes.length > 0 && (
        <div className="row row-wrap" style={{ gap: 5, marginTop: 6 }}>
          {quest.questTypes.map((t) => (
            <span key={t} className="chip" style={{ background: '#1a1230', color: 'var(--cream)', fontSize: 11 }}>
              {QUEST_TYPE_LABEL[t]}
            </span>
          ))}
        </div>
      )}
      <div className="row row-wrap" style={{ gap: 5, marginTop: 8 }}>
        {showWorld && <span className="chip" style={{ background: world.accent }}>{world.label}</span>}
        {quest.attributeTags.map((t) => (
          <span key={t} className="chip">{ATTRIBUTE_LABEL[t]}</span>
        ))}
        <span className="chip chip-on"><Gem size={13} color="#1a1230" /> {quest.xpReward}</span>
      </div>
      <div className="row" style={{ gap: 8, marginTop: 10 }}>
        {onComplete && (
          <button className="btn btn-sm btn-primary" onClick={() => onComplete(quest)}>Complete</button>
        )}
        {onAccept && (
          <button className="btn btn-sm btn-primary" onClick={() => onAccept(quest)}>Accept</button>
        )}
        {onDismiss && (
          <button className="btn btn-sm" onClick={() => onDismiss(quest)}>Dismiss</button>
        )}
        {onDelete && (
          <button
            className="btn btn-sm"
            style={{ marginLeft: 'auto', color: '#c0392b' }}
            onClick={() => onDelete(quest)}
            title="Delete this quest"
          >
            🗑
          </button>
        )}
      </div>
    </div>
  );
}
