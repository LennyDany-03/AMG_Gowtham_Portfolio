"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Failed to send message:", err);
      setStatus("error");
    }
  };

  return (
    <div className="glass p-10 md:p-12 rounded-[40px] shadow-2xl">
      {status === "success" ? (
        <div className="text-center py-10">
          <span className="material-symbols-outlined text-secondary text-6xl mb-4">check_circle</span>
          <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
          <p className="text-on-surface-variant text-sm mb-6">
            Thank you for reaching out. I'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="px-6 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm hover:scale-105 transition-all"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
                Name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === "sending"}
                className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                placeholder="John Doe"
                type="text"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
                Email
              </label>
              <input
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "sending"}
                className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                placeholder="john@example.com"
                type="email"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
              Message
            </label>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status === "sending"}
              className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
              placeholder="How can I help you?"
              rows={4}
            />
          </div>
          
          {status === "error" && (
            <p className="text-red-400 text-sm font-medium">
              Failed to send message. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-5 bg-gradient-primary text-on-primary rounded-2xl font-extrabold shadow-xl shadow-primary/15 hover:translate-y-[-2px] transition-all hover:shadow-primary/25 disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
}
