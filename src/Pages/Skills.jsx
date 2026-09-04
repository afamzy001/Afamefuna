




function Skills() {



    const skills = [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "GitHub",

    ];



    return (
        <section
            id="skills"
            className="bg-slate-950 text-white py-24"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

                <div className="text-center">

                    <p className="text-green-400 uppercase tracking-widest">
                        My Skills
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        Technologies I Use
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
                        I enjoy learning modern web technologies and
                        continuously improving my frontend development skills.
                    </p>

                </div>

                <div className="  mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-6 max-w-2xl mx-auto px-4 text-center">

                    {skills.map((skill) => (
                        <div
                            key={skill}
                            className="px-6 py-3  rounded-full bg-slate-800 border border-slate-700 hover:bg-green-400 hover:text-slate-950 hover:border-green-400 transition-all duration-300 font-medium"
                        >
                            {skill}
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Skills;