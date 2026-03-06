import { Mail, Github, Linkedin, Send } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="relative bg-black py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-cyan-400 font-mono tracking-[0.3em] uppercase text-sm mb-2 text-center">03. Contact</h2>
          <h3 className="text-white text-5xl md:text-6xl font-black uppercase tracking-tighter">
            Get In <span className="text-cyan-200">Touch</span>
          </h3>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-8">
            <div className="bg-[#0a0a0a] border border-white/5 p-8 hover:border-cyan-400/30 transition-all duration-500">
              <h4 className="text-white text-2xl font-bold mb-6">Contact Information</h4>
              
              <div className="space-y-6">
                <a href="mailto:your.email@example.com" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-cyan-400/10 flex items-center justify-center rounded-none border border-cyan-400/20 group-hover:bg-cyan-400 transition-all">
                    <Mail className="w-5 h-5 text-cyan-400 group-hover:text-black" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Email Me</p>
                    <p className="text-gray-200 font-medium group-hover:text-cyan-200">hana.aden@example.com</p>
                  </div>
                </a>

                <div className="flex gap-4 pt-4">
                  <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-cyan-400 transition-colors">
                    <Github className="w-5 h-5 text-gray-400 hover:text-cyan-400" />
                  </a>
                  <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-cyan-400 transition-colors">
                    <Linkedin className="w-5 h-5 text-gray-400 hover:text-cyan-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-[#0a0a0a] border border-white/5 p-8 space-y-6 hover:border-cyan-400/30 transition-all duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-500">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-500">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-gray-500">Message</label>
              <textarea 
                rows={5}
                placeholder="How can I help you?"
                className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-cyan-400/10 border border-cyan-400/50 text-cyan-400 font-bold py-4 uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-cyan-400 hover:text-black transition-all duration-500 group">
              Send Message
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;