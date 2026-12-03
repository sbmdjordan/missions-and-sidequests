import { useState } from 'react';
import { useGame } from '../store/useGame';

const MODELS = [
  { id: 'claude-haiku-4-5', label: 'Haiku 4.5 (fast & cheap — default)' },
  { id: 'claude-sonnet-4-6', label: 'Sonnet 4.6 (smarter, pricier)' },
  { id: 'claude-opus-4-7', label: 'Opus 4.7 (most capable, priciest)' },
];

export function Settings() {
  const settings = useGame((s) => s.settings);
  const setSettings = useGame((s) => s.setSettings);
  const resetGame = useGame((s) => s.resetGame);

  const [key, setKey] = useState(settings.anthropicApiKey ?? '');
  const [saved, setSaved] = useState(false);

  return (
    <div className="app">
      <h1 className="screen-title">Settings</h1>
      <p className="screen-sub">For AI-generated sidequests.</p>

      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Anthropic API key</h3>
        <p className="muted" style={{ fontSize: 13 }}>
          Stored only on this device. It&apos;s sent straight to Anthropic to generate quests, nowhere else.
          The app works fine without it — you just won&apos;t get AI suggestions.
        </p>
        <input
          type="password"
          value={key}
          onChange={(e) => { setKey(e.target.value); setSaved(false); }}
          placeholder="sk-ant-..."
        />
        <label className="field">Model</label>
        <select value={settings.model} onChange={(e) => setSettings({ model: e.target.value })}>
          {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
        </select>
        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 14 }}
          onClick={() => { setSettings({ anthropicApiKey: key.trim() || undefined }); setSaved(true); }}
        >
          {saved ? 'Saved ✓' : 'Save key'}
        </button>
        <p className="muted" style={{ fontSize: 12 }}>
          Generating 5 quests costs a fraction of a cent on Haiku.
        </p>
      </div>

      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Danger zone</h3>
        <p className="muted" style={{ fontSize: 13 }}>Wipes your character, quests, and logbook. No undo.</p>
        <button
          className="btn btn-block"
          onClick={() => { if (confirm('Reset everything? This cannot be undone.')) resetGame(); }}
        >
          Reset game
        </button>
      </div>
    </div>
  );
}
