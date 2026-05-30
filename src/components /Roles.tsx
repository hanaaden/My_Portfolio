import { Camera, Scissors, Code2, Megaphone, ChevronRight } from 'lucide-react';

const Roles = () => {
  const myRoles = [
    {
      title: "Photographer",
      icon: <Camera className="w-8 h-8 text-cyan-400" />,
      description: "Capturing high-end visual narratives with a focus on lighting and composition.",
      skills: ["Portrait", "Product", "Event"]
    },
    {
      title: "Editor",
      icon: <Scissors className="w-8 h-8 text-cyan-400" />,
      description: "Post-production specialist in color grading and cinematic storytelling.",
      skills: ["Retouching", "Color Grading", "VFX"]
    },
    {
      title: "Developer",
      icon: <Code2 className="w-8 h-8 text-cyan-400" />,
      description: "Building scalable full-stack applications with the PERN stack.",
      skills: ["React", "PostgreSQL", "Node.js"]
    },
    {
      title: "Social Media Marketer",
      icon: <Megaphone className="w-8 h-8 text-cyan-400" />,
      description: "Driving brand growth and engagement through data-driven visual campaigns.",
      skills: ["Strategy", "Analytics", "Growth"]
    }
  ];

  return (
    <section id="roles" className="bg-black py-16 md:py-24 px-4 sm:px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h2 className="text-cyan-400 font-mono tracking-[0.3em] uppercase text-xs sm:text-sm mb-2">03. Expertise</h2>
          <h3 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
            Multidisciplinary <span className="text-cyan-200 text-outline block sm:inline">Roles</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {myRoles.map((role, idx) => (
            <div 
              key={idx} 
              className="group relative bg-[#0a0a0a] border border-white/5 p-6 sm:p-8 hover:bg-cyan-950/10 transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-0 h-0 border-t-2 border-r-2 border-cyan-400 opacity-0 group-hover:w-8 group-hover:h-8 group-hover:opacity-100 transition-all duration-500"></div>

              <div>
                <div className="mb-6 sm:mb-8 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {role.icon}
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-cyan-200 transition-colors">
                  {role.title}
                </h4>

                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {role.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {role.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase tracking-widest group-hover:border-cyan-400/30 group-hover:text-cyan-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-xs font-bold text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  LEARN MORE <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roles;