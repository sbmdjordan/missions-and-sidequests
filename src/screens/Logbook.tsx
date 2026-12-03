import { useGame } from '../store/useGame';
import { EvidencePhoto } from '../components/EvidencePhoto';
import { Gem } from '../components/Gem';
import { ATTRIBUTE_LABEL } from '../data/attributes';

export function Logbook() {
  const log = useGame((s) => s.evidenceLog);

  return (
    <div className="app">
      <h1 className="screen-title">Logbook</h1>
      <p className="screen-sub">Proof of a life actually lived.</p>

      {log.length === 0 ? (
        <p className="screen-sub" style={{ fontSize: 13 }}>Complete a quest and it shows up here.</p>
      ) : (
        log.map((e) => (
          <div className="panel panel-tight" key={e.id}>
            <div className="row spread">
              <span className="chip">{e.refType === 'mission' ? 'Mission' : 'Sidequest'}</span>
              <span className="chip chip-on"><Gem size={13} color="#1a1230" /> {e.xpAwarded}</span>
            </div>
            <div style={{ fontWeight: 800, marginTop: 6 }}>{e.title}</div>
            <div style={{ marginTop: 2 }}>{e.note}</div>
            {e.photoKey && <EvidencePhoto photoKey={e.photoKey} />}
            <div className="row row-wrap" style={{ gap: 5, marginTop: 8 }}>
              {e.attributesAwarded.map((t) => (
                <span key={t} className="chip" style={{ fontSize: 11 }}>{ATTRIBUTE_LABEL[t]}</span>
              ))}
            </div>
            <div className="muted" style={{ fontSize: 11, marginTop: 6 }}>{new Date(e.timestamp).toLocaleString()}</div>
          </div>
        ))
      )}
    </div>
  );
}
