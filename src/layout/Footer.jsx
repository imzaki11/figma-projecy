 import { FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";

const links = [
  ["About us", "#about-us"],
  ["Services", "#services"],
  ["Use Cases", "#use-cases"],
  ["Pricing", "#pricing"],
  ["Blog", "#blog"],
];

const socials = [
  ["LinkedIn", FaLinkedin],
  ["Facebook", FaFacebook],
  ["Twitter", FaTwitter],
];

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1240px] rounded-t-[45px] bg-[#191A23] px-6 pb-12 pt-14 text-lg text-white md:px-14">
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
        <a href="#" className="flex items-center gap-2 text-3xl font-medium">
          <span className="rotate-45">✦</span> Positivus
        </a>

        <nav className="flex flex-wrap justify-center gap-10">
          {links.map(([name, href]) => (
            <a key={name} href={href} className="underline hover:text-[#B9FF66]">
              {name}
            </a>
          ))}
        </nav>

        <div className="flex gap-5">
          {socials.map(([name, Icon]) => (
            <a key={name} href="#" aria-label={name} className="hover:text-[#B9FF66]">
              <Icon className="h-[30px] w-[30px]" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
        <address className="space-y-5 not-italic">
          <p className="w-fit rounded-md bg-[#B9FF66] px-2 text-xl font-medium text-black">
            Contact us:
          </p>
          <p>Email: info@positivus.com</p>
          <p>Phone: +252 61 4619693</p>
          <p>
            Address: 2341 Main St
            <br />
            Muqdisho, Somalia
          </p>
        </address>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-5 rounded-2xl bg-[#292A32] p-10 sm:flex-row lg:w-[634px]"
        >
          <input
            type="email"
            required
            placeholder="Email"
            aria-label="Email"
            className="min-w-0 flex-1 rounded-2xl border border-white bg-transparent px-8 py-5 placeholder:text-white"
          />
          <button className="rounded-2xl bg-[#B9FF66] px-8 py-5 text-xl text-black hover:opacity-80">
            Subscribe to news
          </button>
        </form>
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-white pt-12 sm:flex-row sm:gap-10">
        <p>© 2026 Positivus. All Rights Reserved.</p>
        <a href="#" className="underline">Privacy Policy</a>
      </div>
    </footer>
  );
}