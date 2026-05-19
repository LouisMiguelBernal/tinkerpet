import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Cheska's Crochet Corner",
  description: "Handmade crochet creations by Cheska — cute, colorful, cuddly!",
};

function Nav() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/info", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b-4 border-bubblegum">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl wobble">🧶</span>
          <span className="font-display text-2xl md:text-3xl font-extrabold text-berry">
            Cheska&apos;s Crochet Corner
          </span>
        </Link>
        <ul className="flex gap-2 md:gap-3 flex-wrap">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="px-4 py-2 rounded-full bg-cottoncandy hover:bg-bubblegum hover:text-white font-bold text-berry border-2 border-white shadow-md transition-all"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="mt-16 bg-berry text-white">
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="font-display text-2xl">🌸 Made with love by Cheska 🌸</p>
        <p className="text-sm opacity-80 mt-2">
          © {new Date().getFullYear()} Cheska&apos;s Crochet Corner — Every stitch a smile!
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-display min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
