import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { hashSample, MAX_SAMPLE_BYTES } from '../lib/cryptoUtils'
import { submitAudit } from '../lib/mockApi'

export default function SubmitAudit() {
  const [file, setFile] = useState<File | null>(null)
  const [hash, setHash] = useState('')
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('Ready')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  const navigate = useNavigate()

  async function onSubmit() {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setHash('')
    setProgress(15)
    setStatus('Hashing locally')
    try {
      const sample = file ?? new File(['Synthetic sample model'], 'sample-model.txt', {type:'text/plain'})
      const hashHex = await hashSample(sample)
      setHash(hashHex)
      setProgress(70)
      setStatus('Creating synthetic report')
      const { id } = await submitAudit(sample.name, hashHex)
      setProgress(100)
      navigate(`/audit/${id}`)
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Unable to create demo report.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  return (
    <div className="container section grid grid-2-lg">
      <div className="card card-padded">
        <h2 className="section-title">Try the simulated audit</h2>
        <p>Use the synthetic sample or select a non-sensitive file (maximum 10 MiB). Its SHA-256 digest is computed in your browser. No file is uploaded, encrypted or examined by a model.</p>
        <input aria-label="Optional local sample file" type="file" className="input"
          disabled={busy}
          onChange={e => {
            const next = e.target.files?.[0] ?? null
            if (next && next.size > MAX_SAMPLE_BYTES) {
              e.target.value = ''
              setFile(null)
              setStatus('Sample files must be 10 MiB or smaller.')
              return
            }
            setFile(next)
            setStatus('Ready')
          }} />
        <p className="status-text">{file ? file.name : 'Default synthetic sample'}</p>
        <button onClick={onSubmit} className="btn btn-primary" disabled={busy}>{busy ? 'Working…' : 'Generate demo report'}</button>
        <div style={{marginTop:16}}>
          <ProgressBar value={progress} label={status}/>
          <p role="status">{status}</p>
          {hash && <p style={{overflowWrap:'anywhere'}}>Local SHA-256: {hash}</p>}
        </div>
      </div>
    </div>
  )
}
