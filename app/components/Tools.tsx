"use client";

import { useState } from "react";

const tools = [
  {
    name: "VS Code",
    category: "Editor",
    color: "group-hover:text-blue-500",
    bgHover: "group-hover:bg-blue-500/10",
    shadow: "group-hover:shadow-blue-500/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 17l6-6-6-6M12 19h8" />
        <path d="M16 9l3 3-3 3" />
      </svg>
    ),
  },
  {
    name: "Figma",
    category: "Design",
    color: "group-hover:text-pink-500",
    bgHover: "group-hover:bg-pink-500/10",
    shadow: "group-hover:shadow-pink-500/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
        <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
        <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
        <path d="M5 19.5A3.5 3.5 0 0 1 8.5 23H12v-7H5v3.5z" />
        <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
      </svg>
    ),
  },
  {
    name: "Git",
    category: "Version Control",
    color: "group-hover:text-orange-600",
    bgHover: "group-hover:bg-orange-600/10",
    shadow: "group-hover:shadow-orange-600/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="6" r="3" />
        <path d="M6 9v3a3 3 0 0 0 3 3h3" />
        <path d="M18 9v3a3 3 0 0 1-3 3h-3" />
        <path d="M12 15V9" />
      </svg>
    ),
  },
  {
    name: "Postman",
    category: "API Testing",
    color: "group-hover:text-amber-500",
    bgHover: "group-hover:bg-amber-500/10",
    shadow: "group-hover:shadow-amber-500/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "Chrome DevTools",
    category: "Debugging",
    color: "group-hover:text-cyan-400",
    bgHover: "group-hover:bg-cyan-400/10",
    shadow: "group-hover:shadow-cyan-400/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="21.17" y1="8" x2="12" y2="8" />
        <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
        <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
      </svg>
    ),
  },
  {
    name: "Terminal",
    category: "Command Line",
    color: "group-hover:text-gray-200",
    bgHover: "group-hover:bg-gray-200/10",
    shadow: "group-hover:shadow-white/50",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="6" y1="21" x2="18" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

export default function Tools() {
  const [hoveredTool, setHoveredTool] = useState<number | null>(null);

  return (
    <section id="tools" className="py-16 md:py-32 relative overflow-hidden bg-black/40">

      {/* Circuit Board Background Pattern */}
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            The specialized weaponry I use to conquer complex development challenges and build robust systems.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredTool(index)}
              onMouseLeave={() => setHoveredTool(null)}
              className={`group relative p-4 sm:p-8 rounded-3xl bg-neutral-900/50 border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:border-white/20`}
            >
              {/* Internal Glow Gradient */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-transparent to-black/80 rounded-3xl`}></div>

              {/* Top Highlight Line */}
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-0 h-px ${tool.bgHover.replace('/10', '')} opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-500 shadow-[0_0_10px_currentColor]`}></div>

              <div className="relative z-10 flex flex-col items-center justify-center gap-6">
                <div className={`relative p-4 rounded-2xl bg-white/5 ring-1 ring-white/10 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3 group-hover:bg-black/40 ${tool.color} group-hover:ring-current group-hover:shadow-[0_0_30px_-5px_currentColor]`}>
                  {tool.icon}
                </div>

                <div className="text-center">
                  <h3 className="text-white font-bold text-base mb-1 group-hover:text-white transition-colors">{tool.name}</h3>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider group-hover:text-gray-400 transition-colors">{tool.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
