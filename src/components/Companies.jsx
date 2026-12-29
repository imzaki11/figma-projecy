
const companies = [
  "amazon",
  "dribbble",
  "HubSpot",
  "Notion",
  "NETFLIX",
  "ZOOM",
];

function Companies() {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-6 py-12">

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">

        {companies.map((company) => (
          <div
            key={company}
            className="flex justify-center items-center"
          >
            <span className="text-xl md:text-2xl font-bold text-gray-500 grayscale hover:grayscale-0 hover:text-black transition">
              {company}
            </span>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Companies;
