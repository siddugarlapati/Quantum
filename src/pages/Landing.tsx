import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div>
      <section className="section hero">
        <div className="container grid grid-2-lg" style={{ alignItems:'center' }}>
          <div>
            <h1 className="h1">Quantum Audit — interactive workflow demo</h1>
            <p className="lead">Explore a simulated AI governance workflow, with local file hashing and illustrative fairness results.</p>
            <div style={{ marginTop: 24, display:'flex', gap:12, flexWrap:'wrap' }}>
              <Link to="/submit" className="btn btn-primary" aria-label="Start Audit">Start Audit</Link>
              <Link to="/dashboard" className="btn btn-outline" aria-label="View Sample Demo">View Sample Demo</Link>
            </div>
          </div>
          <div>
            <div className="card card-padded">
              <div style={{ color:'var(--muted)', fontSize:14 }}>Sample model → Local hash → Simulated analysis → Demo report</div>
              <div className="illustration" aria-label="Animated illustration placeholder" style={{ marginTop: 16 }} />
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 48 }}>
        <div className="grid grid-3-md grid-3-lg">
          {[
            { title: 'Illustrative workflow', desc: 'Explore mock job scheduling and synthetic performance data.' },
            { title: 'Local file fingerprint', desc: 'Compute a SHA-256 digest locally; this is hashing, not encryption.' },
            { title: 'Demo report', desc: 'Inspect a clearly labeled simulated report; no certification is issued.' },
          ].map((f) => (
            <div key={f.title} className="card card-padded">
              <h3 className="section-title">{f.title}</h3>
              <p style={{ color:'var(--muted)', marginTop:8, fontSize:14 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
