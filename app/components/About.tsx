export default function About() {
  return (
    <section id="about" className="py-20 bg-neutral-900/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">About <span className="text-gradient">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Enhanced Visual/Image Profile Card */}
          <div className="relative group mx-auto w-full max-w-[320px] sm:max-w-sm perspective-1000">
            {/* Animated Background Gradient */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-[30px] blur-[10px] opacity-20 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

            {/* Main Card Container */}
            <div className="relative bg-[#0F0F0F] rounded-[30px] p-6 sm:p-8 border border-white/10 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-500">

              {/* Internal Grid/Tech Pattern */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
              }}></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>

              {/* Top Decorative Header */}
              <div className="relative flex justify-between items-center mb-10 pb-4 border-b border-white/5">
                <div className="flex space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.6)]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></span>
                  <span className="text-[10px] font-mono text-cyan-500/70 tracking-widest">SYS.ONLINE</span>
                </div>
              </div>

              {/* Avatar Area */}
              <div className="relative mb-10 flex justify-center">
                {/* Rotating Data Rings */}
                <div className="absolute text-cyan-500/10 w-64 h-64 border border-current rounded-full animate-spin-slow pointer-events-none"></div>
                <div className="absolute text-purple-500/10 w-56 h-56 border border-current border-dashed rounded-full animate-reverse-spin pointer-events-none"></div>

                {/* Main Image Container */}
                <div className="w-48 h-48 rounded-full p-1.5 bg-gradient-to-b from-white/10 to-white/5 relative z-10">
                  <div className="w-full h-full rounded-full bg-black border border-white/10 overflow-hidden relative shadow-2xl group-hover:scale-[1.02] transition-transform duration-500">
                    {/* Placeholder Icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                      <svg className="w-20 h-20 text-gray-700 group-hover:text-cyan-400 transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"></path>
                      </svg>
                    </div>

                    {/* Scanning Effect */}
                    <div className="absolute w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] top-0 animate-scan"></div>
                    <div className="absolute inset-0 bg-cyan-500/5 mix-blend-overlay"></div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-5 bg-[#0F0F0F] border border-white/10 pl-2 pr-4 py-2 rounded-full flex items-center gap-3 shadow-xl z-20 hover:scale-110 transition-transform cursor-default">
                  <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">SV</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white">Frontend UI developer</span>
                  </div>
                </div>
              </div>

              {/* Info Area */}
              <div className="text-center mt-6 space-y-4">
                <h3 className=" text-3xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">Samir Vanpariya</h3>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-purple-500/5 text-purple-400 text-xs font-medium border border-purple-500/10 group-hover:bg-purple-500/10 transition-colors">HTML/CSS</span>
                  <span className="px-3 py-1 rounded-lg bg-cyan-500/5 text-cyan-400 text-xs font-medium border border-cyan-500/10 group-hover:bg-cyan-500/10 transition-colors">React</span>
                  <span className="px-3 py-1 rounded-lg bg-blue-500/5 text-blue-400 text-xs font-medium border border-blue-500/10 group-hover:bg-blue-500/10 transition-colors">Next.js</span>
                </div>

                <div className="pt-6 border-t border-white/5 flex justify-center gap-6 opacity-60 group-hover:opacity-100 transition-opacity">
                  {/* Socials minimal */}
                  {['Ahemdabad, Gujarat '].map((social, i) => (
                    <a key={i} href="#" className="text-xs font-bold hover:text-cyan-400 transition-colors">{social}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Passionate about building <br />
              <span className="text-blue-500">Modern Web Solutions</span>
            </h3>

            <p className="text-gray-400 leading-relaxed text-lg">
              I am a dedicated HTML Developer with a strong focus on building responsive, accessible, and performant websites. I don't just write code; I craft digital experiences that engage users and solve complex problems.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg">
              Through constant learning and adapting to the latest web standards, I ensure every project I touch is built to last and optimized for the future.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="group p-6 rounded-2xl glass-card hover:border-blue-500/30 transition-all text-center md:text-left">
                <h4 className="text-4xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">4+</h4>
                <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="group p-6 rounded-2xl glass-card hover:border-purple-500/30 transition-all text-center md:text-left">
                <h4 className="text-4xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">52+</h4>
                <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Projects Done</p>
              </div>
            </div>

            <div className="pt-4">
              <a href="/images/Samir-Vanapariya-Resume-2026.pdf" target="_blank" download={true} className="inline-flex items-center gap-2 text-white font-semibold group hover:text-blue-400 transition-colors">
                <span>Download Resume</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
