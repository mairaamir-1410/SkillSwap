export default function WhySkillSwap() {
  const benefits = [
    {
      number: "01",
      title: "Learn from real people",
      description:
        "Gain practical knowledge by connecting with people who have real experience in the skills you want to learn.",
    },
    {
      number: "02",
      title: "Share what you know",
      description:
        "Turn your existing knowledge into something valuable by helping others learn and grow.",
    },
    {
      number: "03",
      title: "Learn at your own pace",
      description:
        "Discover skills and connect with people in a way that fits your goals, interests, and schedule.",
    },
    {
      number: "04",
      title: "Grow your network",
      description:
        "Meet people with different skills, experiences, and perspectives while building meaningful connections.",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">
            Why SkillSwap
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            More than learning. A community built to grow.
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
            SkillSwap brings people together to exchange knowledge,
            develop practical skills, and create meaningful connections.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-14 grid gap-0 border-t border-gray-200 md:grid-cols-2">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="group border-b border-gray-200 py-8 md:odd:border-r md:odd:pr-10 md:even:pl-10"
            >
              <div className="flex gap-6">

                {/* Number */}
                <span className="shrink-0 text-sm font-bold text-purple-600">
                  {benefit.number}
                </span>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 transition duration-300 group-hover:text-purple-600">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600">
                    {benefit.description}
                  </p>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}