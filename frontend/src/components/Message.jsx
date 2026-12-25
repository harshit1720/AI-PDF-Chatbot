export default function Message({ role, text, page, onPage }) {
  return (
    <div className={`message ${role}`}>
      {text}
      {page && <button onClick={() => onPage(page)}>Page {page}</button>}
    </div>
  )
}
