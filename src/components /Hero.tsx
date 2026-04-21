
  function Hero() {
    return (
      <section className="relative min-h-screen w-full bg-[#050505] flex items-center justify-center overflow-hidden px-6 py-20 md:py-0">
        
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div 
            className="absolute top-0 right-0 w-full h-full bg-cyan-900/5" 
            style={{ clipPath: 'polygon(100% 0, 0% 100%, 100% 100%)' }}
          />
        </div>

        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative z-10">
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-white text-2xl md:text-4xl font-light tracking-widest uppercase opacity-80">
              I'm
            </h1>
            <p className="text-cyan-200 text-6xl sm:text-7xl lg:text-9xl font-black leading-tight uppercase tracking-tighter">
              Hana Aden
            </p>
            
            <div className="mt-4 inline-block">
              <p className="text-xl md:text-3xl text-gray-400 font-mono border-l-4 border-cyan-400 pl-4 py-1">
                Full Stack Developer
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="px-10 py-4 bg-cyan-400/10 border border-cyan-400/50 text-cyan-200 font-bold tracking-widest uppercase hover:bg-cyan-400 hover:text-black transition-all duration-300">
                View Projects
              </button>
              <button className="px-10 py-4 border border-white/10 text-white font-bold tracking-widest uppercase hover:border-white/40 transition-all">
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-cyan-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
              
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px] overflow-hidden rounded-full border-4 border-cyan-200/20">
                <img 
                  src="/me.png" 
                  alt="Hana Aden" 
                  className="w-full h-full object-cover  hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
      </section>
    );
  }

  export default Hero;