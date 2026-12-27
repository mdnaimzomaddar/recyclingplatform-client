"use client";
import { useState } from "react";
import { FaComments, FaPaperPlane, FaXmark } from "react-icons/fa6";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function ChatBot() {
  const { data } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (data?.user.role !== "customer") return null;

  async function send(e) {
    e.preventDefault();
    if (!text.trim() || busy) return;
    const next = [...messages, { role: "user", text }];
    setMessages(next); setText(""); setError(""); setBusy(true);
    try {
      const { reply } = await api("/api/chat", { method: "POST", body: JSON.stringify({ messages: next }) });
      setMessages([...next, { role: "model", text: reply }]);
    } catch (err) {
      setMessages(messages); setText(text); setError(err.message);
    }
    setBusy(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div className="mb-3 flex h-96 w-[calc(100vw-2rem)] max-w-sm flex-col rounded-box border border-base-300 bg-white shadow-xl">
          <p className="rounded-t-box bg-primary p-3 font-bold text-primary-content">Recycling assistant</p>
          <div className="flex-1 overflow-y-auto p-3">
            {!messages.length && <p className="text-sm opacity-70">Ask me how to sort or recycle something.</p>}
            {messages.map((m, i) => (
              <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
                <div className={`chat-bubble whitespace-pre-wrap text-sm ${m.role === "user" ? "chat-bubble-primary" : ""}`}>{m.text}</div>
              </div>
            ))}
            {busy && <span className="loading loading-dots" />}
            {error && <p className="alert alert-error alert-soft text-sm">{error}</p>}
          </div>
          <form onSubmit={send} className="flex gap-2 p-3">
            <input className="input flex-1" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" maxLength={2000} />
            <button className="btn btn-primary" disabled={busy} aria-label="Send"><FaPaperPlane /></button>
          </form>
        </div>
      )}
      <button className="btn btn-circle btn-primary btn-lg float-right shadow-lg" onClick={() => setOpen(!open)} aria-label="Open assistant">
        {open ? <FaXmark /> : <FaComments />}
      </button>
    </div>
  );
}