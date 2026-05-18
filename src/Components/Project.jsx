import { Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    slug: "delivix",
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
    ],

    demo: "https://www.delivix.in/",
    code: "https://github.com/code2-coder/Delivix-backend-fullStact",
  },
  {
    slug: "shreesha-infotech",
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
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 inline-block">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Here are some of my recent projects showcasing real-world development and design skills.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group flex flex-col"
            >
              {/* Image Link */}
              <Link to={`/project/${project.slug}`} className="overflow-hidden h-52 relative block">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium px-4 py-2 bg-black/30 backdrop-blur-sm rounded-lg border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Details
                  </span>
                </div>
              </Link>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">

                {/* Title Link */}
                <Link to={`/project/${project.slug}`}>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-purple-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                </Link>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Tech Stack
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
                        className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-auto">
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-xl border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-300 font-medium"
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
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium shadow-lg shadow-purple-500/20"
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
      </div>
    </section>
  );
};

export default Project;