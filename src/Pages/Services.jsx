import { FaCode, FaPaintBrush, FaMobileAlt, FaRocket, FaTools, FaSearch, } from "react-icons/fa";
import { motion } from "motion/react";

function Services() {
    const services = [
        {
            icon: <FaCode />,
            title: "Web Development",
            description:
                "Building responsive and modern websites with React and Tailwind CSS.",
        },
        {
            icon: <FaPaintBrush />,
            title: "UI/UX Design",
            description:
                "Designing clean, user-friendly interfaces with a focus on usability.",
        },
        {
            icon: <FaMobileAlt />,
            title: "Responsive Design",
            description:
                "Ensuring websites work beautifully on mobile, tablet, and desktop.",
        },
        {
            icon: <FaRocket />,
            title: "Performance",
            description:
                "Optimizing websites for speed and an excellent user experience.",
        },
        {
            icon: <FaSearch />,
            title: "SEO",
            description:
                "Building websites with search engine optimization best practices.",
        },
        {
            icon: <FaTools />,
            title: "Maintenance",
            description:
                "Keeping websites secure, updated, and running smoothly.",
        },
    ];

    return (
        <section
            id="services"
            className="bg-slate-900 text-white py-16 md:py-20 lg:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto">

                    <p className="text-green-400 uppercase tracking-[0.2em] font-semibold text-sm">
                        My Services
                    </p>

                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        What I Can Do
                    </h2>

                    <p className="mt-5 text-slate-400 text-base sm:text-lg leading-8">
                        I create modern, responsive and user-friendly websites that
                        provide excellent experiences across all devices.
                    </p>

                </div>

                {/* Cards */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">

                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-green-400 hover:-translate-y-2 transition-all duration-300"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                            }}
                        >

                            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-3xl text-green-400 group-hover:bg-green-400 group-hover:text-slate-900 transition">
                                {service.icon}
                            </div>

                            <h3 className="mt-6 text-xl sm:text-2xl font-semibold">
                                {service.title}
                            </h3>

                            <p className="mt-4 text-slate-400 leading-7 text-sm sm:text-base">
                                {service.description}
                            </p>

                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Services;