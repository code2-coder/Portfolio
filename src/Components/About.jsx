import React from "react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 inline-block">
            About Me
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Java Full Stack Developer
          </p>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative w-80 h-80 bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <img src="../../images/pic.jpeg" alt="Vaibhav Pawar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Hi, I’m Vaibhav Pawar
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg mb-6">
              I am a Java Full Stack Developer fresher with a strong foundation
              in frontend and backend technologies. I have completed my BBA in
              Computer Application and Java Full Stack training.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              I enjoy learning new technologies, building projects, and I am
              actively looking for an opportunity to start my professional
              career in software development.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
