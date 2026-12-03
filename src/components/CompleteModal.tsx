import { useState } from 'react';
import { Gem } from './Gem';
import { savePhoto } from '../lib/photos';
import { ATTRIBUTE_LABEL } from '../data/attributes';
import type { AttributeId } from '../types';

interface Props {
  title: string;
  attributeTags: AttributeId[];
  xpReward: number;
  onConfirm: (note: string, photoKey?: string) => void;
  onCancel: () => void;
}

// Evidence gate: claiming XP requires a one-line note of what you actually did.
// A photo is optional. This is the honor-system "proof" mechanism.
export function CompleteModal({ title, attributeTags, xpReward, onConfirm, onCancel }: Props) {
  const [note, setNote] = useState('');
  const [photoKey, setPhotoKey] = useState<string | undefined>();
  const [photoPreview, setPhotoPreview] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaving(true);
    try {
      const key = await savePhoto(file);
      setPhotoKey(key);
      setPhotoPreview(URL.createObjectURL(file));
    } finally {
      setSaving(false);
    }
  }

  const canConfirm = note.trim().length > 0 && !saving;

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal panel" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ fontSize: 22 }}>Log your evidence</h2>
        <p className="muted" style={{ marginTop: 4 }}>{title}</p>

        <div className="row row-wrap" style={{ gap: 6, margin: '8px 0' }}>
          {attributeTags.map((t) => (
            <span key={t} className="chip">{ATTRIBUTE_LABEL[t]}</span>
          ))}
          <span className="chip chip-on">
            <Gem size={14} color="#1a1230" /> {xpReward} XP
          </span>
        </div>

        <label className="field">What did you actually do? *</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="One line is enough — your real-life proof."
          autoFocus
        />

        <label className="field">Photo (optional)</label>
        {photoPreview ? (
          <img
            src={photoPreview}
            alt="evidence"
            style={{ width: '100%', borderRadius: 12, border: '3px solid var(--ink)' }}
          />
        ) : (
          <input type="file" accept="image/*" onChange={onPhoto} />
        )}

        <div className="row spread" style={{ marginTop: 16 }}>
          <button className="btn btn-sm" onClick={onCancel}>Cancel</button>
          <button
            className="btn btn-primary"
            disabled={!canConfirm}
            onClick={() => onConfirm(note, photoKey)}
          >
            {saving ? 'Saving…' : 'Claim XP'}
          </button>
        </div>
      </div>
    </div>
  );
}
