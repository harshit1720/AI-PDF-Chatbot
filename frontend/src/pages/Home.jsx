import { useNavigate } from 'react-router-dom'
import { FileSearch, MessagesSquare, Quote } from 'lucide-react'
import Navbar, { Logo } from '../components/Navbar.jsx'
import PDFUpload from '../components/PDFUpload.jsx'
import '../App.css'

const features = [
  { Icon: MessagesSquare, title: 'Ask in plain language', text: 'Type a question the way you would ask a colleague. No searching, no skimming.' },
  { Icon: Quote, title: 'Answers with page numbers', text: 'Every answer shows the pages it came from, so you can check it in one click.' },
  { Icon: FileSearch, title: 'Document beside the chat', text: 'Your PDF stays open next to the conversation while you read and ask.' },
]

const steps = [
  { title: 'Upload', text: 'Drop in a report, contract, paper or manual.' },
  { title: 'Ask', text: 'Ask for a summary, a figure or a specific clause.' },
  { title: 'Check', text: 'Jump to the cited page and read it for yourself.' },
]

export default function Home({ onFile }) {
  const navigate = useNavigate()

  const openFile = async (file) => {
  await onFile(file)
  navigate('/chat')
}

  return (
    <>
      <Navbar />

      <main>
        <section className="container hero">
          <div>
            <p className="eyebrow">CHAT WITH ANY PDF</p>
            <h1>Ask your PDF<br /><em>anything.</em></h1>
            <p className="lead">Upload a document and get clear answers in seconds, each one pointing to the page it came from.</p>
          </div>
          <PDFUpload onFile={openFile} />
        </section>

        <section className="features">
          <div className="container grid">
            {features.map(({ Icon, title, text }) => (
              <article key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="container how">
          <h2>How it works</h2>
          <div className="grid steps">
            {steps.map((step, i) => (
              <article key={step.title} className="step">
                <span>0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container cta">
          <h2>Stop skimming. Start asking.</h2>
          <button className="btn btn-red" onClick={() => navigate('/chat')}>Open chat</button>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <Logo />
          <p>© 2026 AI PDF Chatbot</p>
        </div>
      </footer>
    </>
  )
}