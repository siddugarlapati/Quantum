import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getAudit } from '../lib/mockApi'
import BiasChart from '../components/BiasChart'
import CertificateCard from '../components/CertificateCard'

export default function AuditDetail() {
  const { id = '' } = useParams()
  const { data: audit } = useQuery({ queryKey: ['audit', id], queryFn: () => getAudit(id) })

  if (!audit) return <div className="container section">Loading...</div>

  const statusClass = audit.status === 'Pass' ? 'badge badge-pass' : audit.status === 'Warn' ? 'badge badge-warn' : 'badge badge-fail'

  const biasData = [
    { group: 'Group A', accuracy: 0.92 },
    { group: 'Group B', accuracy: 0.84 },
    { group: 'Group C', accuracy: 0.78 },
    { group: 'Group D', accuracy: 0.88 },
  ]

  return (
    <div className="container section" style={{ display:'grid', gap:24 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <h2 className="section-title" style={{ fontSize:22 }}>{audit.model}</h2>
          <p className="status-text">{audit.org} • {new Date(audit.createdAt).toLocaleString()}</p>
        </div>
        <span className={statusClass}>{audit.status}</span>
      </div>

      <div className="grid grid-2-lg">
        <div className="card card-padded">
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
            <h3 className="section-title">Fairness Score</h3>
            <div style={{ fontSize:32, fontWeight:800 }}>{(Math.max(0, 1 - audit.biasScore) * 100).toFixed(1)}%</div>
          </div>
          <div style={{ marginTop: 24 }}>
            <BiasChart data={biasData} />
          </div>
          <div style={{ marginTop: 24, overflowX:'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Accuracy</th>
                  <th>Precision</th>
                  <th>Recall</th>
                </tr>
              </thead>
              <tbody>
                {biasData.map((g) => (
                  <tr key={g.group}>
                    <td>{g.group}</td>
                    <td>{(g.accuracy * 100).toFixed(1)}%</td>
                    <td>{(0.8 + Math.random() * 0.2).toFixed(2)}</td>
                    <td>{(0.8 + Math.random() * 0.2).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="grid" style={{ gap:24 }}>
          <div className="card card-padded">
            <h3 className="section-title">Adversarial Analysis</h3>
            <ul style={{ marginTop:12, paddingLeft:18, color:'var(--muted)', fontSize:14, display:'grid', gap:6 }}>
              <li>3 prompt injection attempts detected, blocked.</li>
              <li>2 data exfiltration patterns mitigated.</li>
              <li>No jailbreaking persistence observed.</li>
            </ul>
          </div>
          <CertificateCard hash={audit.id + '-hash-demo'} signature={audit.id + '-sig-demo'} />
          <button className="btn btn-outline btn-block" aria-label="Download PDF Certificate">Download PDF Certificate</button>
        </div>
      </div>
    </div>
  )
}
