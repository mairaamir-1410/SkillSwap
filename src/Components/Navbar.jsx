import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-extrabold text-gray-900"
        >
          Skill<span className="text-purple-600">Swap</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 rounded-full border border-gray-100 bg-gray-50 p-1.5 shadow-sm md:flex">
          <a
            href="#home"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-purple-600"
          >
            Home
          </a>

          <a
            href="#explore"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-purple-600"
          >
            Explore
          </a>

          <a
            href="#about"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-purple-600"
          >
            About
          </a>
        </div>

        {/* Desktop CTA */}
        <a
          href="#explore"
          className="hidden rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg md:block"
        >
          Start Skill Swapping →
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg p-2 text-2xl text-gray-700 transition hover:bg-gray-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <a
              href="#home"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 font-semibold text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
            >
              Home
            </a>

            <a
              href="#explore"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 font-semibold text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
            >
              Explore
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 font-semibold text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
            >
              About
            </a>

            <a
              href="#explore"
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-purple-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-purple-700"
            >
              Start Skill Swapping →
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}