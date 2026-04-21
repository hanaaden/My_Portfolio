function Projects() {
  const projects = [
    {
      title: "BOOLO BARKEL",
      description: "BARKEL network :A high-performance web application built with modern architecture and real-time data handling.",
      tech: ["React", "Node.js", "Tailwind CSS"],
      link: "https://github.com/hanaaden/Boolo-Barker"
    },
    {
      title: "Rajo Beer",
      description: "An intuitive UI/UX design project focused on accessibility and fluid interactions for mobile-first users.",
      tech: ["TypeScript", "Tailwind", "Framer Motion"],
      link: "https://github.com/hanaaden/Rajo-Beer"
    },
    {
      title: "Project Gamma",
      description: "A decentralized tool for data visualization, leveraging complex algorithms to simplify large datasets.",
      tech: ["Python", "D3.js", "AWS"],
      link: "https://github.com/yourusername/project-gamma"
    },
  ];

  return (
    <section  className="bg-black py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="container mx-auto">
        <h2 className="text-white text-3xl md:text-5xl font-light uppercase tracking-widest mb-16 text-center">
          Featured <span className="text-cyan-400 font-bold">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative p-8 border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-500 flex flex-col"
            >
              <div className="absolute inset-0 border-t-2 border-l-2 border-cyan-400/0 group-hover:border-cyan-400/50 transition-all duration-500" />
              
              <h3 className="text-cyan-200 text-2xl font-bold mb-4 uppercase tracking-tighter">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-cyan-400/70 border border-cyan-400/20 px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>

              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-mono text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors flex items-center gap-2"
              >
                <span>Check on GitHub</span>
                <span className="text-cyan-400">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;