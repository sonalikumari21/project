import Link from "next/link";

export default function Navbar() {
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-bold tracking-wide text-white">
          Sonali Kumari<span className="text-purple-500">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([name, url]) => (
            <a
              key={name}
              href={url}
              className="text-sm text-gray-300 transition hover:text-purple-400"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full border border-purple-500 px-4 py-2 text-sm text-white transition hover:bg-purple-600"
        >
          Hire Me
        </a>
      </div>

      <div className="flex justify-center gap-5 overflow-x-auto px-4 pb-3 md:hidden">
        {links.map(([name, url]) => (
          <a key={name} href={url} className="shrink-0 text-xs text-gray-300">
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}