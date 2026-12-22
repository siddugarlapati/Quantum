import { Link } from 'react-router-dom'

type Row = {
  id: string
  model: string
  status: 'Pass' | 'Warn' | 'Fail' | 'Queued' | 'Running'
  biasScore: number
}

function StatusBadge({ status }: { status: Row['status'] }) {
  const cls =
    status === 'Pass' ? 'badge badge-pass' :
    status === 'Warn' ? 'badge badge-warn' :
    status === 'Fail' ? 'badge badge-fail' : 'badge badge-queued'
  return <span className={cls}>{status}</span>
}

export default function AuditTable({ rows }: { rows: Row[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Model Name</th>
            <th>Status</th>
            <th>Synthetic Bias Score</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td style={{ fontWeight: 600 }}>{r.model}</td>
              <td><StatusBadge status={r.status} /></td>
              <td>{(r.biasScore * 100).toFixed(1)}%</td>
              <td className="text-right">
                <Link to={`/audit/${r.id}`}>View Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
