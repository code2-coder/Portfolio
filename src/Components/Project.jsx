import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Delivix – Full Stack E-Commerce Platform",

    description:
      "A scalable e-commerce platform for tech products with secure authentication and smooth user experience.",

    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",

    techStack: {
      frontend: ["React", "Tailwind CSS", "Redux", "Axios", "React Router"],
      backend: ["Node.js", "Express.js",],
      database: ["MongoDB"],
      auth: ["JWT"],
    },

    features: [
      "Authentication System",
      "Cart & Checkout",
      "Admin Dashboard",
      "Responsive Design",
      "Product Management",
      "Secure Payment Integration 💳",
      ""
    ],

    demo: "https://www.delivix.in/",
    code: "https://github.com/code2-coder/Delivix-backend-fullStact",
  },
  {
    title: "Shreesha Infotech – Frontend Website",

    description:
      "Designed and developed a modern, responsive business website for Shreesha Infotech with a clean UI and smooth user experience. Focused on performance, accessibility, and professional design.",

    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",

    techStack: {
      frontend: ["React", "Tailwind CSS"],
      backend: [],
      database: [],
      auth: [],
    },

    features: [
      "Modern UI/UX Design",
      "Fully Responsive Layout",
      "Smooth Scrolling & Navigation",
      "Clean Component-Based Structure",
      "Fast Loading Performance",
    ],

    demo: "https://www.shreeshainfotech.in/",
    code: "https://github.com/code2-coder/shreesha-infotech-system",
  }
];

const Project = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Featured Projects
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Here are some of my recent projects showcasing real-world development and design skills.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-48 w-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-600 mb-2">
                  Tech Stack:
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    ...project.techStack.frontend,
                    ...project.techStack.backend,
                    ...project.techStack.database,
                    ...project.techStack.auth,
                  ].map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-600 mb-2">
                  Key Features:
                </p>

                <ul className="text-xs text-gray-500 space-y-1">
                  {project.features.map((feature, i) => (
                    <li key={i}>• {feature}</li>
                  ))}
                </ul>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-lg border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition"
                  >
                    <Github size={16} />
                    Code
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Project;