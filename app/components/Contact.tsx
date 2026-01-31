import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 via-transparent to-transparent -z-10"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Side: Info */}
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
              Let's work <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                together.
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              I'm currently available for freelance projects and open to full-time opportunities.
            </p>

            <div className="space-y-6 pt-8">
              <a href="mailto:hello@example.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-lg shadow-blue-900/20">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <Link
                    href="mailto:samirpatel7095@gmail.com"
                    className="text-xl font-medium text-white"
                  >
                    samirpatel7095@gmail.com
                  </Link>
                  <Link
                    href="tel:7359482658"
                    className="text-xl font-medium text-white"
                  >
                    <br />
                    7359482658
                  </Link>

                </div>
              </a>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-lg shadow-purple-900/20">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-xl font-medium text-white">Ahmedabad, Gujarat</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <form className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden border border-white/10 shadow-2xl animate-fade-in-up delay-200">

            <div className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-blue-400 transition-colors">Name</label>
                  <input type="text" id="name" className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder-transparent focus:bg-transparent" placeholder="John Doe" />
                </div>
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-blue-400 transition-colors">Email</label>
                  <input type="email" id="email" className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder-transparent focus:bg-transparent" placeholder="john@example.com" />
                </div>
              </div>

              <div className="group">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-blue-400 transition-colors">Subject</label>
                <select id="subject" className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors [&>option]:bg-black">
                  <option>General Inquiry</option>
                  <option>Project Proposal</option>
                  <option>Freelance Opportunity</option>
                </select>
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-blue-400 transition-colors">Message</label>
                <textarea id="message" rows={4} className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder-transparent focus:bg-transparent resize-none"></textarea>
              </div>

              <button type="submit" className="relative  w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] group overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send Message
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-sm"></div>
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}
