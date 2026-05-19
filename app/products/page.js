export const metadata = { title: "Designs & Products • Cheska's Crochet" };

const categories = [
  {
    id: "amigurumi",
    title: "🧸 Amigurumi Animals",
    desc: "Cuddly stuffed friends made from soft plush yarn.",
    items: [
      { emoji: "🐻", name: "Cuddly Bear", price: "$15", size: "20 cm", colors: "Pink • Cream • Brown" },
      { emoji: "🦄", name: "Magic Unicorn", price: "$20", size: "22 cm", colors: "Pastel rainbow" },
      { emoji: "🐰", name: "Bunny Buddy", price: "$16", size: "18 cm", colors: "White • Pink • Grey" },
      { emoji: "🐙", name: "Wiggly Octopus", price: "$18", size: "16 cm", colors: "Pink • Purple • Blue" },
      { emoji: "🐱", name: "Kitty Cat", price: "$17", size: "19 cm", colors: "Black • White • Ginger" },
      { emoji: "🐸", name: "Froggy Friend", price: "$14", size: "15 cm", colors: "Mint green" },
    ],
  },
  {
    id: "flowers",
    title: "🌸 Flower Collection",
    desc: "Flowers that never wilt — perfect gifts, every time.",
    items: [
      { emoji: "🌼", name: "Daisy Bouquet (6 stems)", price: "$10", size: "30 cm stems", colors: "White • Yellow" },
      { emoji: "🌹", name: "Rose Single Stem", price: "$4", size: "28 cm stem", colors: "Red • Pink • White" },
      { emoji: "🌷", name: "Tulip Trio", price: "$8", size: "26 cm stems", colors: "Pink • Purple • Yellow" },
      { emoji: "🌻", name: "Sunflower", price: "$5", size: "30 cm stem", colors: "Sunny yellow" },
      { emoji: "💐", name: "Mixed Bouquet (12 stems)", price: "$22", size: "30 cm", colors: "Choose your palette" },
    ],
  },
  {
    id: "wearables",
    title: "🧣 Wearables",
    desc: "Cozy and cute — wear your crochet everywhere.",
    items: [
      { emoji: "🧣", name: "Cozy Scarf", price: "$22", size: "150 cm long", colors: "Pink • Cream • Lilac" },
      { emoji: "🧢", name: "Pom-Pom Beanie", price: "$18", size: "Kids & Adult", colors: "Any 2 colors" },
      { emoji: "👜", name: "Mini Tote Bag", price: "$25", size: "25×25 cm", colors: "Pink • Cream" },
      { emoji: "🎀", name: "Hair Bow", price: "$5", size: "10 cm", colors: "Any pastel" },
      { emoji: "💗", name: "Heart Headband", price: "$9", size: "One size", colors: "Pink • Red • White" },
    ],
  },
  {
    id: "food",
    title: "🍓 Food Plushies",
    desc: "Snack-shaped softies — no calories, all cute.",
    items: [
      { emoji: "🍓", name: "Strawberry Plushie", price: "$12", size: "12 cm", colors: "Red • Pink" },
      { emoji: "🍩", name: "Donut", price: "$10", size: "14 cm", colors: "Pink frosting + sprinkles" },
      { emoji: "🍦", name: "Ice Cream Cone", price: "$13", size: "16 cm", colors: "Strawberry • Vanilla • Mint" },
      { emoji: "🥑", name: "Avocado Buddy", price: "$11", size: "12 cm", colors: "Green + brown" },
      { emoji: "🍰", name: "Slice of Cake", price: "$14", size: "13 cm", colors: "Pink • Cream" },
    ],
  },
  {
    id: "keychains",
    title: "🔑 Keychain Minis",
    desc: "Tiny crochet cuties to clip onto bags, keys & zippers.",
    items: [
      { emoji: "🌈", name: "Rainbow Keychain", price: "$6", size: "6 cm", colors: "Full rainbow" },
      { emoji: "⭐", name: "Star Charm", price: "$5", size: "5 cm", colors: "Gold • Pink • Lilac" },
      { emoji: "🍄", name: "Mini Mushroom", price: "$7", size: "6 cm", colors: "Red • White" },
      { emoji: "🐥", name: "Tiny Chick", price: "$7", size: "5 cm", colors: "Yellow" },
      { emoji: "🦋", name: "Butterfly Clip", price: "$6", size: "6 cm", colors: "Pink • Purple • Blue" },
      { emoji: "❤️", name: "Heart Pocket Hug", price: "$5", size: "5 cm", colors: "Red • Pink" },
    ],
  },
];

function ProductCard({ p }) {
  return (
    <div className="card flex flex-col text-center hover:-translate-y-2 transition-transform">
      <div className="text-6xl mb-2">{p.emoji}</div>
      <h3 className="font-display text-xl text-berry">{p.name}</h3>
      <p className="text-xs text-berry/60 mt-1">Size: {p.size}</p>
      <p className="text-xs text-berry/60">Colors: {p.colors}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-bubblegum font-extrabold text-xl">{p.price}</span>
        <button className="btn-pop text-xs py-2 px-3">Add 💖</button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <header className="card text-center">
        <h1 className="font-display text-5xl text-berry">🛍️ My Crochet Designs</h1>
        <p className="mt-3 text-lg text-berry/80">
          Browse every cutie I make — hand-stitched, one loop at a time 💕
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="px-4 py-2 rounded-full bg-cottoncandy hover:bg-bubblegum hover:text-white font-bold text-berry border-2 border-white shadow-md transition-all text-sm"
            >
              {c.title}
            </a>
          ))}
        </div>
      </header>

      {categories.map((cat) => (
        <section id={cat.id} key={cat.id} className="mt-12 scroll-mt-24">
          <div className="card bg-white/60 mb-6">
            <h2 className="font-display text-3xl text-bubblegum">{cat.title}</h2>
            <p className="text-berry/80 mt-1">{cat.desc}</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {cat.items.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>
        </section>
      ))}

      <div className="card mt-12 text-center bg-sunshine/60">
        <p className="font-display text-2xl text-berry">
          🌟 Don&apos;t see what you want? I do custom designs! 🌟
        </p>
        <p className="text-berry/80 mt-2">
          Send your idea on the{" "}
          <a href="/contact" className="underline font-bold">Contact page</a>{" "}
          — any animal, color, or theme. 💌
        </p>
      </div>
    </div>
  );
}
