import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-linear-to-br from-gray-950 via-purple-950 to-gray-950 text-white"
    >
      {/* Decorative Background Circle */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-12 lg:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="inline-block text-2xl font-extrabold tracking-tight"
            >
              Skill<span className="text-purple-400">Swap</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Learn something new. Share what you know. Connect with people and
              grow together through skill exchange.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-sm font-bold text-gray-300 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-600 hover:text-white"
              >
                f
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-sm font-bold text-gray-300 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-600 hover:text-white"
              >
                in
              </a>

              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-sm font-bold text-gray-300 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-600 hover:text-white"
              >
                X
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-bold text-white">Platform</h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="#explore"
                  className="transition hover:text-purple-300"
                >
                  Explore Skills
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  className="transition hover:text-purple-300"
                >
                  Popular Skills
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  className="transition hover:text-purple-300"
                >
                  How It Works
                </a>
              </li>

              <li>
                <a
                  href="#share"
                  className="transition hover:text-purple-300"
                >
                  Share Your Skill
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-white">Company</h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>
                <a href="#about" className="transition hover:text-purple-300">
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#community"
                  className="transition hover:text-purple-300"
                >
                  Community
                </a>
              </li>

              <li>
                <a href="#faq" className="transition hover:text-purple-300">
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:text-purple-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-white">Stay Connected</h3>

            <p className="mt-5 text-sm leading-6 text-gray-400">
              Get updates about new skills, learning opportunities, and
              SkillSwap news.
            </p>

            {!subscribed ? (
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/10 p-2 sm:flex-row sm:rounded-full"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email"
                  required
                  className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-gray-500 sm:rounded-full"
                />

                <button
                  type="submit"
                  className="rounded-xl bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-purple-500 sm:rounded-full"
                >
                  Join
                </button>
              </form>
            ) : (
              <p className="mt-5 rounded-xl border border-green-400/20 bg-green-400/10 px-4 py-3 text-sm text-green-300">
                Thanks for joining SkillSwap!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 md:flex-row md:text-left">
            <p>© 2026 SkillSwap. All rights reserved.</p>

            <div className="flex gap-6">
              <a href="#" className="transition hover:text-white">
                Privacy
              </a>

              <a href="#" className="transition hover:text-white">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}