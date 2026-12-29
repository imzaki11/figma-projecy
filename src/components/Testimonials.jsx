import { useState } from "react";

const quote =
  "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.";

const testimonials = Array.from({ length: 5 }, () => ({
  quote,
  name: "John Smith",
  role: "Marketing Director at XYZ Corp",
}));

// Nuqul bilowga iyo dhammaadka, si dhinacyada had iyo jeer card uga muuqdo
const slides = [testimonials.at(-1), ...testimonials, testimonials[0]];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const last = testimonials.length - 1;

  return (
    <section className="mx-auto max-w-[1288px] px-6 py-16">
      <div className="mb-16 flex flex-col items-start gap-4 text-black md:flex-row md:items-center md:gap-10">
        <h2 className="rounded-md bg-[#B9FF66] px-2 text-4xl font-medium">Testimonials</h2>
        <p className="max-w-[473px] text-lg">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
        </p>
      </div>

      <div className="overflow-hidden rounded-[45px] bg-[#191A23] pb-14 pt-[84px] text-white">
        <div
          className="flex transition-transform duration-500 [--w:90%] md:[--w:656px]"
          style={{ transform: `translateX(calc(50% - var(--w) * ${active + 1.5}))` }}
        >
          {slides.map((t, i) => (
            <figure key={i} className="w-[var(--w)] shrink-0 px-2 md:px-[25px]">
              <blockquote className="relative rounded-[45px] border border-[#B9FF66] px-7 py-12 text-lg leading-[23px] md:px-[51px]">
                "{t.quote}"
                <span className="absolute -bottom-[19px] left-[63px] h-[37px] w-[37px] rotate-45 border-b border-r border-[#B9FF66] bg-[#191A23]" />
              </blockquote>
              <figcaption className="mt-12 pl-20">
                <p className="text-xl font-medium text-[#B9FF66]">{t.name}</p>
                <p className="text-lg leading-[23px]">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mx-auto mt-[120px] flex max-w-[614px] items-center justify-between px-6 text-4xl">
          <button onClick={() => setActive(active - 1)} disabled={active === 0} aria-label="Previous" className="disabled:opacity-30">
            ←
          </button>
          <div className="flex gap-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`rotate-45 text-xl leading-none ${i === active ? "text-[#B9FF66]" : "text-white"}`}
              >
                ✦
              </button>
            ))}
          </div>
          <button onClick={() => setActive(active + 1)} disabled={active === last} aria-label="Next" className="disabled:opacity-30">
            →
          </button>
        </div>
      </div>
    </section>
  );
}