 import { useState } from "react";

const links = [
  ["About us", "#about"],
  ["Services", "#services"],
  ["Use Cases", "#cases"],
  ["Pricing", "#pricing"],
  ["Blog", "#blog"],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="w-full bg-white">
      <div className="max-w-[1240px] mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <a href="#about" className="flex items-center gap-2">
          <span className="text-4xl font-bold text-black">✦</span>
          <span className="text-3xl font-semibold text-black">Positivus</span>
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="md:hidden text-3xl text-black"
        >
          {open ? "✕" : "☰"}
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-5 md:flex md:w-auto md:flex-row md:items-center md:gap-9`}
        >
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={close} className="text-base text-black hover:text-lime-500">
              {name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={close}
            className="w-fit border border-black rounded-xl px-7 py-4 text-base text-black hover:bg-black hover:text-white transition"
          >
            Request a quote
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;