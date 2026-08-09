import aboutImage from "../assets/About.png";

export default function About() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-12 lg:gap-20">
          {/* Image - Left Side */}
          <div className="order-1 flex w-full justify-start">
            <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[#f7f6ff] p-4 shadow-xl ring-1 ring-purple-100 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
              <img
                src={aboutImage}
                alt="People exchanging skills through SkillSwap"
                className="block h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Content - Right Side */}
          <div className="order-2 text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              About SkillSwap
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              Swap Skills.
              <span className="block text-purple-600">Level Up.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg md:mx-0">
              Trade your expertise for the skills you want to learn. SkillSwap
              makes it easier to discover skills, share knowledge, and connect
              through learning.
            </p>

            {/* Features */}
            <div className="mx-auto mt-8 max-w-xl space-y-5 md:mx-0">
              {/* Feature 01 */}
              <div className="flex items-start gap-4 text-left">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-sm font-bold text-purple-600">
                  01
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Learn from others
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Discover skills and learn from people who have knowledge
                    you want to develop.
                  </p>
                </div>
              </div>

              {/* Feature 02 */}
              <div className="flex items-start gap-4 text-left">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-sm font-bold text-green-600">
                  02
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Share what you know
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Share your skills and knowledge with people who want to
                    learn.
                  </p>
                </div>
              </div>

              {/* Feature 03 */}
              <div className="flex items-start gap-4 text-left">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-600">
                  03
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">Grow together</h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Learn, share, and improve your skills through meaningful
                    exchanges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}