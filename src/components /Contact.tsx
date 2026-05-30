import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Github, Linkedin, Send, X, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState } from "react";

function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setIsSending(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        "service_f7oksjm",
        "template_3j2kphb",
        form.current,
        "gyVuke6YHZFsC6a9b"
      );

      setSuccessMessage(
        "Thank you for reaching out. Your message has been successfully sent. I'll get back to you as soon as possible."
      );

      form.current.reset();

      setTimeout(() => {
        setSuccessMessage("");
      }, 5000);
    } catch (error) {
      console.error(error);

      setErrorMessage(
        "Unable to send your message at the moment. Please try again later."
      );

      setTimeout(() => {
        setErrorMessage("");
      }, 5000);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-black py-16 md:py-24 px-4 sm:px-6 md:px-12 overflow-hidden"
    >
      {/* Theme-aligned Pop-up Modals */}
      {(successMessage || errorMessage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 p-6 md:p-8 space-y-6 text-center transform scale-100 transition-transform duration-300 shadow-2xl shadow-cyan-950/40">
            
            {/* Close Button */}
            <button 
              onClick={() => { setSuccessMessage(""); setErrorMessage(""); }}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {successMessage ? (
              <>
                {/* Theme Cyan Success Icon Wrap */}
                <div className="mx-auto w-16 h-16 bg-cyan-400/10 border border-cyan-400/30 rounded-full flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-white text-xl font-bold uppercase tracking-widest font-mono text-cyan-200">Message Sent</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{successMessage}</p>
                </div>
                <button 
                  onClick={() => setSuccessMessage("")}
                  className="w-full bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 font-mono text-xs uppercase tracking-widest py-3 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                >
                  Close Window
                </button>
              </>
            ) : (
              <>
                {/* System Error Notification Option */}
                <div className="mx-auto w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-400">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-white text-xl font-bold uppercase tracking-tight">Delivery Failed</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{errorMessage}</p>
                </div>
                <button 
                  onClick={() => setErrorMessage("")}
                  className="w-full bg-red-500/10 border border-red-500/40 text-red-400 font-mono text-xs uppercase tracking-widest py-3 hover:bg-red-500 hover:text-black transition-all duration-300"
                >
                  Try Again
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] bg-cyan-500/5 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-cyan-400 font-mono tracking-[0.3em] uppercase text-xs sm:text-sm mb-2">
            03. Contact
          </h2>

          <h3 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
            Get In <span className="text-cyan-200">Touch</span>
          </h3>

          <p className="text-gray-400 mt-4 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            I'm currently open to new opportunities and collaborations.
            Whether you have a question or just want to say hi, I'll try my
            best to get back to you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side */}
          <div className="w-full">
            <div className="bg-[#0a0a0a] border border-white/5 p-6 sm:p-8 hover:border-cyan-400/30 transition-all duration-500">
              <h4 className="text-white text-xl sm:text-2xl font-bold mb-6">
                Contact Information
              </h4>

              <div className="space-y-6">
                <a
                  href="mailto:your-email@gmail.com"
                  className="flex items-center gap-4 group overflow-hidden"
                >
                  <div className="w-12 h-12 bg-cyan-400/10 flex-shrink-0 flex items-center justify-center border border-cyan-400/20">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 uppercase font-mono">
                      Email Me
                    </p>
                    <p className="text-gray-200 text-sm sm:text-base truncate">
                      your-email@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex gap-4 pt-2">
                  <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-colors duration-300"
                  >
                    <Github className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                  </a>

                  <a
                    href="https://linkedin.com/in/yourusername"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-colors duration-300"
                  >
                    <Linkedin className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-[#0a0a0a] border border-white/5 p-6 sm:p-8 space-y-6 hover:border-cyan-400/30 transition-all duration-500 w-full"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-500">
                  Full Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Hana Aden"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-500">
                  Email Address
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="hana@example.com"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-gray-500">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can I help you?"
                className="w-full bg-black border border-white/10 px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-cyan-400/10 border border-cyan-400/50 text-cyan-400 font-bold py-3.5 sm:py-4 text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-cyan-400 hover:text-black transition-all duration-500 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;