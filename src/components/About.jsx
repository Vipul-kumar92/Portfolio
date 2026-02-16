import { motion } from "framer-motion";

export default function About() {
  const technicalSkills = [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", percent: 90 },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", percent: 60 },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", percent: 85 },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", percent: 75 },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", percent: 80 },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", percent: 80 },
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", percent: 85 },
  ];

  const professionalSkills = [
    { name: "Creativity", percent: 90 },
    { name: "Communication", percent: 65 },
    { name: "Problem Solving", percent: 75 },
    { name: "Teamwork", percent: 85 },
  ];

  const technicalColors = [
    "bg-orange-400",
    "bg-red-700",
    "bg-yellow-300",
    "bg-blue-500",
    "bg-green-400",
    "bg-red-400",
    "bg-teal-400",
  ];

  const professionalColors = [
    "text-red-700",
    "text-blue-400",
    "text-green-400",
    "text-orange-400",
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start gap-24">
        {/* Left: Paragraph */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            About <span className="text-accentGreen">Me</span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            I’m <span className="text-white font-medium">Vipul Kumar</span>, a
            passionate <span className="text-white font-medium">Full-Stack Developer</span> 
            focused on building modern, scalable, and user-friendly web applications.
            I work across both frontend and backend using React, Node.js, and modern
            web technologies to deliver complete solutions. I enjoy solving complex
            problems, learning new tools, and continuously improving my skills to
            create efficient and impactful software. Beyond coding, I love exploring
            emerging technologies, contributing to open-source projects, and collaborating
            with teams to bring ideas to life.
          </p>
        </div>

        {/* Right: Skills */}
        <div className="md:w-1/2 flex flex-col md:flex-row gap-24">
          {/* Technical Skills */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-6">
              Technical <span className="text-accentGreen">Skills</span>
            </h2>
            <div className="flex flex-col gap-4">
              {technicalSkills.map((skill, idx) => {
                const barColor = technicalColors[idx % technicalColors.length];
                return (
                  <div key={skill.name} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-white/80">
                      <div className="flex items-center gap-2">
                        <img src={skill.icon} alt={skill.name} className="w-5 h-5" />
                        <span className="text-sm">{skill.name}</span>
                      </div>
                      <span className="text-sm">{skill.percent}%</span>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percent}%` }}
                        viewport={{ once: false }}
                        transition={{ duration: 1.2 }}
                        className={`h-2 rounded-full ${barColor}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Skills */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-6">
              Professional <span className="text-accentGreen">Skills</span>
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {professionalSkills.map((skill, idx) => {
                const color = professionalColors[idx % professionalColors.length];
                const circumference = 2 * Math.PI * 28;
                return (
                  <div key={skill.name} className="flex flex-col items-center">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle
                          className="text-white/10"
                          strokeWidth="4"
                          stroke="currentColor"
                          fill="transparent"
                          r="28"
                          cx="32"
                          cy="32"
                        />
                        <motion.circle
                          className={color}
                          strokeWidth="4"
                          stroke="currentColor"
                          fill="transparent"
                          r="28"
                          cx="32"
                          cy="32"
                          strokeDasharray={circumference}
                          strokeDashoffset={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          whileInView={{ strokeDashoffset: circumference * (1 - skill.percent / 100) }}
                          viewport={{ once: false }}
                          transition={{ duration: 1.2 }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold">
                        {skill.percent}%
                      </div>
                    </div>
                    <span className="mt-2 text-white/80 text-sm">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
