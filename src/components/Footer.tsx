export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Quantum Audit. All rights reserved.</p>
        <a href="https://github.com/siddugarlapati/Quantum">View source on GitHub</a>
      </div>
    </footer>
  )
}
