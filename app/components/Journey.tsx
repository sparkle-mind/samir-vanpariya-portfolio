"use client";

import { useEffect, useRef, useState } from "react";

const experiences = [
    {
        role: "Front-End UI Developer",
        company: "TRooTech Business Solutions Pvt. Ltd.",
        period: "March-24 to  Present",
        description: "Developed scalable and accessible web applications using React.js, Next.js, Material UI,CSS3 improving user engagement by 25% and Lighthouse performance score to 80+.",
        tech: ["React.js", "Next.js", "Material UI", "Tailwind Cross-platform"],
        color: "from-blue-500 to-cyan-400",
    },
    {
        role: "HTML Developer",
        company: "Nectarbits Pvt Ltd.",
        period: "Oct-2023 to Mar-2024",
        description: "Customized and maintained websites, applying SEO best practices, schema markup, and responsive design.",
        tech: ["React", "Custom CSS", "Bootstrap", "SCSS"],
        color: "from-purple-500 to-pink-500",
    },
    {
        role: "HTML Developer",
        company: "Cirkle Studio Pvt. Ltd.",
        period: "June-2022 to Oct-2023",
        description: "Created pixel-perfect user interfaces from Figma designs without using third-party libraries, ensuring clean and accurate layouts.",
        tech: ["HTML", "CSS", "JQuery", "Bootstrap", "SCSS"],
        color: "from-amber-500 to-orange-500",
    },
    {
        role: "Jr. HTML Developer",
        company: "Connect IT Hub.",
        period: "Oct-21 to  May-2022",
        description: "Converted PSD and Figma designs into responsive HTML web pages.Maintained and updated existing websites to ensure full functional.",
        tech: ["HTML", "CSS", "Website Maintainance", "Bootstrap"],
        color: "from-blue-500 to-cyan-400",
    },
];

export default function Journey() {
    const [activeIndices, setActiveIndices] = useState<number[]>([]);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Add to active indices if visible
                        // logic to check individual cards could be here, but for simplicity let's animate the whole section or rely on individual card observers if needed.
                        // simpler approach: CSS animation delays based on full section visibility seems a bit rigid.
                        // Let's attach observer to each item.
                    }
                });
            },
            { threshold: 0.1 }
        );
        // Actually simpler to use a ref for each item
    }, []);

    // Alternative: Simple scroll-triggered animate-in on mount or simple visibility check
    // For robustness, let's use the individual refs approach in valid react style.

    return (
        <section id="journey" className="py-24 relative overflow-hidden" ref={sectionRef}>
            {/* Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-black/90 to-black z-0"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Journey</span></h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
                </div>

                <div className="relative">
                    {/* Vertical Center Line (Desktop) / Left Line (Mobile) */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-blue-500/50 to-transparent"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <TimelineItem key={index} data={exp} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineItem({ data, index }: { data: any, index: number }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);
    const isEven = index % 2 === 0;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`relative flex items-center md:justify-center ${isEven ? 'md:flex-row-reverse' : ''}`}
        >
            {/* Central Node */}
            <div className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 border-black z-20 -translate-x-1/2 transition-all duration-700 delay-300 ${isVisible ? `bg-gradient-to-r ${data.color} scale-100` : 'bg-gray-800 scale-0'}`}>
                <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${data.color} animate-ping opacity-75`}></div>
            </div>

            {/* Spacer for desktop alignment */}
            <div className="hidden md:block w-1/2"></div>

            {/* Card Content */}
            <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isEven ? 'md:-translate-x-20' : 'md:translate-x-20'} translate-x-10`}`}>
                <div className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 relative group hover:border-white/20 transition-all duration-300 hover:-translate-y-1`}>
                    <div className={`absolute top-0 w-full h-1 bg-gradient-to-r ${data.color} left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-gray-300 mb-4 border border-white/5`}>
                        {data.period}
                    </span>

                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                        {data.role}
                    </h3>
                    <h4 className={`text-lg font-medium bg-gradient-to-r ${data.color} bg-clip-text text-transparent mb-4`}>
                        {data.company}
                    </h4>

                    <p className="text-gray-400 mb-6 leading-relaxed text-sm md:text-base">
                        {data.description}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : ''}`}>
                        {data.tech.map((t: string) => (
                            <span key={t} className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold text-gray-500 bg-black/30 rounded border border-white/5">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
