const About = () => {
  return (
    <section id="about" className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent ">
            About Me
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Java Full Stack Developer
          </p>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">

          {/* Image */}
          <div className="flex justify-center">
            <div className="w-84 h-74 bg-gray-200 rounded-2xl">
              <img src="E:\Code2 Coder\Portfolio\Front-end\my-project\src\assets\about-photo.png" alt="" />
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Hi, I’m Vaibhav Pawar
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I am a Java Full Stack Developer fresher with a strong foundation
              in frontend and backend technologies. I have completed my BBA in
              Computer Application and Java Full Stack training.
              <br /><br />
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
