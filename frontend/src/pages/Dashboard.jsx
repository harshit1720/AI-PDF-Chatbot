import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import PDFUpload from "../components/PDFUpload.jsx";

export default function Dashboard({ files, active, onSelect, onFile }) {
  const navigate = useNavigate();
  return (
    <div className="layout">
      <Sidebar files={files} active={active} onSelect={onSelect} />
      <main className="panel">
        <h2>Dashboard</h2>
        <p>{files.length} document(s) in this session</p>
        <PDFUpload
          onFile={async (f) => {
            await onFile(f);
            navigate("/chat");
          }}
        />
      </main>
    </div>
  );
}
