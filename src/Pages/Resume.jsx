import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

function Resume() {
    const experience = [
        {
            title: "Frontend Developer",
            company: "Personal Projects",
            period: "2025 - Present",
            description:
                "Building responsive web applications with React, Tailwind CSS, JavaScript, and APIs.",
        },
        {
            title: "Frontend Development Training",
            company: "Self Learning",
            period: "2024 - Present",
            description:
                "Learning modern frontend development through practical projects and continuous improvement.",
        },
    ];

    const education = [
        {
            title: "Frontend Web Development",
            school: "Online Learning",
            period: "2024 - Present",
            description:
                "Focused on HTML, CSS, JavaScript, React, Git, GitHub and Tailwind CSS.",
        },
    ];

    return (
        <section
            id="resume"
            className="bg-slate-900 text-white py-20 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-green-400 uppercase tracking-[0.2em] font-semibold text-sm">
                        Resume
                    </p>

                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Experience & Education
                    </h2>

                    <p className="mt-5 text-slate-400 leading-8">
                        A summary of my learning journey and practical experience in frontend development.
                    </p>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">

                    {/* Experience */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <FaBriefcase className="text-green-400 text-2xl" />
                            <h3 className="text-2xl font-bold">
                                Experience
                            </h3>
                        </div>

                        {experience.map((item) => (
                            <div
                                key={item.title}
                                className="bg-slate-800 rounded-2xl p-6 mb-6 border border-slate-700 hover:border-green-400 transition"
                            >
                                <h4 className="text-xl font-semibold">
                                    {item.title}
                                </h4>

                                <p className="text-green-400 mt-1">
                                    {item.company}
                                </p>

                                <span className="text-sm text-slate-400">
                                    {item.period}
                                </span>

                                <p className="mt-4 text-slate-300 leading-7">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Education */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <FaGraduationCap className="text-green-400 text-2xl" />
                            <h3 className="text-2xl font-bold">
                                Education
                            </h3>
                        </div>

                        {education.map((item) => (
                            <div
                                key={item.title}
                                className="bg-slate-800 rounded-2xl p-6 mb-6 border border-slate-700 hover:border-green-400 transition"
                            >
                                <h4 className="text-xl font-semibold">
                                    {item.title}
                                </h4>

                                <p className="text-green-400 mt-1">
                                    {item.school}
                                </p>

                                <span className="text-sm text-slate-400">
                                    {item.period}
                                </span>

                                <p className="mt-4 text-slate-300 leading-7">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Resume;