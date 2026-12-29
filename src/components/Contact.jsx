 import { useState } from "react";

const input =
  "mt-2 w-full rounded-2xl border border-black bg-white px-8 py-4 text-lg placeholder:text-gray-400";

const star =
  "absolute [clip-path:polygon(50%_0,65%_35%,100%_50%,65%_65%,50%_100%,35%_65%,0_50%,35%_35%)]";

export default function Contact() {
  const [type, setType] = useState("Say Hi");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Weli meel loo ma diro: halkan ku xir backend ama Formspree
  };

  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-6 py-16 text-black">
      <div className="mb-16 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
        <h2 className="rounded-md bg-[#B9FF66] px-2 text-4xl font-medium">Contact Us</h2>
        <p className="max-w-[330px] text-lg">
          Connect with Us: Let's Discuss Your Digital Marketing Needs
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[45px] bg-[#F3F3F3] px-6 py-14 md:px-24">
        <form onSubmit={handleSubmit} className="max-w-[556px] space-y-7">
          <div className="flex gap-8 text-lg">
            {["Say Hi", "Get a Quote"].map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="type"
                  checked={type === option}
                  onChange={() => setType(option)}
                  className="h-7 w-7 appearance-none rounded-full border border-black bg-white checked:bg-[#B9FF66] checked:shadow-[inset_0_0_0_5px_white]"
                />
                {option}
              </label>
            ))}
          </div>

          <label className="block">
            Name
            <input type="text" name="name" placeholder="Name" className={input} />
          </label>

          <label className="block">
            Email*
            <input type="email" name="email" placeholder="Email" required className={input} />
          </label>

          <label className="block">
            Message*
            <textarea name="message" placeholder="Message" required rows="5" className={`${input} resize-none`} />
          </label>

          <button type="submit" className="w-full rounded-2xl bg-[#191A23] py-5 text-xl text-white hover:opacity-80">
            Send Message
          </button>
        </form>

        {/* Sawirka midig */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[360px] xl:block">
          <img
            src="/img8.png"
            alt=""
            className="absolute -right-[325px] top-[60px] w-[650px] max-w-none mix-blend-multiply"
          />
          <div className={`${star} right-[66px] top-[217px] h-[242px] w-[242px] bg-[#191A23]`} />
          <div className={`${star} right-[218px] top-[470px] h-[134px] w-[134px] bg-[#B9FF66]`} />
        </div>
      </div>
    </section>
  );
}