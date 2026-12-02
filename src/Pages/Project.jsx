import { TbArrowUpRight } from "react-icons/tb";
import projects from "../Data/Project.js"
import { FaGithub } from "react-icons/fa";




function Projects() {

    return (

        <section
            id="projects"
            className="bg-[#010310] px-6 py-24 lg:px-10 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-stone-100">
                            Selected Projects
                        </p>

                        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-green-600 sm:text-5xl md:text-6xl">
                            A selection of
                            <span className="block font-serif italic font-normal">
                                work I'm proud of.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-7 text-stone-100">
                        Here are some of the digital experiences and business solutions
                        I've worked on using modern front-end technologies.
                    </p>
                </div>

                {/* Projects */}
                <div className="mt-20 space-y-24">
                    {projects.map((project, index) => (
                        <article
                            key={project.number}
                            className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"
                        >
                            {/* Project Image */}
                            <div
                                className={`lg:col-span-7 ${index % 2 !== 0 ? "lg:order-2" : ""
                                    }`}
                            >
                                <div className="group relative overflow-hidden bg-[#ddd8cc] rounded-2xl">
                                    <div className="aspect-[16/10]">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-[#172033]/0 transition-all duration-500 group-hover:bg-[#172033]/60">
                                        <a
                                            href={project.liveLink}
                                            className="flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-white text-[#172033] opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                                            aria-label={`View ${project.title}`}
                                        >
                                            <TbArrowUpRight size={22} />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Project Details */}
                            <div
                                className={`lg:col-span-5 ${index % 2 !== 0 ? "lg:order-1" : ""
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium text-[#e1e5ea]">
                                        {project.number}
                                    </span>

                                    <span className="h-px w-8 bg-[#172033]/30" />

                                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-stone-100">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-green-600 md:text-4xl">
                                    {project.title}
                                </h3>

                                <p className="mt-5 text-base leading-8 text-[#e4e7ec]">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-7 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="border border-[#172033]/15 px-3 py-2 text-xs text-[#dee1e6]"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-8 flex flex-wrap gap-6">
                                    {/* <a
                                        href={project.liveLink}
                                        className="group inline-flex items-center gap-2 border-b border-[#172033] pb-2 text-sm font-medium text-[#172033]"
                                    >
                                        Live Project
                                        <TbArrowUpRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a> */}

                                    <a
                                        href={project.githubLink}
                                        className="group inline-flex items-center gap-2 border-b border-[#172033] pb-2 text-sm font-medium text-[#fafbfc]"
                                    >
                                        <FaGithub size={16} />
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-24 border-t border-[#172033]/15 pt-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <p className="text-xl font-medium text-[#edeff4]">
                            Have a project in mind?
                        </p>

                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.15em] text-[#e1e4e9]"
                        >
                            Let's Talk
                            <TbArrowUpRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;