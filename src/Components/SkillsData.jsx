import React, { useRef } from "react";
import {
  Code,
  Server,
  Database,
  Wrench,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SkillsSection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 320;

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

 const skillsData = [
  {
    title: "Frontend",
    icon: <Code size={20} />,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Redux Toolkit",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "shadcn/ui",
      "Responsive Design",
      "Flexbox & Grid",
      "React Router",
      "Axios",
      "Component-Based Architecture",
      "State Management",
    ],
  },
  {
    title: "Backend",
    icon: <Server size={20} />,
    skills: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "CRUD Operations",
      "JWT Authentication",
      "OAuth",
      "Role-Based Access Control",
      "Session Management",
      "Password Hashing (bcrypt)",
      "MVC Architecture",
      "Middleware",
      "Error Handling",
      "API Testing (Postman)",
    ],
  },
  {
    title: "Database",
    icon: <Database size={20} />,
    skills: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "Mongoose",
      "JPA / Hibernate",
    ],
  },
  {
    title: "DevOps",
    icon: <Wrench size={20} />,
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "AWS",
      "CI/CD",
      "Linux Basics",
      "Environment Variables (.env)",
    ],
  },
];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-indigo-50">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800">
          Skills & Technologies
        </h1>
      </div>

      <div className="relative max-w-6xl mx-auto">

        {/* LEFT BUTTON */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronLeft size={20} />
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronRight size={20} />
        </button>

        {/* SCROLL CONTAINER */}
        <div
          ref={scrollRef}
          className="
            flex gap-6 overflow-x-auto px-10 pb-4
            scroll-smooth snap-x snap-mandatory
            scrollbar-hide
          "
        >
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="
                snap-start min-w-[300px]
                bg-white rounded-2xl p-6
                shadow-sm hover:shadow-xl
                transition hover:-translate-y-2
              "
            >
              <div className="flex items-center gap-2 mb-4 text-indigo-600">
                {category.icon}
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hint */}
      <p className="text-center text-sm text-indigo-500 mt-6">
        ← Use arrows or swipe →
      </p>

    </section>
  );
};

export default SkillsSection;