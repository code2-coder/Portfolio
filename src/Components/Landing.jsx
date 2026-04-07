import React from "react";

const Landing = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-100">
      <div className="flex flex-col justify-center items-center mt-15 gap-6 p-4">
        <div className="">
          <h2 className="bg-gradient-to-r from-purple-600 to-red-400 bg-clip-text text-transparent text-3xl font-bold pt-10">
            Hi, I'm Vaibhav Pawar
          </h2>
        </div>
        <div className="">
          <p className="text-3xl text-gray-700">
            Full Stack Developer | React | Node.js | Express | MongoDB
          </p>
        </div>
        <div className="items-center text-center max-w-[820px]">
          <p className="text-[20px] text-gray-600">
            I create beautiful, functional web applications with modern
            technologies Passionate about clean code and exceptional user
            experiences.
          </p>
        </div>
        <div className="flex flex-row gap-8 mt-10">
          <a
            href="#projects"
            className="inline-flex items-center justify-center h-[40px] w-[140px] text-white rounded-md font-medium bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-500 hover:to-purple-800"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center h-[40px] w-[140px] border border-purple-500 rounded-md font-medium text-purple-500 hover:text-black"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Landing;
