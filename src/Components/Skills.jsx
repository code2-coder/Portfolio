const Skills = () => {
  return (
    <div id="skills" className="h-screen ">
      <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent pt-18 flex flex-col items-center">
        <h1>Skills & Technologies</h1>
      </div>
      <div className="text-xl text-gray-700 pt-8 flex flex-col items-center">
        <p>Technologies and tools I work with to bring ideas to life. </p>
      </div>

      <div className="mt-8">
        <div className="flex overflow-x-auto scrollbar-hide space-x-6 py-2 px-4">
          {/* Card 1 */}
          <div className="flex-shrink-0 h-[380px] w-[360px] bg-gray-100 hover:shadow-sm text-blue-800 rounded-2xl p-6 flex font-medium hover:border-1 hover:border-indigo-200 flex-col">
            <div className="">
              <p className="text-lg font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent pt-1">
                Frontend
              </p>
            </div>
            <div className="pt-2">
              <div class="grid grid-cols-3 gap-2">
                <div className="h-[40px] w-[100px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100">
                  React.js
                </div>
                <div className="h-[40px] w-[120px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 col-span-2">
                  JavaScript
                </div>

                <div className="h-[40px] w-[100px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 ">
                  HTML5
                </div>
                <div className="h-[40px] w-[90px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 col-span-2">
                  CSS3
                </div>

                <div className="h-[40px] w-[100px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 col-span-2">
                  Redux.js
                </div>
                <div className="h-[40px] w-[100px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 col-span-1">
                  State
                </div>
                <div className="h-[40px] w-[150px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 col-span-2">
                  State Management
                </div>

                <div className="h-[40px] w-[190px] border-1 border-solid border-purple-300 rounded-md font-medium text-purple-500 flex flex-row items-center justify-center hover:bg-purple-100 ">
                  Responsive Web Design
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-4 text-gray-600">
          <p>← Scroll to see more →</p>
        </div>
      </div>
    </div>
      
  );
};

export default Skills;
