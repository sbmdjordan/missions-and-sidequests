import { useState } from 'react';
import { ATTRIBUTES } from '../data/attributes';
import type { AttributeId } from '../types';

// Toggleable attribute chips with a live hint panel: hovering, focusing, or
// tapping a chip shows exactly what it means so you can judge relevance.
// `max` caps how many can be selected (default 3).
export function AttributePicker({
  selected,
  onChange,
  max = 3,
}: {
  selected: AttributeId[];
  onChange: (next: AttributeId[]) => void;
  max?: number;
}) {
  const [hint, setHint] = useState<AttributeId | null>(null);

  function toggle(id: AttributeId) {
    setHint(id);
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else if (selected.length < max) {
      onChange([...selected, id]);
    }
  }

  const hinted = hint ? ATTRIBUTES.find((a) => a.id === hint) : null;

  return (
    <div>
      <div className="row row-wrap" style={{ gap: 6 }}>
        {ATTRIBUTES.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`chip${selected.includes(a.id) ? ' chip-on' : ''}`}
            onClick={() => toggle(a.id)}
            onMouseEnter={() => setHint(a.id)}
            onMouseLeave={() => setHint(null)}
            onFocus={() => setHint(a.id)}
          >
            {a.label}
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
        {hinted ? (
          <span>{hinted.what}.</span>
        ) : (
          <span className="muted">Tap or hover an attribute to see what it means.</span>
        )}
      </div>
    </div>
  );
}
