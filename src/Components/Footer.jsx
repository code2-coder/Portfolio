import { Github, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-gray-400 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl filter"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl filter"></div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Vaibhav Pawar
          </h2>
          <p className="text-sm leading-relaxed mb-6 text-slate-400">
            Full Stack Developer passionate about creating beautiful and
            functional web applications.
          </p>

          <div className="flex gap-4">
            <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 transition-all duration-300 group">
              <Github size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 transition-all duration-300 group">
              <Linkedin size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 transition-all duration-300 group">
              <Twitter size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {["About", "Projects", "Skills", "Education", "Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Contact Info</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
              <Mail size={16} className="text-purple-500" /> vp0303739@gmail.com
            </li>
            <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
              <Phone size={16} className="text-purple-500" /> +91 8767316759
            </li>
            <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
              <MapPin size={16} className="text-purple-500" /> Pune, Maharashtra, India
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Let's Connect</h3>
          <p className="text-sm mb-6 text-slate-400 leading-relaxed">
            Interested in working together? Feel free to reach out for
            collaborations or just a friendly hello!
          </p>

          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-purple-500/20">
            Send Message
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-800"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
        <p>© 2026 Vaibhav Pawar. All rights reserved.</p>
        <p className="mt-2 md:mt-0 flex gap-4">
          <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
