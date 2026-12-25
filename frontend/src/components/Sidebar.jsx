import { Link } from 'react-router-dom'
import { Logo } from './Navbar.jsx'

export default function Sidebar({ files, active, onSelect }) {
  return (
    <aside className="sidebar">
      <Logo />
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/chat">Chat</Link>
      <p>Your documents</p>
      {files.length === 0 && <small>No PDFs yet</small>}
      {files.map((f) => (
        <Link key={f.id} to="/chat" className={active?.id === f.id ? 'selected' : ''} onClick={() => onSelect(f)}>
          {f.name}
        </Link>
      ))}
    </aside>
  )
}
