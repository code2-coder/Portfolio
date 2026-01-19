import React from "react";
import "./SkillsSection.css"; // Import custom CSS

const SkillsSection = () => {
  const skillsData = {
    Frontend: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Redux.js",
      "Responsive Web Design",
      "State Management",
    ],
    Backend: [
      "Java",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "API Testing",
      "Back-End Web Development",
    ],
    Database: ["MySQL", "MongoDB", "PostgreSQL", "Firebase"],
    "DevOps & Tools": [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Amazon Web Services (AWS)",
      "Continuous Integration (CI)",
      "Continuous Delivery (CD)",
    ],
    "Security & Auth": ["OAuth", "JSON Web Token (JWT)"],
    "Other Skills": [
      "TypeScript",
      "Chart.js",
      "Debugging",
      "Problem Solving",
      "Postman API",
    ],
  };

  // Convert object to array for mapping
  const categories = Object.entries(skillsData).map(([title, skills]) => ({
    title,
    skills,
  }));

  return (
    <div className="h-screen">
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent pt-18 flex flex-col items-center">
          <h1>Skills & Technologies</h1>
        </div>
        <div className="text-xl text-gray-700 pt-8 flex flex-col items-center">
          <p>Technologies and tools I work with to bring ideas to life. </p>
        </div>
        {/* Horizontal Scroll Container with Snap */}
        <div className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar py-4 w-full max-w-6xl">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-shrink-0 w-80 flex flex-col gap-4 snap-start"
            >
              {/* Category Title */}
              <h3 className="text-xl font-semibold text-purple-700 mb-2">
                {category.title}
              </h3>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-purple-50 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium border border-purple-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="mt-8 text-blue-400 text-sm font-medium cursor-pointer hover:underline">
          ← Scroll to see more →
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
