import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Vaibhav Pawar
          </h2>
          <p className="text-sm leading-relaxed mb-6">
            Full Stack Developer passionate about creating beautiful and
            functional web applications.
          </p>

          <div className="flex gap-3">
            <a className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition">
              <Github size={18} className="text-white" />
            </a>
            <a className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition">
              <Linkedin size={18} className="text-white" />
            </a>
            <a className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition">
              <Twitter size={18} className="text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#about" className="hover:text-white cursor-pointer">
                About
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white cursor-pointer">
                Projects
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-white cursor-pointer">
                Skills
              </a>
            </li>
            <li>
              <a href="#education" className="hover:text-white cursor-pointer">
                Education
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white cursor-pointer">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={16} /> vp0303739@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} /> +91 8767316759
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} /> Pune, Maharashtra, India
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h3 className="text-white font-semibold mb-4">Let's Connect</h3>
          <p className="text-sm mb-6">
            Interested in working together? Feel free to reach out for
            collaborations or just a friendly hello!
          </p>

          <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-md hover:scale-105 transition">
            Send Message
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
        <p>© 2026 Vaibhav Pawar. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
