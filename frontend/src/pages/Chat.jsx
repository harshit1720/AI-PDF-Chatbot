import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import PDFUpload from "../components/PDFUpload.jsx";
import PDFViewer from "../components/PDFViewer.jsx";
import ChatWindow from "../components/ChatWindow.jsx";

export default function Chat({ files, active, onSelect, onFile }) {
  const [page, setPage] = useState(1);
  return (
    <div className="layout">
      <Sidebar files={files} active={active} onSelect={onSelect} />
      {active ? (
        <main className="workspace">
          <PDFViewer file={active} page={page} />
          <ChatWindow key={active.id} onPage={setPage} documentId={active.id} />
        </main>
      ) : (
        <main className="panel">
          <PDFUpload onFile={onFile} />
        </main>
      )}
    </div>
  );
}
