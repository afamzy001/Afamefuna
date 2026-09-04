import { FaArrowDown } from "react-icons/fa6";
import { TbArrowUpRight } from "react-icons/tb";

function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#faf9f6] px-6 pb-16 pt-32 sm:pt-36 lg:px-10 lg:pt-40">
            <div className="mx-auto flex max-w-7xl flex-col justify-center">

                {/* Small Intro */}
                <div className="mb-8 flex items-center gap-3">
                    <span className="h-px w-10 bg-[#172033]" />
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#5f6368]">
                        Front-End Developer
                    </p>
                </div>

                {/* Main Heading */}
                <div className="max-w-5xl">
                    <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-[#172033] sm:text-6xl md:text-7xl lg:text-8xl">
                        I build digital
                        <span className="block font-serif italic font-normal">
                            experiences
                        </span>
                        that make an impact.
                    </h1>
                </div>

                {/* Bottom Content */}
                <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-end">

                    {/* Description */}
                    <div className="max-w-xl">
                        <p className="text-lg leading-8 text-[#5f6368] md:text-xl">
                            I'm Afamefuna Innocent Ojinwadi, a Front-End Developer focused on creating modern,
                            responsive, and user-friendly websites that help businesses
                            and organizations build a strong digital presence.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#projects"
                                className="group flex items-center gap-3 bg-[#172033] px-6 py-4 text-sm font-medium text-white hover:bg-[#26334b]"
                            >
                                View My Projects
                                <TbArrowUpRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>

                            <a
                                href="#contact"
                                className="flex items-center gap-3 border border-[#172033]/30 px-6 py-4 text-sm font-medium text-[#172033] hover:border-[#172033] hover:bg-white"
                            >
                                Let's Work Together
                            </a>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="flex items-center justify-start gap-4 lg:justify-end">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#172033]/20">
                            <FaArrowDown size={20} />
                        </div>

                        <p className="max-w-32 text-xs uppercase tracking-[0.2em] text-[#5f6368]">
                            Explore my work
                        </p>
                    </div>
                </div>

                {/* Decorative Line */}
                <div className="mt-16 h-px w-full bg-[#172033]/15" />

                {/* Tech Stack */}
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-[#5f6368]">
                    <span>Html</span>
                    <span>Css</span>
                    <span>React</span>
                    <span>JavaScript</span>
                    <span>TypeScript</span>
                    <span>Bootstrap</span>
                    <span>Tailwind CSS</span>
                    <span>Responsive Design</span>
                    <span>Node.js</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;