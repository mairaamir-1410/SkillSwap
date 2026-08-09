export default function SkillSearch({ searchTerm, setSearchTerm }) {
  const trendingSkills = [
    "React",
    "Python",
    "UI/UX Design",
    "SEO",
    "Digital Marketing",
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    document
      .getElementById("skills")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTrendingClick = (skill) => {
    setSearchTerm(skill);

    setTimeout(() => {
      document
        .getElementById("skills")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section className="bg-purple-50 py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
          Find Your Next Skill
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          What do you want to master next?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
          Search for a skill you want to learn and discover people who can help
          you get started.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-lg shadow-purple-100 sm:flex-row"
        >
          <div className="flex min-w-0 flex-1 items-center rounded-xl border border-gray-200 px-4">
            <svg
              className="mr-3 h-5 w-5 shrink-0 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search for a skill..."
              className="w-full min-w-0 bg-transparent py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              aria-label="Search for a skill"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition duration-300 hover:bg-purple-700 sm:w-auto"
          >
            Search
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-sm font-medium text-gray-500">
            Trending:
          </span>

          {trendingSkills.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleTrendingClick(skill)}
              className="rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition duration-300 hover:border-purple-400 hover:text-purple-600"
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}