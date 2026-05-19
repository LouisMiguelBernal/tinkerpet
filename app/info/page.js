export const metadata = { title: "About • Cheska's Crochet" };

export default function InfoPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <header className="card text-center">
        <div className="text-7xl float">🧶</div>
        <h1 className="font-display text-5xl text-berry mt-2">About Cheska&apos;s Crochet</h1>
        <p className="mt-2 text-lg text-berry/80">
          Handmade designs, made with love — one stitch at a time 💖
        </p>
      </header>

      <section className="card">
        <h2 className="font-display text-3xl text-bubblegum">🌸 My Story</h2>
        <p className="mt-3 text-lg leading-relaxed">
          I learned to crochet from my grandma. At first my stitches were SUPER
          wobbly 😅 but I practiced every single day. Now I design and make
          bears, bunnies, flowers, scarves, food plushies and tiny unicorns! 🦄
          Every design starts as a little doodle in my notebook before it
          becomes a real cuddly friend.
        </p>
      </section>

      <section className="card bg-mint/40">
        <h2 className="font-display text-3xl text-berry">🧶 The Designs I Make</h2>
        <div className="grid sm:grid-cols-2 gap-3 mt-3 text-lg">
          <div className="bg-white/70 rounded-2xl p-4">🧸 <strong>Amigurumi animals</strong> — bears, bunnies, cats, frogs</div>
          <div className="bg-white/70 rounded-2xl p-4">🌸 <strong>Flowers</strong> — bouquets, single stems, roses</div>
          <div className="bg-white/70 rounded-2xl p-4">🧣 <strong>Wearables</strong> — scarves, beanies, hair bows</div>
          <div className="bg-white/70 rounded-2xl p-4">🍓 <strong>Food plushies</strong> — donuts, ice cream, strawberries</div>
          <div className="bg-white/70 rounded-2xl p-4">🔑 <strong>Keychain minis</strong> — tiny clip-on cuties</div>
          <div className="bg-white/70 rounded-2xl p-4">🎀 <strong>Custom orders</strong> — your idea, my hook!</div>
        </div>
      </section>

      <section className="card">
        <h2 className="font-display text-3xl text-bubblegum">🧵 How Each Design Is Made</h2>
        <ol className="mt-3 space-y-2 text-lg list-decimal list-inside">
          <li>Sketch the design in my notebook 📓</li>
          <li>Pick the softest yarn in the prettiest colors 🌈</li>
          <li>Crochet stitch by stitch — sometimes for hours! 🪡</li>
          <li>Stuff with fluffy hypoallergenic filling ☁️</li>
          <li>Embroider eyes, smile, and little details ✨</li>
          <li>Give it a name + a big hug before shipping 🤗</li>
        </ol>
      </section>

      <section className="card bg-cottoncandy/40">
        <h2 className="font-display text-3xl text-berry">🧶 Materials I Use</h2>
        <ul className="mt-3 space-y-2 text-lg">
          <li>💕 Premium plush &amp; cotton yarn (super soft, baby-safe)</li>
          <li>☁️ Hypoallergenic polyester stuffing</li>
          <li>🔒 Safety eyes or hand-embroidered features</li>
          <li>🎨 Non-toxic, washable materials only</li>
        </ul>
      </section>

      <section className="card bg-sunshine/60 text-center">
        <h2 className="font-display text-3xl text-berry">🌟 Fun Facts</h2>
        <div className="grid sm:grid-cols-2 gap-3 mt-4 text-left">
          <div className="bg-white/70 rounded-2xl p-4">🎨 Favorite color: <strong>PINK</strong> (duh!)</div>
          <div className="bg-white/70 rounded-2xl p-4">🧶 Yarn stash: 50+ colors and counting</div>
          <div className="bg-white/70 rounded-2xl p-4">🐶 Studio buddy: my fluffy dog Mochi</div>
          <div className="bg-white/70 rounded-2xl p-4">⏱️ Avg. design time: 4–8 hours each</div>
        </div>
      </section>
    </div>
  );
}
