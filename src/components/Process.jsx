import { useState } from "react";

const steps = [
  ["Consultation", "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."],
  ["Research and Strategy Development", "We research your market and competitors, then build a strategy."],
  ["Implementation", "We put the strategy into action across the chosen channels."],
  ["Monitoring and Optimization", "We track campaign performance and make adjustments."],
  ["Reporting and Communication", "We send regular reports and keep you updated."],
  ["Continual Improvement", "We keep testing and improving your results."],
];

export default function Process() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-16 text-black">
      <div className="mb-16 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
        <h2 className="rounded-md bg-[#B9FF66] px-2 text-4xl font-medium">
          Our Working Process
        </h2>
        <p className="max-w-[300px] text-lg">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      <div className="space-y-8">
        {steps.map(([title, body], i) => (
          <div
            key={title}
            className={`rounded-[45px] border border-b-[6px] border-[#191A23] px-8 py-10 md:px-14 ${
              open === i ? "bg-[#B9FF66]" : "bg-[#F3F3F3]"
            }`}
          >
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="flex w-full items-center gap-6 text-left"
            >
              <span className="text-4xl font-medium md:text-6xl">0{i + 1}</span>
              <span className="flex-1 text-xl font-medium md:text-3xl">{title}</span>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#191A23] bg-[#F3F3F3] text-4xl">
                {open === i ? "−" : "+"}
              </span>
            </button>

            {open === i && (
              <p className="mt-8 border-t border-[#191A23] pt-8 text-lg">{body}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}