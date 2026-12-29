const gray = "bg-[#F3F3F3]";
const lime = "bg-[#B9FF66]";
const dark = "bg-[#191A23]";

const services = [
  { lines: ["Search engine", "optimization"], card: gray, label: lime, img: "/img1.png" },
  { lines: ["Pay-per-click", "advertising"], card: lime, label: "bg-white", img: "/img2.png" },
  { lines: ["Social Media", "Marketing"], card: dark, label: "bg-white", img: "/img3.png" },
  { lines: ["Email", "Marketing"], card: gray, label: lime, img: "/img4.png" },
  { lines: ["Content", "Creation"], card: lime, label: "bg-[#F3F3F3]", img: "/img5.png" },
  { lines: ["Analytics and", "Tracking"], card: dark, label: lime, img: "/img6.png" },
];
const cases = [
  "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
];

function Heading({ title, text }) {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
      <h2 className="text-4xl font-medium bg-[#B9FF66] px-2 rounded-md">{title}</h2>
      <p className="max-w-[580px] text-lg">{text}</p>
    </div>
  );
}

function Services() {
  return (
    <section className="max-w-[1240px] mx-auto px-6 py-16 text-black">
      <Heading
        title="Services"
        text="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
      />

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {services.map(({ lines, card, label, img }) => (
          <article
            key={img}
            className={`${card} flex min-h-[310px] justify-between gap-4 rounded-[45px] border border-b-[6px] border-[#191A23] p-8 md:p-12`}
          >
            <div className="flex flex-col items-start justify-between gap-8">
              <h3 className="text-2xl font-medium text-black md:text-3xl">
                {lines.map((line) => (
                  <span key={line} className={`${label} block w-fit rounded-md px-2`}>{line}</span>
                ))}
              </h3>
              <a href="#contact" className="flex items-center gap-4 text-xl">
                <span className={`grid h-10 w-10 place-items-center rounded-full ${card === dark ? "bg-white text-black" : "bg-[#191A23] text-[#B9FF66]"}`}>↗</span>
                <span className={card === dark ? "text-white" : "text-black"}>Learn more</span>
              </a>
            </div>

            {/* Booska sawirka: hadhow ku beddel <img> */}
          <img src={img} alt="" className="h-[170px] w-[45%] max-w-[210px] self-center object-contain" />
          </article>
        ))}
      </div>
<div className="relative mt-24 rounded-[45px] bg-[#F3F3F3] p-8 md:p-14">
  <div className="max-w-[500px]">
    <h3 className="text-3xl font-medium">Let’s make things happen</h3>
    <p className="my-7 text-lg">
      Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
    </p>
    <a href="#contact" className="inline-block rounded-2xl bg-[#191A23] px-9 py-5 text-lg text-white hover:opacity-80">
      Get your free proposal
    </a>
  </div>

  {/* Sawirka CTA */}
  <img
    src="/img7.png"
    alt=""
    className="absolute -top-8 right-16 hidden h-[394px] w-[360px] object-contain lg:block"
  />
</div>
      <div id="use-cases" className="mt-32">
        <Heading
          title="Case Studies"
          text="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
        />
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/70 rounded-[45px] bg-[#191A23] px-6 py-10 text-white md:grid-cols-3 md:divide-x md:divide-y-0 md:py-16">
          {cases.map((text) => (
            <div key={text} className="px-8 py-8 md:py-0">
              <p className="text-lg">{text}</p>
              <a href="#contact" className="mt-5 inline-block text-xl text-[#B9FF66]">Learn more ↗</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;