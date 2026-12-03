"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Activity } from "lucide-react";

const hello = { role: "assistant", content: "Hi! I'm the Daily Pulse assistant. Ask me about programs, trainers or how to join." };
const chips = ["What programs do you offer?", "How do I start?", "Weight loss tips"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([hello]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, open]);

  async function send(content) {
    const q = content.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: "user", content: q }];
    setMsgs(next); setText(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMsgs([...next, { role: "assistant", content: data.reply || data.error || "Something went wrong." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Network error. Please try again." }]);
    } finally { setBusy(false); }
  }

  return (
    <>
      {open && (
        <section className="chat" role="dialog" aria-label="Chat with Daily Pulse assistant">
          <div className="chat-head"><Activity size={22} /><div><strong>Daily Pulse Assistant</strong><small>Usually replies instantly</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={20} /></button></div>
          <div className="chat-body" aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={`bubble ${m.role}`}>{m.content}</p>)}
            {busy && <p className="bubble assistant typing" aria-label="Typing"><i /><i /><i /></p>}
            {msgs.length === 1 && <div className="chips">{chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
            <div ref={end} />
          </div>
          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question…" aria-label="Message" maxLength={500} />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send"><Send size={18} /></button>
          </form>
        </section>
      )}
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"}>
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </>
  );
}
