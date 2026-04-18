import { Code2, Server, Database } from 'lucide-react';

const TechStack = () => {
  const categories = [
    {
      name: "Frontend & Mobile",
      icon: <Code2 className="w-6 h-6 text-cyan-400" />,
      skills: [
        { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
        { name: "CSS", icon: "https://cdn.simpleicons.org/css3/1572B6" },
        { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
        { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
        { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
        { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
        { name: "Tailwind", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
        { name: "React Native", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      ]
    },
    {
      name: "Backend",
      icon: <Server className="w-6 h-6 text-cyan-400" />,
      skills: [
        { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
        { name: "Express", icon: "https://cdn.simpleicons.org/express/white" },
         { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
        { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
        { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/white" },
      ]
    },
    {
      name: "Database",
      icon: <Database className="w-6 h-6 text-cyan-400" />,
      skills: [
        { name: "SQL", icon: "https://cdn.simpleicons.org/sqlite/003B57" },
        { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      ]
    }
  ];

  return (
    <section id="tech" className="bg-black py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-cyan-400 font-mono tracking-[0.3em] uppercase text-sm mb-2">02. Skillset</h2>
            <h3 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
              Tech <span className="text-cyan-200">Stack</span>
            </h3>
          </div>
          <p className="text-gray-500 font-mono text-sm max-w-xs border-l border-cyan-500/30 pl-4">
            Constantly evolving with the latest industry standards.
          </p>
        </div>

        <div className="space-y-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2 bg-cyan-950/30 border border-cyan-500/20 group-hover:border-cyan-400/50 transition-colors">
                  {cat.icon}
                </div>
                <h4 className="text-white font-bold text-xl tracking-tight uppercase">{cat.name}</h4>
                <div className="h-px flex-grow bg-gradient-to-r from-cyan-500/30 to-transparent"></div>
              </div>

              <div className="flex flex-wrap gap-4">
                {cat.skills.map((skill) => (
                  <div 
                    key={skill.name} 
                    className="flex items-center gap-3 bg-[#0a0a0a] border border-white/5 px-5 py-3 rounded-none hover:border-cyan-400/50 hover:bg-cyan-950/10 transition-all duration-300 group/pill"
                  >
                    <img 
                      src={skill.icon} 
                      alt={skill.name} 
                      className="w-5 h-5 transition-transform duration-300 group-hover/pill:rotate-12" 
                    />
                    <span className="text-gray-400 group-hover/pill:text-white transition-colors font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default TechStack;