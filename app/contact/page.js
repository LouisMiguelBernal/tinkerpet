"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <header className="card text-center">
        <div className="text-6xl float">✉️🧶</div>
        <h1 className="font-display text-5xl text-berry mt-2">Contact Cheska</h1>
        <p className="mt-2 text-lg text-berry/80">
          Want to order, ask a question, or just say hi? Send me a message! 💌
        </p>
      </header>

      <section className="card mt-8">
        {sent ? (
          <div className="text-center py-8">
            <div className="text-7xl wobble">🎉</div>
            <h2 className="font-display text-3xl text-berry mt-3">Yay! Got it!</h2>
            <p className="mt-2 text-lg text-berry/80">
              Thanks {form.name || "friend"}! I&apos;ll write back soon 💖
            </p>
            <button
              onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
              className="btn-pop mt-5"
            >
              Send another 💌
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block font-bold text-berry mb-1">Your Name 🌸</label>
              <input
                required
                value={form.name}
                onChange={update("name")}
                className="w-full rounded-2xl border-4 border-cottoncandy focus:border-bubblegum focus:outline-none px-4 py-3 bg-white"
                placeholder="What should I call you?"
              />
            </div>
            <div>
              <label className="block font-bold text-berry mb-1">Email 📧</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={update("email")}
                className="w-full rounded-2xl border-4 border-cottoncandy focus:border-bubblegum focus:outline-none px-4 py-3 bg-white"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block font-bold text-berry mb-1">Message 💬</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className="w-full rounded-2xl border-4 border-cottoncandy focus:border-bubblegum focus:outline-none px-4 py-3 bg-white"
                placeholder="Tell me what cute thing you want!"
              />
            </div>
            <div className="text-center">
              <button type="submit" className="btn-pop text-lg">Send Message 💖</button>
            </div>
          </form>
        )}
      </section>

      <section className="card mt-8 bg-mint/40">
        <h2 className="font-display text-3xl text-berry text-center">Other Ways to Reach Me</h2>
        <div className="grid sm:grid-cols-3 gap-4 mt-4 text-center">
          <div className="bg-white/70 rounded-2xl p-4">
            <div className="text-4xl">📧</div>
            <div className="font-bold text-berry mt-1">Email</div>
            <div className="text-sm">cheska@crochet.fun</div>
          </div>
          <div className="bg-white/70 rounded-2xl p-4">
            <div className="text-4xl">📸</div>
            <div className="font-bold text-berry mt-1">Instagram</div>
            <div className="text-sm">@cheskacrochets</div>
          </div>
          <div className="bg-white/70 rounded-2xl p-4">
            <div className="text-4xl">🏠</div>
            <div className="font-bold text-berry mt-1">Ships From</div>
            <div className="text-sm">My cozy bedroom 💕</div>
          </div>
        </div>
      </section>
    </div>
  );
}
