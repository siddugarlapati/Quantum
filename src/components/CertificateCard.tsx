import { useState } from 'react'

async function simulateVerify(signatureHex: string) {
  await new Promise((r) => setTimeout(r, 600))
  return signatureHex.length > 0
}

export default function CertificateCard({ hash, signature }: { hash: string; signature: string }) {
  const [verifying, setVerifying] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)

  async function onVerify() {
    setVerifying(true)
    setOk(null)
    const result = await simulateVerify(signature)
    setOk(result)
    setVerifying(false)
  }

  return (
    <div className="card card-padded">
      <h3 className="section-title">Certificate</h3>
      <div style={{ marginTop: 16, display:'grid', gap:8, fontSize:14 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}><span style={{ color:'var(--muted)' }}>Hash</span><span style={{ fontFamily:'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{hash}</span></div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}><span style={{ color:'var(--muted)' }}>Signature</span><span style={{ fontFamily:'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{signature}</span></div>
      </div>
      <div style={{ marginTop: 16, display:'flex', alignItems:'center', gap:12 }}>
        <button aria-label="Verify Certificate" onClick={onVerify} className="btn btn-primary" disabled={verifying}>
          {verifying ? 'Verifying…' : 'Verify Certificate'}
        </button>
        {ok === true && <span style={{ color:'#16a34a' }}>✓ Verified</span>}
        {ok === false && <span style={{ color:'#dc2626' }}>× Invalid</span>}
      </div>
    </div>
  )
}
