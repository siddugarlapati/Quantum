import type { ReactNode } from 'react'

export default function KPIcard({ title, value, icon, subtitle }: { title: string; value: string | number; icon?: ReactNode; subtitle?: string }) {
  return (
    <div className="card card-padded">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <p className="kpi-title">{title}</p>
          <p className="kpi-value">{value}</p>
          {subtitle && <p className="kpi-sub">{subtitle}</p>}
        </div>
        {icon && <div style={{ color:'var(--primary)' }}>{icon}</div>}
      </div>
    </div>
  )
}
