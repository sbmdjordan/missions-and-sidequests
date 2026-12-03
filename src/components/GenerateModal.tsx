import { useState } from 'react';
import { useGame } from '../store/useGame';
import { generateQuests } from '../lib/generate';
import { WORLDS } from '../data/worlds';
import type { WorldId } from '../types';

// Generates a batch of 12 quests, one per quest-type category.
// World filter is optional (any = varied across all four).
export function GenerateModal({ defaultWorld, onClose }: { defaultWorld?: WorldId; onClose: () => void }) {
  const settings = useGame((s) => s.settings);
  const attributes = useGame((s) => s.character.attributes);
  const addSuggestions = useGame((s) => s.addSuggestions);

  const [world, setWorld] = useState<WorldId | 'any'>(defaultWorld ?? 'any');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  const hasKey = Boolean(settings.anthropicApiKey);

  async function run() {
    if (!settings.anthropicApiKey) return;
    setBusy(true);
    setError(undefined);
    try {
      const quests = await generateQuests(settings.anthropicApiKey, settings.model, world, attributes);
      if (quests.length === 0) {
        setError('No usable quests came back. Try again.');
        setBusy(false);
        return;
      }
      addSuggestions(quests);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed.');
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal panel" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ fontSize: 22 }}>Generate a batch of 12</h2>
        <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>
          One quest from each of the 12 categories. You decide which ones to accept.
        </p>
        {!hasKey ? (
          <p className="muted">Add your Anthropic API key in Settings to generate quests with AI.</p>
        ) : (
          <>
            <label className="field">World</label>
            <select value={world} onChange={(e) => setWorld(e.target.value as WorldId | 'any')}>
              <option value="any">Any world (varied)</option>
              {WORLDS.map((w) => (
                <option key={w.id} value={w.id}>Keep all in: {w.label}</option>
              ))}
            </select>
            {error && <p style={{ color: '#c0392b', fontWeight: 700, marginTop: 10 }}>{error}</p>}
          </>
        )}

        <div className="row spread" style={{ marginTop: 16 }}>
          <button className="btn btn-sm" onClick={onClose}>Close</button>
          {hasKey && (
            <button className="btn btn-sm btn-primary" disabled={busy} onClick={run}>
              {busy ? 'Conjuring 12…' : 'Generate 12'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
