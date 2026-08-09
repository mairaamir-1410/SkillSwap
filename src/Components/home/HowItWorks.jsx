export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      description:
        "Explore skills you want to learn and find opportunities to grow.",
    },
    {
      number: "02",
      title: "Connect",
      description:
        "Find people with the knowledge and experience you're looking for.",
    },
    {
      number: "03",
      title: "Exchange",
      description:
        "Share what you know while learning something valuable from others.",
    },
    {
      number: "04",
      title: "Grow",
      description:
        "Build new skills, meaningful connections, and confidence along the way.",
    },
  ];

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">
            How It Works
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Learning is better together
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
            SkillSwap makes it easy to discover new skills, connect
            with people, and exchange knowledge.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16">

          {/* Connecting Line */}
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-purple-100 lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative text-center"
              >

                {/* Step Number */}
                <div className="relative z-10 mx-auto flex size-16 items-center justify-center rounded-full border border-purple-200 bg-white text-sm font-bold text-purple-600 transition duration-300 group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-600">
                  {step.description}
                </p>

              </div>
            ))}

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-16 max-w-3xl border-t border-gray-100 pt-10 text-center">

          <p className="text-lg font-medium text-gray-700">
            Your skills have value. Someone out there is ready to
            learn from you.
          </p>

          <a
            href="#skills"
            className="mt-5 inline-flex items-center font-semibold text-purple-600 transition hover:text-purple-800"
          >
            Start exploring
            <span className="ml-2">→</span>
          </a>

        </div>

      </div>
    </section>
  );
}