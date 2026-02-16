import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { SiLeetcode } from "react-icons/si"; // LeetCode icon

const Contact = () => (
  <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-16 text-center backdrop-blur-sm">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Get In <span className="text-accentGreen">Touch</span>
      </h2>
      <p className="text-white/60 max-w-xl mx-auto mb-12 text-lg">
        I'm currently looking for new opportunities. Whether you have a question or just want to connect, my inbox is always open!
      </p>

      <div className="flex flex-wrap justify-center gap-6 mb-12">
        {/* Email */}
        <div className="bg-darkBg px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-3 transition-all duration-300 hover:border-white/30 hover:ring-1 hover:ring-white/40 hover:shadow-[0_0_18px_rgba(255,255,255,0.4)]">
          <Mail className="text-accentGreen" size={20} />
          <span className="text-white/90 text-sm md:text-base">vipulk31032006@gmail.com</span>
        </div>

        {/* GitHub */}
        <a
          href="https://github.com/Vipul-kumar92"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <div className="bg-darkBg px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-3 transition-all duration-300 group-hover:border-white/30 group-hover:ring-1 group-hover:ring-white/40 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.4)] group-hover:scale-[1.02]">
            <Github className="text-accentGreen group-hover:text-white transition-colors" size={20} />
            <span className="text-white/90">GitHub</span>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/vipul-kumar-762aa6279/"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <div className="bg-darkBg px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-3 transition-all duration-300 group-hover:border-white/30 group-hover:ring-1 group-hover:ring-white/40 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.4)] group-hover:scale-[1.02]">
            <Linkedin className="text-accentGreen group-hover:text-white transition-colors" size={20} />
            <span className="text-white/90">LinkedIn</span>
          </div>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/vipulk__045"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <div className="bg-darkBg px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-3 transition-all duration-300 group-hover:border-white/30 group-hover:ring-1 group-hover:ring-white/40 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.4)] group-hover:scale-[1.02]">
            <Instagram className="text-pink-500 group-hover:text-white transition-colors" size={20} />
            <span className="text-white/90">Instagram</span>
          </div>
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Vipulkumar01/"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <div className="bg-darkBg px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-3 transition-all duration-300 group-hover:border-white/30 group-hover:ring-1 group-hover:ring-white/40 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.4)] group-hover:scale-[1.02]">
            <SiLeetcode className="text-orange-500 group-hover:text-white transition-colors" size={20} />
            <span className="text-white/90">LeetCode</span>
          </div>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
