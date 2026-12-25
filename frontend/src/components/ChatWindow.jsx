import { useState } from "react";
import Message from "./Message.jsx";
import askQuestion from "../services/chatService.js";

export default function ChatWindow({ onPage, documentId }) {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Ask me anything about this PDF." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const question = input;

    setMessages((m) => [...m, { role: "user", text: question }]);

    setInput("");

    try {
      setLoading(true);
      console.log("Document ID:", documentId);
      console.log("Question:", question);
      const data = await askQuestion(question, documentId);

      setMessages((m) => [...m, { role: "bot", text: data.answer }]);
    } catch (error) {
      console.error("Chat API Error:", error);

      setMessages((m) => [
        ...m,
        { role: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="chat-window">
      <div className="messages">
        {messages.map((m, i) => (
          <Message key={i} {...m} onPage={onPage} />
        ))}

        {loading && <div className="message bot">Lemme find For you...</div>}
      </div>
      <form onSubmit={send}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question"
        />
        <button className="btn btn-red" disabled={loading}>
          {loading ? "Finding..." : "Send"}
        </button>
      </form>
    </section>
  );
}
