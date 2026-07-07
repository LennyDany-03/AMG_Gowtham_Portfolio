"use client";

import { useEffect, useState } from "react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function loadMessages() {
    try {
      const res = await fetch("/api/messages");
      const data = await res.json();
      if (Array.isArray(data)) {
        setMessages(data);
      } else {
        setMessages([]);
      }
    } catch (err) {
      console.error("Failed to load messages:", err);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/messages?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((msg) => msg.id !== id));
      } else {
        alert("Failed to delete message.");
      }
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-on-surface-variant font-medium">Loading inbox...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-36 pb-20 max-w-[1280px] mx-auto px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-headline)" }}>
            Messages Inbox
          </h1>
          <p className="text-on-surface-variant text-sm mt-1">
            Review submissions received via the home page contact form.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container-high transition-all text-sm font-bold"
          >
            View Live Site
          </a>
          <a
            href="/edit"
            className="px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:opacity-90 transition-all text-sm font-bold flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">edit</span> Edit Portfolio
          </a>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="glass p-16 text-center rounded-[32px]">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/40 mb-4">
            inbox
          </span>
          <h3 className="text-xl font-bold text-white mb-1">Inbox is empty</h3>
          <p className="text-on-surface-variant text-sm">
            Any messages submitted through your portfolio contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="glass p-6 md:p-8 rounded-[32px] border border-outline-variant/30 flex flex-col md:flex-row justify-between gap-6 transition-all hover:border-primary/20"
            >
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h4 className="text-lg font-bold text-white">{msg.name}</h4>
                  <span className="text-xs text-on-surface-variant/50">|</span>
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    {msg.email}
                  </a>
                  <span className="text-xs text-on-surface-variant/50">|</span>
                  <p className="text-xs text-on-surface-variant/70">{formatDate(msg.created_at)}</p>
                </div>
                
                <p className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-start justify-end md:self-start">
                <button
                  onClick={() => handleDelete(msg.id)}
                  disabled={deletingId === msg.id}
                  className="px-4 py-2 bg-red-950/20 hover:bg-red-900/40 text-red-400 border border-red-900/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-sm">
                    {deletingId === msg.id ? "hourglass_empty" : "delete"}
                  </span>
                  {deletingId === msg.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
