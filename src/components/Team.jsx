 // ===== SAWIRRADA: halkan ka beddel. Faylashu waxay ku jiraan public/ =====
const team = [
  {
    name: "John Smith",
    role: "CEO and Founder",
    image: "/team1.png",
    bio: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
  },
  {
    name: "Jane Doe",
    role: "Director of Operations",
    image: "/team2.png",
    bio: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
  },
  {
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    image: "/team3.png",
    bio: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
  },
  {
    name: "Emily Johnson",
    role: "PPC Manager",
    image: "/team4.png",
    bio: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
  },
  {
    name: "Brian Williams",
    role: "Social Media Specialist",
    image: "/team5.png",
    bio: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
  },
  {
    name: "Sarah Kim",
    role: "Content Creator",
    image: "/team6.png",
    bio: "2+ years of experience in writing and editing\nSkilled in creating compelling, SEO-optimized content for various industries",
  },
];

export default function Team() {
  return (
    <section className="mx-auto max-w-[1288px] px-6 py-16 text-black">
      <div className="mb-20 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
        <h2 className="rounded-md bg-[#B9FF66] px-2 text-[40px] font-medium leading-tight">Team</h2>
        <p className="max-w-[473px] text-lg leading-[23px]">
          Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {team.map(({ name, role, image, bio }) => (
          <article
            key={name}
            className="relative rounded-[45px] border border-b-[6px] border-[#191A23] bg-white px-[35px] py-10"
          >
            <a
              href="#"
              aria-label={`${name} LinkedIn`}
              className="absolute right-[35px] top-10 grid h-[34px] w-[34px] place-items-center rounded-full bg-black text-lg font-bold text-[#B9FF66]"
            >
              in
            </a>

            <div className="flex items-end gap-5">
              <img src={image} alt={name} className="h-[103px] w-[103px] shrink-0 object-contain" />
              <div>
                <h3 className="text-xl font-medium">{name}</h3>
                <p className="text-lg leading-[23px]">{role}</p>
              </div>
            </div>

            <p className="mt-7 whitespace-pre-line border-t border-black pt-7 text-lg leading-[23px]">
              {bio}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <button className="w-full rounded-2xl bg-[#191A23] px-[75px] py-5 text-xl text-white hover:opacity-80 md:w-auto">
          See all team
        </button>
      </div>
    </section>
  );
}