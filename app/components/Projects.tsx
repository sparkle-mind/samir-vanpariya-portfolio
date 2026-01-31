import Link from "next/link";

const projects = [
  {
    title: "Legalspace",
    description: "The AI-powerd platform transforming the Indian legal ecosystem. this project leverages ReactJS for building a fast, dynamic, and interactive user interface, while Material UI (MUI) is used to ensure a clean, consistent, and responsive design across all devices.",
    tags: ["Neaxt.js", "Material UI", "SCSS"],
    color: "from-blue-600 to-cyan-400",
    url: "https://legalspace.ai/",
  },
  {
    title: "On Time Bride",
    description: "Effortless Wedding Planning Web App - Streamline Your Wedding Experience with On Time Bride.",
    tags: ["React.js", "Material UI", "SCSS"],
    color: "from-purple-600 to-pink-500",
    url: "https://www.ontimebride.com/",
  },
  {
    title: "Steve Madden",
    description: "The site runs on the Shopify e-commerce platform, a widely used PHP-based ecommerce solution with built-in catalog, cart, and checkout functions.",
    tags: ["Shopify", "Custom CSS"],
    color: "from-emerald-500 to-teal-400",
    url: "https://stevemadden.in/",
  },
   {
    title: "Level Up",
    description: "The site runs on the Shopify e-commerce platform, a widely used PHP-based ecommerce solution with built-in catalog, cart, and checkout functions.",
    tags: [" PHP", "Jquery", "Bootstrap"],
    color: "from-emerald-500 to-teal-400",
    url: "https://skillupwithlevelup.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Work</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A selection of projects that showcase my passion for building clean, efficient, and user-centric web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative h-[450px] rounded-3xl bg-neutral-900 border border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 origin-center hover:-translate-y-2 perspective-1000"
            >
              {/* Browser Window Header */}
              <div className="absolute top-0 left-0 right-0 h-10 bg-black/40 backdrop-blur-md flex items-center px-4 space-x-2 z-20 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <div className="ml-4 text-[10px] text-gray-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  localhost:3000
                </div>
              </div>

              {/* Project Preview (Abstract) */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>

              {/* Grid Pattern Overlay */}
              <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>

              {/* Content Container */}
              <div className="absolute inset-0 p-8 pt-16 flex flex-col justify-between">
                {/* Top Content */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/20 transition-colors">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium text-white/70 bg-black/30 rounded-full border border-white/5 backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200">
                    <Link href={project.url} className="flex-1 relative py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-center text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] group/btn overflow-hidden">
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        View Project
                        <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 hover:backdrop-blur-sm"></div>
                    </Link>

                    <a href="#" className="flex-1 relative py-3 rounded-xl group/btn overflow-hidden bg-transparent border border-white/10 transition-all hover:border-white/30 text-white text-sm font-bold text-center">
                      <span className="relative z-10 flex items-center justify-center gap-2 group-hover/btn:text-black transition-colors duration-300">
                        Code
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
