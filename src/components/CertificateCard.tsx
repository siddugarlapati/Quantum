export default function CertificateCard({ hash }: { hash: string }) {
  return (
    <div className="card card-padded">
      <h3 className="section-title">Demo report metadata</h3>
      <p>Not a certificate. There is no cryptographic signature or real audit result.</p>
      <p style={{ overflowWrap:'anywhere' }}>SHA-256: {hash}</p>
    </div>
  )
}
