import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import AuditTable from '../components/AuditTable'
import { listAudits } from '../lib/mockApi'

export default function ModelExplorer() {
  const { data: audits = [] } = useQuery({ queryKey: ['audits'], queryFn: listAudits, refetchInterval: 3000 })
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'All' | 'Pass' | 'Warn' | 'Fail'>('All')

  const filtered = useMemo(() => {
    return audits.filter((a) => {
      const matches = `${a.model} ${a.org}`.toLowerCase().includes(query.toLowerCase())
      const statusOk = filter === 'All' ? true : a.status === filter
      return matches && statusOk
    })
  }, [audits, query, filter])

  return (
    <div className="container section" style={{ display:'grid', gap:16 }}>
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        <input
          aria-label="Search models"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by model or org..."
          className="input"
          style={{ maxWidth: 360 }}
        />
        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
          {(['All', 'Pass', 'Warn', 'Fail'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`btn ${filter === s ? 'btn-primary' : 'btn-outline'}`}
              aria-pressed={filter === s}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <AuditTable rows={filtered} />
    </div>
  )
}
