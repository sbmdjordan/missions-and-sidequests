import { useMemo, useState } from 'react';
import { useGame } from '../store/useGame';
import { TEST_QUESTIONS, LIKERT_LABELS } from '../data/testQuestions';
import { scoreSeeds, totalBudget } from '../data/seeding';
import { ATTRIBUTES } from '../data/attributes';
import type { Answers } from '../data/seeding';
import type { AttributeId } from '../types';
import { Gem } from '../components/Gem';

const PAGE_SIZE = 6;
const PAGES = Math.ceil(TEST_QUESTIONS.length / PAGE_SIZE);

type Step = 'name' | 'test' | 'adjust';

export function Onboarding() {
  const completeOnboarding = useGame((s) => s.completeOnboarding);
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Answers>({});
  const [page, setPage] = useState(0);
  const [dist, setDist] = useState<Record<AttributeId, number> | null>(null);
  // Fixed once from the test result — NOT derived from the (mutating) dist,
  // otherwise lowering a stat would shrink the budget and strand you at zero.
  const [budget, setBudget] = useState(0);

  const pageQuestions = TEST_QUESTIONS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const pageComplete = pageQuestions.every((q) => answers[q.id] !== undefined);

  const used = useMemo(
    () => (dist ? ATTRIBUTES.reduce((s, a) => s + dist[a.id], 0) : 0),
    [dist],
  );
  const remaining = budget - used;

  function finishTest() {
    const seeds = scoreSeeds(answers);
    setDist(seeds);
    setBudget(totalBudget(seeds));
    setStep('adjust');
  }

  function adjust(id: AttributeId, delta: number) {
    if (!dist) return;
    const next = dist[id] + delta;
    if (next < 0 || next > 10) return;
    if (delta > 0 && remaining <= 0) return; // zero-sum: must free points first
    setDist({ ...dist, [id]: next });
  }

  // --- Name ---
  if (step === 'name') {
    return (
      <div className="app">
        <h1 className="screen-title">Missions &amp; Sidequests</h1>
        <p className="screen-sub">Turn your real life into the game.</p>
        <div className="panel">
          <p>Every quest you complete in real life levels up your character. First — what should we call you?</p>
          <label className="field">Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hero"
            autoFocus
          />
          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: 16 }}
            onClick={() => setStep('test')}
          >
            Begin
          </button>
        </div>
      </div>
    );
  }

  // --- Test ---
  if (step === 'test') {
    return (
      <div className="app">
        <h1 className="screen-title">Who are you?</h1>
        <p className="screen-sub">
          Page {page + 1} of {PAGES} — rate how much each is true.
        </p>
        {pageQuestions.map((q) => (
          <div className="panel panel-tight" key={q.id}>
            <p style={{ fontWeight: 800, marginTop: 0 }}>{q.text}</p>
            <div className="row" style={{ gap: 6 }}>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  className={`btn btn-sm${answers[q.id] === v ? ' btn-primary' : ''}`}
                  style={{ flex: 1, padding: '8px 0' }}
                  onClick={() => setAnswers({ ...answers, [q.id]: v })}
                  title={LIKERT_LABELS[v - 1]}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="row spread">
              <span className="muted" style={{ fontSize: 11 }}>{LIKERT_LABELS[0]}</span>
              <span className="muted" style={{ fontSize: 11 }}>{LIKERT_LABELS[4]}</span>
            </div>
          </div>
        ))}
        <div className="row spread" style={{ marginTop: 8 }}>
          <button
            className="btn btn-sm"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            Back
          </button>
          {page < PAGES - 1 ? (
            <button className="btn btn-sm btn-primary" disabled={!pageComplete} onClick={() => setPage((p) => p + 1)}>
              Next
            </button>
          ) : (
            <button className="btn btn-sm btn-primary" disabled={!pageComplete} onClick={finishTest}>
              See my character
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- Adjust (zero-sum) ---
  return (
    <div className="app">
      <h1 className="screen-title">Tune your build</h1>
      <p className="screen-sub">
        Spend your starting points however you like — but it&apos;s zero-sum. Raise one, drop
        another. After you lock in, the only way up is doing things for real.
      </p>
      <div className="panel center" style={{ padding: 12 }}>
        <span className="display" style={{ fontSize: 20 }}>
          Points remaining: <span style={{ color: remaining === 0 ? 'var(--gem-green)' : 'var(--gold-deep)' }}>{remaining}</span>
        </span>
      </div>
      {dist &&
        ATTRIBUTES.map((a) => (
          <div className="panel panel-tight" key={a.id}>
            <div className="row spread">
              <div>
                <div style={{ fontWeight: 800 }}>{a.label}</div>
                <div className="muted" style={{ fontSize: 12 }}>{a.what}</div>
              </div>
              <div className="row" style={{ gap: 8 }}>
                <button className="btn btn-sm" onClick={() => adjust(a.id, -1)} disabled={dist[a.id] <= 0}>−</button>
                <span className="display" style={{ fontSize: 22, minWidth: 24, textAlign: 'center' }}>{dist[a.id]}</span>
                <button className="btn btn-sm" onClick={() => adjust(a.id, 1)} disabled={dist[a.id] >= 10 || remaining <= 0}>+</button>
              </div>
            </div>
          </div>
        ))}
      <button
        className="btn btn-primary btn-block"
        style={{ marginTop: 12 }}
        onClick={() => dist && completeOnboarding(name, dist)}
      >
        <Gem size={16} /> Lock in my character
      </button>
      <p className="center muted" style={{ fontSize: 12 }}>This is permanent. Choose who you start as.</p>
    </div>
  );
}
