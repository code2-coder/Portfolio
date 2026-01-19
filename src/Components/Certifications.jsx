import { Award } from "lucide-react";

const certifications = [
  {
    title: "Java Full Stack Development",
    org: "ExcelR Edtech Pvt Ltd",
    year: "2025",
    tags: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
  },
  // {
  //   title: "Advanced JavaScript",
  //   org: "Online Platform",
  //   year: "2021",
  //   tags: ["ES6+", "Async/Await", "Promises", "DOM"],
  // },
  // {
  //   title: "React & Redux",
  //   org: "Certification Authority",
  //   year: "2022",
  //   tags: ["React", "Redux", "Hooks", "State Management"],
  // },
];

const Certifications = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-indigo-50">

      {/* Heading */}
      <h2 className="text-center text-2xl font-semibold text-indigo-600 mb-12">
        Certifications
      </h2>

      {/* Horizontal Scroll Wrapper */}
      <div className="relative">

        {/* Scroll Container */}
        <div
          className="
            flex gap-6 px-6 pt-8 pb-4
            overflow-x-auto scroll-smooth
            scrollbar-hide
          "
        >
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="
                min-w-[320px] bg-white rounded-xl p-6
                border border-gray-100
                shadow-sm hover:shadow-md transition
              "
            >
              {/* Icon */}
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500">
                <Award size={22} className="text-white" />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-gray-800 mb-1">
                {cert.title}
              </h3>

              {/* Organization */}
              <p className="text-sm text-gray-500 mb-3">
                {cert.org}
              </p>

              {/* Year */}
              <span className="inline-block mb-4 text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-600">
                {cert.year}
              </span>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {cert.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded bg-indigo-50 text-indigo-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Hint */}
        <p className="text-center text-sm text-indigo-500 mt-6">
          ← Scroll to see more →
        </p>
      </div>

    </section>
  );
};

export default Certifications;
