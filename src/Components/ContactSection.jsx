import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="flex flex-col items-center justify-center min-h-screen px-6 bg-white text-center">
      
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-indigo-600 mb-4">
        Let's Work Together
      </h2>

      {/* Description */}
      <p className="max-w-xl text-gray-600 mb-8">
        I'm always interested in hearing about new projects and opportunities.
        Whether you have a question or just want to say hi, feel free to reach out!
      </p>

      {/* Social Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <a
          href="https://github.com/code2-coder"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 border border-indigo-500 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white transition"
        >
          <Github size={18} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/vaibhav-rohidas-pawar/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 border border-indigo-500 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white transition"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>

    

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=vp0303739@gmail.com&su=Hello%20Vaibhav&body=Hello%20Vaibhav%2C%0A%0AI%20would%20like%20to%20discuss%20%5Byour%20project%20details%5D.%0A%0ABest%2C%0A%5BYour%20Name%5D"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 border border-indigo-500 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white transition"
        >
          <Mail size={18} />
          Email
        </a>
      </div>

      {/* CTA Button */}
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=vp0303739@gmail.com&su=Hello%20Vaibhav&body=Hello%20Vaibhav%2C%0A%0AI%20would%20like%20to%20discuss%20%5Byour%20project%20details%5D.%0A%0ABest%2C%0A%5BYour%20Name%5D"
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-md hover:scale-105 transition"
      >
        Send Me an Email
      </a>

    </section>
  );
};

export default ContactSection;
