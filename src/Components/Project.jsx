import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online shopping platform with payment integration, inventory management, and analytics.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    demo: "https://example.com/ecommerce-demo",
    code: "https://github.com/yourusername/ecommerce-project",
  },
  {
    title: "Design System",
    description:
      "A comprehensive component library and design system used across multiple products.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    tech: ["React", "TypeScript", "Storybook", "Tailwind"],
    demo: "https://example.com/design-system",
    code: "https://github.com/yourusername/design-system",
  },
  {
    title: "Mobile Fitness App",
    description:
      "Cross-platform fitness tracking app with workout plans, progress tracking, and social features.",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7",
    tech: ["React Native", "Firebase", "Redux", "REST API"],
    demo: "https://example.com/fitness-app",
    code: "https://github.com/yourusername/fitness-app",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing projects, skills, and experience.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Vite"],
    demo: "https://example.com/portfolio",
    code: "https://github.com/yourusername/portfolio",
  },
];

const Project = () => {
  return (
    <section id="projects" className="py-20 bg-white">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-2xl font-semibold text-indigo-600 mb-3">
          Featured Projects
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Here are some of my recent projects that showcase my skills and
          experience.
        </p>
      </div>

      {/* Projects Grid (responsive) */}
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 pt-4 pb-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className={
                `w-full bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden`
              }
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="h-40 sm:h-48 w-full object-cover"
              />

              {/* Card Content */}
              <div className="p-6">
                <h3 className="font-semibold text-gray-800 mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-500 mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Action Links (stack on mobile) */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 text-sm rounded-lg border border-indigo-500 text-indigo-600 hover:bg-indigo-50 transition"
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
                    >
                      <ExternalLink size={16} />
                      <span>Demo</span>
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
