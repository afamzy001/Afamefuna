import { TbArrowUpRight } from "react-icons/tb";
// import { FaGithub } from "react-icons/fa";
import virgimg from "../assets/virg.png";
import Estateimg from "../assets/Estate.png";
import lizzyimg from "../assets/lizzy.jpg";
import salesimg from "../assets/sales.jpg";
import amaimg from "../assets/ama.jpg";
import Sipimg from "../assets/Sip.png";

const projects = [
    {
        number: "01",
        title: "Virginia Foundation",
        category: "Charity Organization",
        description: "platform dedicated to supporting individuals in need and creating positive change within communities. Through various outreach initiatives, community support programs, and impactful projects, the foundation works to empower vulnerable people and improve lives.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: virgimg,
        // liveLink: "https://virginiachamberscharityorganisation.vercel.app/",
        // githubLink: "https://github.com/afamzy001/Virginia-Chambers-Charity-Organisation.git",
    },
    {
        number: "02",
        title: "Lizzy-Fragrance",
        category: "shop for perfume lovers",
        description:
            "online shopping platform designed for perfume lovers to discover and shop their favorite fragrances with ease. Explore a wide range of perfume categories, discover the latest new arrivals, save your favorite products to a wishlist, and conveniently manage your shopping cart. Customers can also make enquiries and get assistance for a smooth and enjoyable shopping experience.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: lizzyimg,
        // liveLink: "https://lizzyfragrance.vercel.app/",
        // githubLink: "https://github.com/afamzy001/Clone-Lizzy-Fragrance.git",
    },
    {
        number: "03",
        title: "Sales Record",
        category: "Sales Record Management System",
        description:
            "is a Sales Record Management System designed to help businesses efficiently track and manage their sales data. With a user-friendly interface, it allows users to input, update, and analyze sales records, providing valuable insights for decision-making. Explore our programs, learn about our outreach efforts, and discover how you can support our mission to build stronger and more empowered communities.",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        image: salesimg,
        // amaimgliveLink: "#",
        // githubLink: "#",
    },
    {
        number: "04",
        title: "Ama Bags & Shoes",
        category: "Shop for fashion lovers",
        description:
            "is a modern and professional e-commerce platform for discovering quality fashion products and reliable fashion services. Explore available products for sale, manage your shopping needs, find comfortable bags and shoes, and connect with experienced fashion designers. Browse our service packages, view featured products, and send enquiries to our team for expert assistance with your fashion needs.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: amaimg,
        // liveLink: "#",
        // githubLink: "#",
    },
    {
        number: "05",
        title: "ManGroove Escrow ",
        category: "Escrow Platform to buy,Least And Manage properties",
        description:
            "is a modern and professional Escrow platform for discovering quality properties and reliable real estate services. Explore available properties for sale or lease, manage your property needs, find comfortable BNB rentals, and connect with experienced surveyors. Browse our service packages, view featured projects, and send enquiries to our team for expert assistance with your real estate needs.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: Estateimg,
        // liveLink: "#",
        // githubLink: "#",
    },
    {
        number: "06",
        title: "Kodi Mix & Drink",
        category: "Fresh Fruit Drink",
        description: " your destination for fresh, delicious, and naturally refreshing fruit juices made to order. We carefully blend quality fruits to create flavorful drinks that are perfect for any occasion. Browse our service packages, place your order, and enjoy freshly prepared juice delivered with care.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: Sipimg,
        // liveLink: "#",
        // githubLink: "#",
    },
];

function Projects() {
    return (
        <section
            id="projects"
            className="bg-[#f3f0e8] px-6 py-24 lg:px-10 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#5f6368]">
                            Selected Projects
                        </p>

                        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#172033] sm:text-5xl md:text-6xl">
                            A selection of
                            <span className="block font-serif italic font-normal">
                                work I'm proud of.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-7 text-[#5f6368]">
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
                                <div className="group relative overflow-hidden bg-[#ddd8cc]">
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
                                    <span className="text-sm font-medium text-[#8a8d91]">
                                        {project.number}
                                    </span>

                                    <span className="h-px w-8 bg-[#172033]/30" />

                                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#5f6368]">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-[#172033] md:text-4xl">
                                    {project.title}
                                </h3>

                                <p className="mt-5 text-base leading-8 text-[#5f6368]">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-7 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="border border-[#172033]/15 px-3 py-2 text-xs text-[#5f6368]"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                {/* <div className="mt-8 flex flex-wrap gap-6">
                                    <a
                                        href={project.liveLink}
                                        className="group inline-flex items-center gap-2 border-b border-[#172033] pb-2 text-sm font-medium text-[#172033]"
                                    >
                                        Live Project
                                        <TbArrowUpRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a>

                                    <a
                                        href={project.githubLink}
                                        className="group inline-flex items-center gap-2 border-b border-[#172033] pb-2 text-sm font-medium text-[#172033]"
                                    >
                                        <FaGithub size={16} />
                                        GitHub
                                    </a>
                                </div> */}
                            </div>
                        </article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-24 border-t border-[#172033]/15 pt-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <p className="text-xl font-medium text-[#172033]">
                            Have a project in mind?
                        </p>

                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.15em] text-[#172033]"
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