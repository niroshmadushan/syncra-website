"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, MessageSquareHeart, Send, Sparkles, X } from "lucide-react";
import { getWebsiteApiUrl } from "@/lib/config";

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  createdAt: string;
}

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94766927673").replace(/\D/g, "");

const QUICK_PROMPTS = [
  "I want a 14-day free trial",
  "POS & Inventory pricing details",
  "How does Bank Transfer work?",
];

export function FloatingSupportWidget() {
  const [chatOpen, setChatOpen] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let sid = localStorage.getItem("syncra_web_chat_session");
    if (!sid) {
      sid = `web_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("syncra_web_chat_session", sid);
    }
    setSessionId(sid);
  }, []);

  useEffect(() => {
    if (!chatOpen || !sessionId) return;
    const load = () => {
      fetch(`${getWebsiteApiUrl()}/api/chat/messages?sessionId=${encodeURIComponent(sessionId)}`)
        .then((r) => (r.ok ? r.json() : []))
        .then((rows) => {
          if (Array.isArray(rows)) setMessages(rows);
        })
        .catch(() => {});
    };
    load();
    const timer = setInterval(load, 4000);
    return () => clearInterval(timer);
  }, [chatOpen, sessionId]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, chatOpen]);

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || !sessionId) return;
    setInput("");
    setSending(true);
    try {
      const res = await fetch(`${getWebsiteApiUrl()}/api/chat/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          visitorName: visitorName.trim() || "Website Visitor",
          visitorPhone: visitorPhone.trim() || undefined,
          message: clean,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        setMessages((prev) => [...prev, created]);
      }
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Syncra Solutions! I'd like to know more about SYNCRA BMS packages & a free trial.",
  )}`;

  return (
    <div className="fixed right-3 bottom-3 z-50 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5 sm:gap-3">
      {/* Customer Care Chat Drawer */}
      {chatOpen && (
        <div className="animate-nav-dropdown flex w-[calc(100vw-1.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-slate-950 via-blue-900 to-indigo-900 px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur">
                <MessageSquareHeart className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-extrabold">
                  Syncra Solutions Care
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                </div>
                <div className="text-[10px] text-blue-200">Live Onboarding &amp; Sales Support</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
              aria-label="Close Chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Optional Visitor Info */}
          <div className="grid grid-cols-2 gap-2 border-b border-slate-100 bg-slate-50 px-3.5 py-2.5">
            <input
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] outline-none focus:border-blue-500"
            />
            <input
              type="tel"
              value={visitorPhone}
              onChange={(e) => setVisitorPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] outline-none focus:border-blue-500"
            />
          </div>

          {/* Messages */}
          <div ref={listRef} className="h-64 space-y-2.5 overflow-y-auto bg-slate-50/60 p-3.5">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/90 p-3 text-[11px] text-slate-700">
              <div className="flex items-center gap-1 font-extrabold text-blue-700">
                <Sparkles className="h-3 w-3" />
                Ayubowan! Welcome to Syncra Solutions
              </div>
              <p className="mt-1 text-slate-600">
                Ask us anything about packages (LKR 1,499 / 1,999 / 2,999), features, or live demos.
              </p>
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => {
              const isVisitor = m.sender === "VISITOR";
              return (
                <div key={m.id} className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-xs ${
                      isVisitor
                        ? "bg-blue-600 text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-800 shadow-xs"
                    }`}
                  >
                    <div>{m.message}</div>
                    <div className={`mt-1 text-[9px] ${isVisitor ? "text-blue-100" : "text-slate-400"}`}>
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-100 bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-500 focus:bg-white"
            />
            <button
              type="submit"
              disabled={sending}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-60"
              aria-label="Send Message"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </div>
      )}

      {/* Premium Frosted-Glass Support Dock */}
      <div className="flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.25)] backdrop-blur-2xl">
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-md shadow-emerald-500/25 transition duration-200 hover:scale-[1.03] hover:shadow-lg hover:shadow-emerald-500/35"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.64-.15.26.1 1.67.79 1.96.93.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-blue-600/25 transition duration-200 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-600/35"
          aria-label="Open Customer Care Chat"
        >
          <span className="animate-nav-shimmer pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/25 blur-[1px]" />
          <span className="relative h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <MessageSquareHeart className="relative h-4 w-4" />
          <span className="relative">{chatOpen ? "Close Chat" : "Customer Care"}</span>
        </button>
      </div>
    </div>
  );
}
