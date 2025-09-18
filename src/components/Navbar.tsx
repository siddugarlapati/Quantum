import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">QS</span>
          <span>Quantum Audit</span>
        </Link>
        <nav className="nav">
          <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/submit" className={({isActive}) => isActive ? 'active' : ''}>Submit Audit</NavLink>
          <NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink>
          <NavLink to="/models" className={({isActive}) => isActive ? 'active' : ''}>Model Explorer</NavLink>
        </nav>
        <Link to="/submit" className="btn btn-primary">
          Start Audit
        </Link>
      </div>
    </header>
  )
}
