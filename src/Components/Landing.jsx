import React from "react";
import { ArrowRight } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-white dark:bg-slate-900 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl filter animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl filter animate-blob animation-delay-2000"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-4">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center px-4 py-1.5 rounded-full border border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-900/30 backdrop-blur-sm">
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-300 uppercase tracking-wider">Available for Hire</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          <span className="text-gray-900 dark:text-white">Hi, I'm </span>
          <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 bg-clip-text text-transparent">Vaibhav Pawar</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 font-light">
          Full Stack Developer crafting immersive digital experiences.
        </p>

        {/* Description */}
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-12 leading-relaxed">
          I build high-performance, accessible web applications using modern technologies like React, Node.js, and MongoDB. Passionate about clean code and exceptional user experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 text-white rounded-xl font-medium bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
          >
            View My Work
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center h-12 px-8 border border-gray-300 dark:border-gray-700 rounded-xl font-medium text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transform hover:-translate-y-1 transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Landing;
