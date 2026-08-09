export default function Features() {
  const features = [
    {
      number: "01",
      title: "Learn From Others",
      description:
        "Discover people who have the skills you want to learn and gain practical knowledge from them.",
      icon: "🎓",
    },
    {
      number: "02",
      title: "Share Your Skills",
      description:
        "Share your knowledge and experience with others while helping them achieve their learning goals.",
      icon: "💡",
    },
    {
      number: "03",
      title: "Find Your Match",
      description:
        "Find the right people based on the skills you want to learn and the skills you can offer.",
      icon: "🤝",
    },
    {
      number: "04",
      title: "Build Connections",
      description:
        "Connect with like-minded people and build meaningful relationships through skill exchange.",
      icon: "🌐",
    },
    {
      number: "05",
      title: "Learn at Your Pace",
      description:
        "Choose what you want to learn and grow at a comfortable pace that works for you.",
      icon: "🚀",
    },
    {
      number: "06",
      title: "Grow Together",
      description:
        "Keep learning, teaching, and improving while becoming part of a supportive community.",
      icon: "🌱",
    },
  ];

  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
            Why SkillSwap
          </p>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            Everything you need to
            <span className="block text-purple-600">
              learn and grow.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
            SkillSwap makes it simple to discover skills, share your
            knowledge, and connect with people who want to grow with you.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-3xl border border-gray-100 bg-gray-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:bg-white hover:shadow-xl"
            >
              {/* Icon + Number */}
              <div className="flex items-center justify-between">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-purple-100 text-2xl transition duration-300 group-hover:bg-purple-600">
                  <span className="group-hover:scale-110 transition">
                    {feature.icon}
                  </span>
                </div>

                <span className="text-sm font-bold text-gray-300">
                  {feature.number}
                </span>
              </div>

              {/* Content */}
              <h3 className="mt-7 text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {feature.description}
              </p>

              {/* Arrow */}
              <div className="mt-6 font-semibold text-purple-600 transition duration-300 group-hover:translate-x-2">
                Learn more →
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}