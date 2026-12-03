import { useState } from 'react';
import { QUEST_TYPES, type QuestType } from '../data/questTypes';

// Multi-select chips for quest-type categories with a live hint panel.
export function QuestTypePicker({
  selected,
  onChange,
  max = 3,
}: {
  selected: QuestType[];
  onChange: (next: QuestType[]) => void;
  max?: number;
}) {
  const [hint, setHint] = useState<QuestType | null>(null);

  function toggle(id: QuestType) {
    setHint(id);
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else if (selected.length < max) {
      onChange([...selected, id]);
    }
  }

  const hinted = hint ? QUEST_TYPES.find((q) => q.id === hint) : null;

  return (
    <div>
      <div className="row row-wrap" style={{ gap: 6 }}>
        {QUEST_TYPES.map((q) => (
          <button
            key={q.id}
            type="button"
            className={`chip${selected.includes(q.id) ? ' chip-on' : ''}`}
            onClick={() => toggle(q.id)}
            onMouseEnter={() => setHint(q.id)}
            onMouseLeave={() => setHint(null)}
            onFocus={() => setHint(q.id)}
          >
            {q.label}
          </button>
        ))}
      </div>
      <div
        style={{
          marginTop: 8,
          padding: '8px 10px',
          borderRadius: 10,
          background: 'var(--cream)',
          border: '2px solid var(--panel-edge)',
          minHeight: 38,
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        {hinted ? <span>{hinted.what}</span> : <span className="muted">Tap or hover a category to see what it means.</span>}
      </div>
    </div>
  );
}
