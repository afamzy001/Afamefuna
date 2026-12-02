import { TbArrowUpRight } from "react-icons/tb";
import profileimg from "../assets/profile.png"
import { GoArrowSwitch } from "react-icons/go";





function About() {
    return (
        <section

            id="about"
            className="overflow-hidden  bg-[#010310] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-32"
        >

            <div className="mx-auto w-full max-w-7xl ">

                {/* Section Header */}
                <div className="mb-12  sm:mb-16">
                    <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#eaecef] sm:text-sm sm:tracking-[0.25em]">
                        About Me
                    </p>

                    <h3 className="max-w-4xl text-3xl font-semibold leading-[1.15] tracking-tight text-[#6180c3] sm:text-4xl md:text-5xl lg:text-6xl">
                        <span className="block font-serif italic font-normal">
                            Hi, I'm a Web Developer, Designer and Innovator.
                        </span>
                        <span className="mt-4 block font-serif text-xl font-normal italic leading-relaxed text-[#eaecee] sm:mt-5 sm:text-2xl md:text-3xl">
                            Passionate about building modern digital experiences and smart
                            business solutions.
                        </span>
                    </h3>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">

                    {/* Text */}
                    <div className="flex flex-col justify-center lg:col-span-8">

                        <p className="text-lg font-medium leading-relaxed text-[#e9ebf0] sm:text-xl md:text-2xl">
                            I tutor beginners in programming, helping students understand
                            coding concepts through practical examples, step-by-step
                            explanations, and hands-on projects. My goal is to make
                            programming easier to understand and give learners the
                            confidence to build their own projects.
                        </p>

                        <div className="mt-6 space-y-4 text-lg leading-7 text-[#e7eaee] sm:mt-8 sm:space-y-5 sm:text-lg sm:leading-8">

                            <p>
                                With experience using tools such as Git, GitHub, and
                                Supabase, I build functional, maintainable, and efficient
                                digital products.
                            </p>

                            <p>
                                Whether it's a business website, an e-commerce platform,
                                or a custom web application, my goal is to create
                                user-friendly experiences that help businesses grow
                                and make a lasting impression.
                            </p>

                        </div>

                        {/* CTA */}
                        <div className="mt-8 sm:mt-10">
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-3 border-b border-[#172033] pb-2 text-xs font-medium uppercase tracking-[0.12em] text-green-600 transition-colors underline sm:text-sm sm:tracking-[0.15em]"
                            >
                                Let's Work Together

                                <GoArrowSwitch
                                    size={17}
                                    className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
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