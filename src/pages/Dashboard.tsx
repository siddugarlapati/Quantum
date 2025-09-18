import { useQuery } from '@tanstack/react-query'
import KPIcard from '../components/KPIcard'
import AuditTable from '../components/AuditTable'
import { listAudits } from '../lib/mockApi'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const lineData = Array.from({ length: 20 }).map((_, i) => ({ t: i, aps: Math.round(50 + Math.random() * 40) }))

export default function Dashboard() {
  const { data: audits = [] } = useQuery({ queryKey: ['audits'], queryFn: listAudits, refetchInterval: 2000 })

  const total = audits.length
  const avgBias = audits.length ? (audits.reduce((a, b) => a + b.biasScore, 0) / audits.length) : 0
  const alerts = audits.filter((a) => a.status === 'Fail').length

  return (
    <div className="container section" style={{ display:'grid', gap:24 }}>
      <div className="grid grid-3-lg">
        <KPIcard title="Total Audits" value={total} />
        <KPIcard title="Average Bias Score" value={(avgBias * 100).toFixed(1) + '%'} />
        <KPIcard title="Quantum Speedup" value={Math.round(12 + Math.random() * 5) + '×'} />
        <KPIcard title="Adversarial Alerts" value={alerts} />
      </div>

      <div className="card card-padded">
        <h3 className="section-title">Audits per Second</h3>
        <div style={{ width:'100%', height:256, marginTop:16 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="t" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="aps" stroke="#14b8a6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display:'grid', gap:12 }}>
        <h3 className="section-title">Recent Audits</h3>
        <AuditTable rows={audits.slice(0, 10)} />
      </div>
    </div>
  )
}
