import Image from "next/image";

export default function Hero() {
  return (
    <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 mt-[40px]">
        <div className="space-y-8">
          <h1 className="text-3xl sm:text-4xl md:text-7xl leading-[1.1] font-bold tracking-tight text-white mb-4 animate-fade-in-up delay-100">
            Crafting Interfaces That Feel  <span className="text-gradient hover:glow-text transition-all duration-300">Effortless</span>
            <br />
            {/* <span className="text-gradient hover:glow-text transition-all duration-300">Experiences </span> That Matter. */}
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200 px-4">
            Frontend UI Developer specializing in accessible, pixel-perfect, and lightning-fast web experiences.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 animate-fade-in-up delay-300 px-4">
            <a
              href="#projects"
              className="relative px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold tracking-wide transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Work
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-sm"></div>
            </a>

            <a
              href="#contact"
              className="relative px-8 py-3 rounded-full group overflow-hidden bg-transparent border border-white/10 transition-all hover:border-white/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-white font-bold tracking-wide group-hover:text-black transition-colors duration-300">
                Contact Me
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-500" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
      <div className="fixed bottom-[70px] right-[50px] z-50 ">
        <a
          href="/images/Samir-Vanapariya-Resume-2026.pdf"
          target="_blank"
          download
          className="inline-flex items-center gap-2 bg-[#fff] px-4 py-3 rounded-md text-white font-semibold shadow-lg hover:bg-blue-400 hover:text-white transition-all"
        >
          <Image src="/images/download.svg" alt="Resume" width={20} height={20} />
        </a>
      </div>
    </div>
  );
}
