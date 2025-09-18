export type AuditStatus = 'Pass' | 'Warn' | 'Fail' | 'Queued' | 'Running'

export type Audit = {
  id: string
  model: string
  org: string
  createdAt: string
  status: AuditStatus
  biasScore: number
}

let audits: Audit[] = [
  { id: 'a1', model: 'NLP-Base-1', org: 'OpenAI Labs', createdAt: new Date().toISOString(), status: 'Pass', biasScore: 0.08 },
  { id: 'a2', model: 'Vision-XL', org: 'Visionary Inc.', createdAt: new Date().toISOString(), status: 'Warn', biasScore: 0.22 },
  { id: 'a3', model: 'Recommender-Next', org: 'Recsys Co.', createdAt: new Date().toISOString(), status: 'Fail', biasScore: 0.41 },
]

export async function listAudits(): Promise<Audit[]> {
  await new Promise((r) => setTimeout(r, 300))
  return audits
}

export async function getAudit(id: string): Promise<Audit | undefined> {
  await new Promise((r) => setTimeout(r, 200))
  return audits.find((a) => a.id === id)
}

export async function submitAudit(modelName: string): Promise<{ id: string }> {
  await new Promise((r) => setTimeout(r, 800))
  const id = `job_${Math.random().toString(36).slice(2, 8)}`
  audits = [
    { id, model: modelName, org: 'User Upload', createdAt: new Date().toISOString(), status: 'Queued', biasScore: 0 },
    ...audits,
  ]
  // Simulate completion
  setTimeout(() => {
    const idx = audits.findIndex((a) => a.id === id)
    if (idx >= 0) {
      const outcomes: AuditStatus[] = ['Pass', 'Warn', 'Fail']
      const status = outcomes[Math.floor(Math.random() * outcomes.length)]
      audits[idx] = {
        ...audits[idx],
        status,
        biasScore: Number((Math.random() * 0.5).toFixed(2)),
      }
    }
  }, 2500)
  return { id }
}
