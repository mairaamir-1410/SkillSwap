export default function CTA() {
  return (
    <section className="bg-white px-6 py-20 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-purple-600 px-8 py-14 text-center md:px-16">

          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Ready to start learning?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-purple-100">
            Explore skills you want to learn or share the skills you already know.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#explore"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-purple-600 transition hover:bg-gray-100"
            >
              Explore Skills →
            </a>

            <a
              href="#share"
              className="rounded-full border border-white px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-purple-600"
            >
              Share Your Skill
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}