import { useState } from "react";

const skills = [
  {
    name: "React",
    category: "Web Development",
    description: "Build modern and interactive user interfaces.",
    color: "from-cyan-500 to-blue-600",
    icon: "⚛",
  },
  {
    name: "Python",
    category: "Programming",
    description: "Learn programming, automation, and data analysis.",
    color: "from-yellow-400 to-blue-600",
    icon: "🐍",
  },
  {
    name: "UI/UX Design",
    category: "Design",
    description: "Create beautiful and user-friendly digital products.",
    color: "from-pink-500 to-purple-600",
    icon: "🎨",
  },
  {
    name: "SEO",
    category: "Marketing",
    description: "Improve website visibility and reach more people.",
    color: "from-green-400 to-emerald-600",
    icon: "📈",
  },
  {
    name: "Digital Marketing",
    category: "Marketing",
    description: "Grow brands through digital campaigns and strategy.",
    color: "from-orange-400 to-red-600",
    icon: "🚀",
  },
  {
    name: "Graphic Design",
    category: "Creative",
    description: "Design engaging visuals for brands and businesses.",
    color: "from-indigo-400 to-purple-700",
    icon: "✨",
  },
  {
    name: "JavaScript",
    category: "Web Development",
    description: "Create dynamic and interactive web experiences.",
    color: "from-yellow-400 to-orange-500",
    icon: "JS",
  },
  {
    name: "Photography",
    category: "Creative",
    description: "Learn composition, lighting, and visual storytelling.",
    color: "from-gray-600 to-gray-900",
    icon: "📷",
  },
  {
    name: "Content Writing",
    category: "Communication",
    description: "Write clear, engaging, and valuable content.",
    color: "from-teal-400 to-cyan-600",
    icon: "✍",
  },
  {
    name: "TypeScript",
    category: "Web Development",
    description: "Build reliable applications with typed JavaScript.",
    color: "from-blue-500 to-indigo-700",
    icon: "TS",
  },
  {
    name: "Node.js",
    category: "Backend Development",
    description: "Create fast and scalable server-side applications.",
    color: "from-green-500 to-green-800",
    icon: "⬢",
  },
  {
    name: "Figma",
    category: "UI/UX Design",
    description: "Design, prototype, and collaborate on digital products.",
    color: "from-pink-500 to-orange-500",
    icon: "✦",
  },
  {
    name: "Video Editing",
    category: "Creative",
    description: "Create engaging videos for digital platforms.",
    color: "from-red-500 to-purple-700",
    icon: "🎬",
  },
  {
    name: "Public Speaking",
    category: "Communication",
    description: "Build confidence and communicate ideas effectively.",
    color: "from-blue-400 to-cyan-600",
    icon: "🎤",
  },
  {
    name: "Microsoft Excel",
    category: "Productivity",
    description: "Organize data and create useful reports.",
    color: "from-green-500 to-teal-700",
    icon: "📊",
  },
  {
    name: "Cybersecurity",
    category: "Technology",
    description: "Learn how to protect systems and digital identities.",
    color: "from-gray-700 to-gray-950",
    icon: "🔐",
  },
  {
    name: "Data Science",
    category: "Programming",
    description: "Discover insights from data using analysis.",
    color: "from-indigo-500 to-blue-800",
    icon: "📉",
  },
  {
    name: "French",
    category: "Languages",
    description: "Learn useful French vocabulary and conversation.",
    color: "from-blue-600 to-red-600",
    icon: "🇫🇷",
  },
  {
    name: "Cooking",
    category: "Lifestyle",
    description: "Learn recipes and useful cooking techniques.",
    color: "from-orange-400 to-red-600",
    icon: "🍳",
  },
  {
    name: "Personal Finance",
    category: "Business",
    description: "Improve budgeting, saving, and money management.",
    color: "from-emerald-500 to-green-800",
    icon: "💰",
  },
  {
    name: "Mobile App Development",
    category: "Development",
    description: "Build interactive applications for mobile devices.",
    color: "from-purple-500 to-indigo-700",
    icon: "📱",
  },
];

export default function PopularSkills({
  searchTerm = "",
  setSearchTerm,
}) {
  const [showAll, setShowAll] = useState(false);

  const filteredSkills = skills.filter((skill) => {
    const searchableText = `
      ${skill.name}
      ${skill.category}
      ${skill.description}
    `.toLowerCase();

    return searchableText.includes(searchTerm.toLowerCase().trim());
  });

  const visibleSkills = showAll
    ? filteredSkills
    : filteredSkills.slice(0, 6);

  const handleExploreAll = () => {
    setSearchTerm("");
    setShowAll(true);
  };

  const handleShowLess = () => {
    setShowAll(false);
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Popular Skills
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Learn something valuable
            </h2>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600">
              Explore popular skills and find the right person to learn from.
            </p>
          </div>

          {/* Explore All Button */}
          <button
            type="button"
            onClick={showAll ? handleShowLess : handleExploreAll}
            className="w-full rounded-full border border-purple-200 px-5 py-3 text-sm font-semibold text-purple-600 transition duration-300 hover:bg-purple-600 hover:text-white sm:w-auto"
          >
            {showAll ? "Show Less ↑" : "Explore All Skills →"}
          </button>
        </div>

        {/* Search Result */}
        {searchTerm.trim() && (
          <p className="mt-8 text-sm text-gray-600">
            Showing results for{" "}
            <span className="font-semibold text-purple-600">
              “{searchTerm}”
            </span>
          </p>
        )}

        {/* Skill Cards */}
        {visibleSkills.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill) => (
              <article
                key={skill.name}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-36 items-center justify-center bg-linear-to-br ${skill.color}`}
                >
                  <span className="text-5xl transition duration-300 group-hover:scale-110">
                    {skill.icon}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-600">
                    {skill.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-gray-900">
                    {skill.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {skill.description}
                  </p>

                  <button
                    type="button"
                    className="mt-5 font-semibold text-purple-600 transition hover:text-purple-800"
                  >
                    Find a teacher →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-purple-100 bg-purple-50 p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900">
              No skills found
            </h3>

            <p className="mt-2 text-gray-600">
              Try searching for React, Python, design, SEO, or photography.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}