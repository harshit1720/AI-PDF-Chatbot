import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'

export function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-icon"><FileText size={19} /></span>
      AI PDF Chatbot
    </Link>
  )
}

export default function Navbar() {
  return (
    <header className="container nav">
      <Logo />
      <nav>
        <a href="/#how" className="nav-link">How it works</a>
        <Link to="/chat" className="btn btn-outline">Open chat</Link>
      </nav>
    </header>
  )
}
