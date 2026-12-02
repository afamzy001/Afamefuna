import { FaArrowDown } from "react-icons/fa6";
import { LuArrowDownToLine } from "react-icons/lu";
import profileimg from "../assets/profile.png";




function Hero() {
    return (
        <>

            <section className="relative isolate min-h-screen overflow-hidden bg-[#faf9f6] px-6 pb-16 pt-32 sm:pt-36 lg:px-10 lg:pt-40">

                {/* Background image */}
                <img
                    src={profileimg}
                    alt="profile.png"
                    aria-hidden="true"
                    className="absolute inset-0 z-0 h-full   w-full object-cover object-center[center-30%]"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 z-10 bg-black/70" />

                {/* Green overlay */}
                <div className="absolute inset-0 z-10 bg-stone-950/20" />

                {/* All your existing content */}
                <div className="relative z-20 mx-auto flex max-w-8xl flex-col justify-center">
                    <div className="mx-auto flex max-w-7xl flex-col justify-center">

                        {/* Small Intro */}
                        <div className="mb-8 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#b4c6ec]" />
                            <p className="text-sm font-medium uppercase tracking-[0.25em] text-green-600">
                                Front-End Developer
                            </p>
                        </div>

                        {/* Main Heading */}
                        <div className="max-w-5xl">
                            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-[#9ca7bf] sm:text-6xl md:text-7xl lg:text-8xl">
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
                                <p className="text-lg leading-8 text-[#dadee4] md:text-xl">
                                    I'm <span className="text-green-600">Afamefuna Innocent Ojinwadi</span>, a Front-End Developer focused on creating modern,
                                    responsive, and user-friendly websites that help businesses
                                    and organizations build a strong digital presence.
                                </p>


                                {/* Buttons */}
                                <div className="mt-8 flex flex-wrap gap-4">
                                    <a
                                        href="/Afamefuna.pdf"
                                        download="Ojinwadi Afamefuna.pdf"
                                        className="group flex items-center gap-3 bg-green-600 px-6 py-4 text-sm font-medium text-black rounded-2xl "
                                    >
                                        Download CV
                                        <LuArrowDownToLine
                                            size={18}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a>

                                    <a
                                        href="#contact"
                                        className="flex items-center gap-3 bg-[#f3f0e8] rounded-2xl  px-6 py-4 text-sm font-medium text-black"
                                    >
                                        Let's Team up
                                        <FaArrowDown
                                            size={18}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a>

                                    {/* Scroll Indicator */}
                                    {/* <div className="flex items-center justify-start gap-4 lg:justify-end">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-stone-100">
                                            <FaArrowDown size={20} className="text-stone-100" />
                                        </div>

                                        <p className="max-w-32 text-xs uppercase tracking-[0.2em] text-[#c3c7cc]">
                                            Explore my work
                                        </p>
                                    </div> */}
                                </div>
                            </div>


                        </div>

                        {/* Decorative Line */}
                        <div className="mt-16 h-px w-full bg-[#172033]/15" />

                        {/* Tech Stack */}
                        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-stone-100">
                            <span>Html</span>
                            <span>Css</span>
                            <span>React</span>
                            <span>JavaScript</span>
                            <span>PHP</span>
                            <span>Tailwind CSS</span>
                            <span>Responsive Design</span>
                            <span>Supabase</span>
                            <span>GitHub</span>
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}

export default Hero;