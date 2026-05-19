import Link from "next/link";

export default function HomePage() {
  const featured = [
    { emoji: "🐻", name: "Cuddly Bear", price: "$15", tag: "Bestseller" },
    { emoji: "🦄", name: "Magic Unicorn", price: "$20", tag: "New ✨" },
    { emoji: "🌼", name: "Flower Bouquet", price: "$10", tag: "Forever Bloom" },
    { emoji: "🐙", name: "Wiggly Octopus", price: "$18", tag: "Popular" },
  ];

  const collections = [
    { emoji: "🧸", title: "Amigurumi Animals", desc: "Bears, bunnies, cats & more cuddly friends." },
    { emoji: "🌸", title: "Flower Collection", desc: "Bouquets, single stems, and flower keychains." },
    { emoji: "🧣", title: "Wearables", desc: "Scarves, beanies, headbands and hair bows." },
    { emoji: "🍓", title: "Food Plushies", desc: "Strawberries, donuts, ice cream cones — yum!" },
    { emoji: "🔑", title: "Keychain Minis", desc: "Tiny crochet cuties for your bag or keys." },
    { emoji: "🎀", title: "Custom Orders", desc: "Tell me your idea and I&apos;ll stitch it up!" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* HERO */}
      <section className="relative card text-center overflow-hidden">
        <div className="absolute -top-6 -left-6 text-7xl float opacity-60">🧶</div>
        <div className="absolute -bottom-4 -right-4 text-7xl float opacity-60">🌸</div>
        <h1 className="font-display text-5xl md:text-7xl text-berry drop-shadow-sm">
          <span className="text-bubblegum">Cheska&apos;s</span> Crochet Corner 💖
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-berry/80 max-w-2xl mx-auto">
          Handmade crochet designs — cuddly amigurumi, blooming flowers,
          cozy wearables and tiny keychain cuties. 🌈✨
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn-pop">🛍️ Shop Designs</Link>
          <Link href="/contact" className="btn-pop bg-berry">🎀 Custom Order</Link>
        </div>
      </section>

      {/* FEATURED */}
      <section className="mt-12">
        <h2 className="font-display text-4xl text-berry text-center mb-6">
          ✨ Featured Designs ✨
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((p) => (
            <div key={p.name} className="card text-center hover:-translate-y-2 transition-transform relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-bubblegum text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white">
                {p.tag}
              </span>
              <div className="text-7xl mb-3">{p.emoji}</div>
              <h3 className="font-display text-2xl text-berry">{p.name}</h3>
              <p className="text-bubblegum font-bold text-xl mt-1">{p.price}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/products" className="btn-pop">See All Designs 🛒</Link>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="mt-14">
        <h2 className="font-display text-4xl text-berry text-center mb-6">
          🌷 Browse Collections 🌷
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {collections.map((c) => (
            <Link
              href="/products"
              key={c.title}
              className="card text-center hover:-translate-y-2 hover:bg-cottoncandy/40 transition-all"
            >
              <div className="text-6xl mb-2">{c.emoji}</div>
              <h3 className="font-display text-2xl text-berry">{c.title}</h3>
              <p className="text-berry/70 mt-1">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="mt-14 grid md:grid-cols-3 gap-6">
        {[
          { e: "💝", t: "Handmade with Love", d: "Every design is stitched one loop at a time." },
          { e: "🌈", t: "Super Colorful", d: "Bright, happy yarn in every shade of the rainbow." },
          { e: "🧸", t: "Soft & Cuddly", d: "Premium plush yarn — squishy and huggable." },
        ].map((b) => (
          <div key={b.t} className="card text-center">
            <div className="text-5xl mb-2">{b.e}</div>
            <h3 className="font-display text-2xl text-berry">{b.t}</h3>
            <p className="text-berry/70 mt-1">{b.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
