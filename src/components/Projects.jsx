import ProjectCard from "./ProjectCard";


const projectList = [
  {
    title: "Book Management",
    tech: "React • Tailwind • Node.js",
    img: "/BookManagement.png",
    githubLink: "https://github.com/Vipul-kumar92/Book-Management",
    liveLink: ""
  },
  {
    title: "E-Commerce App",
    tech: "Node.js • MongoDB • React",
    img: "/ecomerce.png",
    githubLink: "https://github.com/Vipul-kumar92",
    liveLink: ""
  },
  {
    title: "Task Manager",
    tech: "React • Redux",
    img: "/Task.png",
    githubLink: "https://github.com/Vipul-kumar92",
    liveLink: ""
  },
  {
    title: "Secure Notes",
    tech: "React • Node.js • MongoDB • Tailwind",
    img: "/SecureNotes.png",
    githubLink: "https://github.com/Vipul-kumar92/SecureNotes.git",
    liveLink: ""
  },
  {
    title: "Portfolio",
    tech: "React • Tailwind • Framer Motion",
    img: "/Portfolio.png",
    githubLink: "https://github.com/Vipul-kumar92/Portfolio.git",
    liveLink: "" 
  }
];

const Projects = () => (
  <section id="projects" className="py-24 px-10 max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold mb-12">My Projects</h2>

    <div className="grid md:grid-cols-3 gap-8">
      {projectList.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </div>
  </section>
);

export default Projects;
