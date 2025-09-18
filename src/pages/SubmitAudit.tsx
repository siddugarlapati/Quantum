import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { simulateEncrypt } from '../lib/cryptoUtils'
import { submitAudit } from '../lib/mockApi'

export default function SubmitAudit() {
  const [files, setFiles] = useState<File[]>([])
  const [hash, setHash] = useState<string>('')
  const [progress, setProgress] = useState<number>(0)
  const [quantum, setQuantum] = useState<boolean>(true)
  const [status, setStatus] = useState<string>('Idle')
  const navigate = useNavigate()

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = Array.from(e.target.files || [])
    setFiles(f)
  }

  async function onSubmit() {
    if (!files.length) return
    setStatus('Encrypting')
    const { hashHex } = await simulateEncrypt(files[0], setProgress)
    setHash(hashHex)
    setStatus('Sending')
    const { id } = await submitAudit(files[0].name)
    setStatus('Queued')
    navigate(`/dashboard?jobId=${id}`)
  }

  return (
    <div className="container section grid grid-2-lg">
      <div>
        <div className="card card-padded">
          <h2 className="section-title">Upload Model</h2>
          <div style={{ marginTop: 12 }}>
            <input aria-label="Upload model files" type="file" onChange={onFile} className="input" multiple />
            {files.length > 0 && (
              <div style={{ marginTop: 16, overflowX:'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>File</th>
                      <th>Size</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((f) => (
                      <tr key={f.name}>
                        <td>{f.name}</td>
                        <td>{(f.size / 1024).toFixed(1)} KB</td>
                        <td>{f.type || 'application/octet-stream'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div style={{ marginTop: 20 }}>
            <ProgressBar value={progress} label={`Encryption Progress (${status})`} />
            {hash && <p style={{ marginTop:8, fontSize:12, color:'#64748b' }}>SHA-256: {hash}</p>}
          </div>

          <div style={{ marginTop: 20 }}>
            <h3 className="section-title">Bias Tests</h3>
            <div className="grid grid-2-sm" style={{ marginTop:8 }}>
              {['Demographic Parity', 'Equalized Odds', 'Calibration', 'Subgroup AUC'].map((t) => (
                <label key={t} style={{ display:'flex', alignItems:'center', gap:8, fontSize:14 }}>
                  <input type="checkbox" defaultChecked className="checkbox" />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 20, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:14 }}>
              <input type="checkbox" checked={quantum} onChange={(e) => setQuantum(e.target.checked)} className="checkbox" />
              <span>Quantum Accelerator</span>
            </label>
            <button onClick={onSubmit} className="btn btn-primary" aria-label="Submit Audit">Submit</button>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gap:24 }}>
        <div className="card card-padded">
          <h3 className="section-title">Status</h3>
          <p className="status-text" style={{ marginTop:8 }}>{status}</p>
        </div>
      </div>
    </div>
  )
}
