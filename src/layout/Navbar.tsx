import { useState, useEffect } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
    { name: 'Experience', href: '#experience' },
    { name: 'Tech', href: '#tech' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/90 backdrop-blur-md border-b border-cyan-500/20 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12">
        <h1 className="text-2xl font-black tracking-tighter text-white group cursor-pointer">
          HANA<span className="text-cyan-400 group-hover:animate-pulse">ADEN</span>
        </h1>

        <ul className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className="text-sm uppercase tracking-widest font-medium text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <button className="px-5 py-2 border border-cyan-400/50 text-cyan-400 text-xs uppercase tracking-[0.2em] font-bold hover:bg-cyan-400 hover:text-black transition-all duration-500">
              Resume
            </button>
          </li>
        </ul>

        <button 
          className="md:hidden flex flex-col space-y-1.5 z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <span className={`h-0.5 w-6 bg-cyan-400 transform transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`h-0.5 w-6 bg-cyan-400 transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`h-0.5 w-6 bg-cyan-400 transform transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      <div className={`
        fixed inset-0 bg-black/95 flex flex-col items-center justify-center transition-all duration-500 ease-in-out md:hidden
        ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}>
        <ul className="text-center space-y-8">
          {navLinks.map((link) => (
            <li key={link.name} className="overflow-hidden">
              <a 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-bold text-white hover:text-cyan-400 block transition-transform duration-300 transform active:scale-95"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;