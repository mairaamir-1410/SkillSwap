import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl border border-[#d9cdfa] bg-white/70 p-6 shadow-[0_20px_80px_rgba(124,92,255,0.15)] backdrop-blur md:grid-cols-2 md:p-10">
      {/* Left Side */}
      <div>
        <div className="mb-5 inline-flex items-center rounded-full bg-[#efe7ff] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-600">
          Live skill sessions today
        </div>

        <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-[#1f1b2e] md:text-6xl">
          Share what you know,{" "}
          <span className="text-purple-600">learn what you love.</span>
        </h1>

        <p className="mt-5 max-w-lg text-base leading-7 text-gray-600 md:text-lg">
          Join a global learning community where your skills become someone else breakthrough.
          Swap knowledge, grow your craft, and discover new passions.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/40 transition hover:scale-[1.02]">
            Explore skills
          </button>
          <button className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-[#1f1b2e] transition hover:bg-gray-50">
            Share your skill
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div className="relative flex h:[560px] items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-[#faf7ff] to-[#efe8ff] p-6 md:h:[680px]">
        {/* subtle dot field */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#9333ea_1px,transparent_1px)] bg[size:18px_18px]" />

        <svg
          className="relative z-10 h-full w-full max-w:[760px]"
          viewBox="0 0 1100 820"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* purple glow centered on purple-600 */}
            <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ddd2ff" />
              <stop offset="50%" stopColor="#9333ea" /> {/* purple-600 */}
              <stop offset="100%" stopColor="#6b21e5" /> {/* purple-700 */}
            </radialGradient>
            <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
              <feOffset dx="0" dy="10" result="off" />
              <feColorMatrix
                in="off"
                type="matrix"
                values="0 0 0 0 0.45 0 0 0 0 0.35 0 0 0 0 0.95 0 0 0 0.30 0"
              />
              <feBlend in="SourceGraphic" />
            </filter>
          </defs>

          {/* orbit 1 – light purple around purple-600 */}
          <motion.ellipse
            cx="550"
            cy="410"
            rx="380"
            ry="235"
            stroke="#e9d5ff" // purple-200-ish
            strokeWidth="10"
            opacity="0.95"
            filter="url(#softShadow)"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "550px 410px" }}
          />

          {/* orbit 2 – mid purple */}
          <motion.ellipse
            cx="550"
            cy="410"
            rx="380"
            ry="235"
            stroke="#c4b5fd" // purple-300-ish
            strokeWidth="10"
            opacity="0.9"
            transform="rotate(58 550 410)"
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "550px 410px" }}
          />

          {/* orbit 3 – main purple (close to purple-600) */}
          <motion.ellipse
            cx="550"
            cy="410"
            rx="280"
            ry="175"
            stroke="#9333ea" // purple-600
            strokeWidth="10"
            opacity="1"
            transform="rotate(-32 550 410)"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "550px 410px" }}
          />

          {/* moving inner circle */}
          <motion.circle
            cx="550"
            cy="410"
            r="76"
            fill="url(#orbGlow)"
            filter="url(#softShadow)"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "550px 410px" }}
          />
          <motion.circle
            cx="550"
            cy="410"
            r="36"
            fill="#9333ea"
            opacity="0.95"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* dots – all variants around purple-600 */}
          <circle cx="345" cy="245" r="4" fill="#9333ea" />
          <circle cx="615" cy="235" r="3" fill="#c4b5fd" />
          <circle cx="640" cy="465" r="4" fill="#6b21e5" />
          <circle cx="330" cy="470" r="3" fill="#e9d5ff" />
          <circle cx="535" cy="195" r="2.5" fill="#9333ea" />
          <circle cx="395" cy="510" r="2.5" fill="#c4b5fd" />
          <circle cx="720" cy="300" r="2.5" fill="#e9d5ff" />
          <circle cx="760" cy="520" r="2.5" fill="#9333ea" />
          <circle cx="460" cy="610" r="2.5" fill="#6b21e5" />
          <circle cx="675" cy="180" r="2.5" fill="#c4b5fd" />
        </svg>

        {/* Labels */}
        <div className="absolute left-4 top-8 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-md">
          Creative Design
        </div>
        <div className="absolute right-4 top-14 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-md">
          Web Development
        </div>
        <div className="absolute bottom-8 right-6 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-md">
          UI / UX
        </div>
      </div>
    </div>
  );
}