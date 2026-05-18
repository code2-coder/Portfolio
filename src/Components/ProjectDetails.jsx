import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();

  // In a real app, you would fetch project data based on the ID.
  // Here we'll just use static data or placeholders.

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
            Project: {id.replace(/-/g, ' ')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Detailed case study and breakdown of the project.
          </p>
        </div>

        {/* Placeholder Content */}
        <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-8 border border-gray-100 dark:border-slate-700 mb-12">
          <div className="aspect-video bg-gray-200 dark:bg-slate-700 rounded-xl mb-8 flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400">Project Image / Video Placeholder</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Overview</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            This is a dedicated page for project **{id}**. Here you can add a comprehensive breakdown of the project, including the problem statement, your approach, the technologies used, and the final outcome.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Challenges & Solutions</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Describe the challenges you faced during development and how you overcame them. This shows your problem-solving skills!
          </p>

          <div className="flex gap-4 mt-8">
            <a href="#" className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition">
              <Github size={18} />
              View Code
            </a>
            <a href="#" className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition shadow-lg shadow-purple-500/20">
              <ExternalLink size={18} />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
