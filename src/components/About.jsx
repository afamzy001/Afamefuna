import { TbArrowUpRight } from "react-icons/tb";
import profileimg from "../assets/profile.png"





function About() {
    return (
        <section
            // id="about"
            className="bg-[#f3f0e8] px-6 py-24 lg:px-10 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Header */}
                <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#5f6368]">
                            About Me
                        </p>

                        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#172033] sm:text-5xl md:text-6xl">
                            Turning ideas into
                            <span className="block font-serif italic font-normal">
                                meaningful digital experiences.
                            </span>
                        </h2>
                    </div>

                    <span className="hidden h-16 w-16 items-center justify-center rounded-full border border-[#172033]/20 md:flex">
                        <TbArrowUpRight size={22} />
                    </span>
                </div>

                {/* Content */}
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

                    {/* Image */}
                    <div className="lg:col-span-5">
                        <div className="relative overflow-hidden bg-[#ddd8cc]">
                            {/* <div className="aspect-[4/5] ">
                               

                            </div> */}
                            <div className="relative aspect-[4/5] overflow-hidden bg-[#ddd8cc]">
                                <span className="absolute inset-0 flex items-center justify-center text-sm uppercase tracking-[0.2em] text-[#5f6368]">
                                    <img src={profileimg} alt="" className="h-full w-full object-cover rounded" />
                                </span>
                            </div>

                            <div className="absolute bottom-5 left-5 bg-[#faf9f6] px-5 py-3">
                                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#172033]">
                                    Based in Nigeria
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="flex flex-col justify-center lg:col-span-7">
                        <p className="text-2xl font-medium leading-relaxed text-[#172033] md:text-3xl">
                            My approach combines clean code, thoughtful design, and
                            attention to detail. I focus on building digital experiences
                            that are not only visually appealing but also easy to use
                            across every screen size.
                        </p>

                        <div className="mt-8 space-y-5 text-base leading-8 text-[#5f6368]">

                            <p>
                                I work with modern technologies such as React, JavaScript,
                                TypeScript, and Tailwind CSS, git,github, to turn ideas into reliable
                                digital products.
                            </p>

                            <p>
                                Whether it's a business website, an e-commerce platform, or
                                a custom web application, my goal is to create user friendly experiences
                                that help businesses grow and make a lasting impression.
                            </p>
                        </div>

                        {/* CTA */}
                        <div className="mt-10">
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-3 border-b border-[#172033] pb-2 text-sm font-medium uppercase tracking-[0.15em] text-[#172033]"
                            >
                                Let's Work Together

                                <TbArrowUpRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;