import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is SkillSwap?",
      answer:
        "SkillSwap is a platform where people can exchange knowledge and skills. You can learn something new from someone while sharing your own skills with others.",
    },
    {
      question: "How does SkillSwap work?",
      answer:
        "You can explore skills, find people with the knowledge you want to learn, and connect with them. You can also share your own skills with other learners.",
    },
    {
      question: "Do I need to pay to use SkillSwap?",
      answer:
        "SkillSwap is designed around skill exchange, so you can learn and teach by sharing knowledge with other members of the community.",
    },
    {
      question: "Can I teach more than one skill?",
      answer:
        "Yes. You can share multiple skills that you are comfortable teaching and connect with different learners.",
    },
    {
      question: "What skills can I learn?",
      answer:
        "You can discover a wide variety of skills such as programming, graphic design, photography, marketing, languages, cooking, music, and many more.",
    },
    {
      question: "How can I get started?",
      answer:
        "Simply explore the available skills, find something you want to learn, and start connecting with the SkillSwap community.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-50 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
            FAQ
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Frequently Asked
            <span className="block text-purple-600">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Have questions about SkillSwap? Find answers to some of
            the most common questions below.
          </p>
        </div>

        {/* FAQ Cards */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:shadow-md"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className="text-base font-bold text-gray-900 md:text-lg">
                    {faq.question}
                  </span>

                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xl font-medium text-purple-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 px-6 pb-6 pt-4">
                    <p className="leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}