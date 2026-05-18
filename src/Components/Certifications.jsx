import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Java Full Stack Development",
    org: "ExcelR Edtech Pvt Ltd",
    year: "2026",
    tags: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
    link: "#",
  },
  {
    title: "MERN Stack Development",
    org: "Udemy",
    year: "2026",
    tags: ["MongoDB", "Express.js", "React","Redux-toolkit", "Node.js"],
    link: "https://www.udemy.com/certificate/UC-e4216d07-70e3-4c50-aaba-d4a067275fd5/",
  },
];

const Certifications = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 inline-block">
            Certifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Professional certifications and training programs completed.
          </p>
        </div>

        {/* Horizontal Scroll Wrapper */}
        <div className="relative">

          {/* Scroll Container */}
          <div
            className="
              flex gap-8 px-4 pt-4 pb-8
              overflow-x-auto scroll-smooth
              scrollbar-hide
            "
          >
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="
                  min-w-[350px] md:min-w-[400px] bg-white dark:bg-slate-800 rounded-2xl p-8
                  border border-gray-100 dark:border-slate-700
                  shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
                  flex flex-col justify-between
                "
              >
                <div>
                  {/* Icon & Year */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/20">
                      <Award size={28} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 uppercase tracking-wider">
                      {cert.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 transition-colors">
                    {cert.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    {cert.org}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>


              </div>
            ))}
          </div>

          {/* Scroll Hint */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4 flex items-center justify-center gap-2">
            <span>← Scroll to see more →</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
