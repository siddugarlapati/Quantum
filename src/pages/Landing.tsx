import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div>
      <section className="section hero">
        <div className="container grid grid-2-lg" style={{ alignItems:'center' }}>
          <div>
            <h1 className="h1">Quantum-Safe Ethical AI Audits at Scale</h1>
            <p className="lead">Audit millions of AI models securely, privately, and faster with quantum computing.</p>
            <div style={{ marginTop: 24, display:'flex', gap:12, flexWrap:'wrap' }}>
              <Link to="/submit" className="btn btn-primary" aria-label="Start Audit">Start Audit</Link>
              <Link to="/dashboard" className="btn btn-outline" aria-label="View Sample Demo">View Sample Demo</Link>
            </div>
          </div>
          <div>
            <div className="card card-padded">
              <div style={{ color:'var(--muted)', fontSize:14 }}>Model → Encryption → Quantum Node → Certificate</div>
              <div className="illustration" aria-label="Animated illustration placeholder" style={{ marginTop: 16 }} />
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 48 }}>
        <div className="grid grid-3-md grid-3-lg">
          {[
            { title: 'Quantum Speed', desc: 'Accelerated audits with quantum-inspired scheduling.' },
            { title: 'Encrypted Processing', desc: 'Client-side encryption and privacy-preserving analysis.' },
            { title: 'Provable Certificates', desc: 'Signed, verifiable audit certificates.' },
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
