function Projects() {
  const projects = [
    {
      title: "BOOLO BARKEL",
      description: "BARKEL network: A high-performance web application built with modern architecture and real-time data handling.",
      tech: ["React", "Node.js", "Tailwind CSS"],
      github: "https://github.com/hanaaden/Boolo-Barker",
      live: "https://boolo-barker.vercel.app/"
    },
    {
      title: "Rajo Beer",
      description: "An Hackthon web app for solving droughts and water scarcity issues in Africa, utilizing data-driven insights and community engagement.",
      tech: ["TypeScript", "Tailwind", "React", "Next.js"],
      github: "https://github.com/hanaaden/Rajo-Beer",
      live: "https://rajo-beer.vercel.app/"
    },
    {
      title: "Focus Flow",
      description: "A productivity app that helps users manage their tasks and maintain a daily journal.",
      tech: ["React", "Nodejs", "MangoDb", "Tailwind CSS", "express"],
      github: "https://github.com/hanaaden/FocusFlow",
      live: "https://focus-flow-lac.vercel.app/"
    },
  ];

  return (
    <section className="bg-black py-24 px-6 md:px-12 relative overflow-hidden">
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
              {/* Decorative border with pointer-events-none so it doesn't block clicks */}
              <div className="absolute inset-0 border-t-2 border-l-2 border-cyan-400/0 group-hover:border-cyan-400/50 transition-all duration-500 pointer-events-none" />
              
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

              {/* Link container with relative z-10 to ensure it stays clickable */}
              <div className="relative z-10 flex gap-6 mt-auto">
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-mono text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors"
                >
                  GitHub
                </a>
                <a 
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-mono text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors flex items-center gap-2"
                >
                  Live Demo
                  <span className="text-cyan-400">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;