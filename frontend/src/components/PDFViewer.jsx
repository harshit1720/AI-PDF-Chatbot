export default function PDFViewer({ file, page }) {
  return (
    <div className="pdf-viewer">
      <iframe
        key={page}
        className="viewer"
        title={file.name}
        src={`${file.url}#page=${page}&toolbar=0&navpanes=0`}
      />

      <div className="pdf-page-number">
        Page {page}
      </div>
    </div>
  )
}