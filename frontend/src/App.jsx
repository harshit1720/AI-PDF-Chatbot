import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import uploadPDF from "./services/pdfService";

function App() {
  const [files, setFiles] = useState([]);
  const [active, setActive] = useState(null);

  const onFile = async (file) => {
    try {
      const data = await uploadPDF(file);

      const newFile = {
        id: data.documentId,
        file: file,
        name: data.fileName,
        url: URL.createObjectURL(file),
      };

      setFiles((prev) => [...prev, newFile]);
      setActive(newFile);
    } catch (error) {
      console.error("PDF Upload Error:", error);
      alert(error.message);
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home onFile={onFile} />} />

        <Route
          path="/dashboard"
          element={
            <Dashboard
              files={files}
              active={active}
              onSelect={setActive}
              onFile={onFile}
            />
          }
        />

        <Route
          path="/chat"
          element={
            <Chat
              files={files}
              active={active}
              onSelect={setActive}
              onFile={onFile}
            />
          }
        />

        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
