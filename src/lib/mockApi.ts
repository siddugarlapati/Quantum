export type AuditStatus = 'Pass' | 'Warn' | 'Fail' | 'Queued' | 'Running'

export type Audit = {
  id: string
  model: string
  org: string
  createdAt: string
  status: AuditStatus
  biasScore: number
  hashHex?: string
}

let audits: Audit[] = [
  { id: 'a1', model: 'NLP-Base-1', org: 'Sample Lab A', createdAt: new Date().toISOString(), status: 'Pass', biasScore: 0.08 },
  { id: 'a2', model: 'Vision-XL', org: 'Sample Lab B', createdAt: new Date().toISOString(), status: 'Warn', biasScore: 0.22 },
  { id: 'a3', model: 'Recommender-Next', org: 'Sample Lab C', createdAt: new Date().toISOString(), status: 'Fail', biasScore: 0.41 },
]

export async function listAudits(): Promise<Audit[]> {
  await new Promise((r) => setTimeout(r, 300))
  return [...audits]
}

export async function getAudit(id: string): Promise<Audit | null> {
  await new Promise((r) => setTimeout(r, 200))
  return audits.find((a) => a.id === id) ?? null
}

export function syntheticScore(hashHex: string): number {
  if (!/^[a-f0-9]{64}$/i.test(hashHex)) throw new Error('Invalid SHA-256 digest')
  return Number(((parseInt(hashHex.slice(0, 4), 16) / 65535) * 0.5).toFixed(2))
}

export async function submitAudit(modelName: string, hashHex: string): Promise<{ id: string }> {
  const biasScore = syntheticScore(hashHex)
  const id = crypto.randomUUID()
  const status: AuditStatus = biasScore < 0.15 ? 'Pass' : biasScore < 0.30 ? 'Warn' : 'Fail'
  audits = [{ id, model: modelName, org: 'Local simulation', createdAt: new Date().toISOString(),
              status, biasScore, hashHex }, ...audits]
  return { id }
}
