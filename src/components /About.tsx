
function About() {
  const stats = [
    { label: 'Frontend', value: 'React, Tailwind, Next.js , Typescript' },
    { label: 'Backend', value: 'Node.js, Express , Typescript' },
    { label: 'Database', value: 'PostgreSQL' },
    { label: 'Runtime', value: 'Node/Bun' },
  ];

  return (
    <section id="about" className="relative bg-black py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="relative w-full lg:w-1/2">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-cyan-400 opacity-50"></div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-cyan-400 opacity-50"></div>
          
          <div className="bg-cyan-900/10 border border-cyan-500/20 p-8 md:p-12 backdrop-blur-sm">
            <h2 className="text-cyan-400 font-mono text-sm tracking-[0.3em] uppercase mb-4">
              01. Background
            </h2>
            <h3 className="text-white text-4xl md:text-5xl font-bold mb-6">
              WHO IS <br /> 
              <span className="text-cyan-200">HANA ADEN</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I am a dedicated Full Stack Developer with a passion for building 
              scalable, high-performance web applications. My approach focuses on 
              clean code, intuitive user experiences, and robust database architecture.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Based in the digital space, I transform complex requirements into 
              seamless full-stack realities using the power of PostgreSQL, Express, 
              React, and Node.js.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="group p-6 bg-[#0a0a0a] border border-white/5 hover:border-cyan-400/50 transition-all duration-500"
            >
              <p className="text-cyan-400 text-xs font-mono mb-2 uppercase tracking-widest">
                {stat.label}
              </p>
              <p className="text-white text-xl font-semibold group-hover:text-cyan-200 transition-colors">
                {stat.value}
              </p>
            </div>
          ))}

          <div className="sm:col-span-2 mt-4">
            <div className="p-8 bg-gradient-to-br from-cyan-900/20 to-transparent border border-cyan-500/10">
              <h4 className="text-white font-bold mb-2">My Philosophy</h4>
              <p className="text-gray-400 italic font-serif">
                "Code is not just about making things work; it's about making things 
                last and ensuring they remain maintainable for the future."
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[120px] rounded-full"></div>
    </section>
  );
}

export default About;