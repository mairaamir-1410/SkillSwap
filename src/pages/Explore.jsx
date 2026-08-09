export default function Explore() {
  return (
    <section className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
            Explore Skills
          </p>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Find a skill you want to learn.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Explore different skills and discover something new to learn.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Web Development
            </h2>

            <p className="mt-2 text-gray-600">
              Learn how to build websites and web applications.
            </p>

            <button className="mt-6 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700">
              View Skill
            </button>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Graphic Design
            </h2>

            <p className="mt-2 text-gray-600">
              Learn the fundamentals of visual and graphic design.
            </p>

            <button className="mt-6 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700">
              View Skill
            </button>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Digital Marketing
            </h2>

            <p className="mt-2 text-gray-600">
              Explore different areas of digital marketing.
            </p>

            <button className="mt-6 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700">
              View Skill
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}