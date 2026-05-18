import React from "react";
import { Code, Server, Database, Wrench } from "lucide-react";

const skillsData = [
  {
    title: "Frontend",
    icon: <Code size={20} className="text-purple-500" />,
    skills: [
      "HTML5", "CSS3", "JavaScript (ES6+)", "React.js",
      "Redux Toolkit", "Next.js", "Tailwind CSS", "Bootstrap",
      "Material UI", "shadcn/ui", "Responsive Design",
      "Flexbox & Grid", "React Router", "Axios",
    ],
  },
  {
    title: "Backend",
    icon: <Server size={20} className="text-blue-500" />,
    skills: [
      "Java", "Spring Boot", "Node.js", "Express.js",
      "RESTful APIs", "CRUD Operations", "JWT Auth",
      "OAuth", "MVC Architecture", "Middleware",
      "Error Handling", "Postman",
    ],
  },
  {
    title: "Database",
    icon: <Database size={20} className="text-green-500" />,
    skills: [
      "MySQL", "MongoDB", "PostgreSQL", "Firebase",
      "Mongoose", "JPA / Hibernate",
    ],
  },
  {
    title: "DevOps",
    icon: <Wrench size={20} className="text-orange-500" />,
    skills: [
      "Git", "GitHub", "Docker", "Kubernetes",
      "Jenkins", "AWS", "CI/CD", "Linux Basics",
    ],
  },
];

const SkillsSection = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 inline-block">
            Skills & Technologies
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            My technical stack and tools I use to build modern web applications.
          </p>
        </div>

        {/* Table Format */}
        <div className="bg-gray-50 dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider w-1/4">
                  Category
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Technologies
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
              {skillsData.map((category, index) => (
                <tr 
                  key={index} 
                  className="hover:bg-white dark:hover:bg-slate-800 transition-colors duration-200"
                >
                  {/* Category Cell */}
                  <td className="px-6 py-6 align-top">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-gray-100 dark:border-slate-600">
                        {category.icon}
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white text-base">
                        {category.title}
                      </span>
                    </div>
                  </td>

                  {/* Skills Cell */}
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1.5 rounded-full bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-medium border border-gray-100 dark:border-slate-600 shadow-sm hover:border-purple-300 dark:hover:border-purple-500 transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;