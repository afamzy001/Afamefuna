import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { LuFileCode2 } from "react-icons/lu";
import { IoSparklesOutline } from "react-icons/io5";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { TbArrowUpRight } from "react-icons/tb";


const reasons = [

    {
        number: "01",
        icon: HiOutlineDevicePhoneMobile,
        title: "Responsive Development",
        description:
            "I build websites that adapt beautifully to mobile phones, tablets, laptops, and large screens, giving every user a smooth experience.",
    },
    {
        number: "02",
        icon: LuFileCode2,
        title: "Clean & Maintainable Code",
        description:
            "I focus on writing organized, reusable, and maintainable code that makes projects easier to improve and scale over time.",
    },
    {
        number: "03",
        icon: IoSparklesOutline,
        title: "Modern User Experience",
        description:
            "I combine modern design principles with intuitive interactions to create digital experiences that are simple, engaging, and enjoyable to use.",
    },
    {
        number: "04",
        icon: LuBriefcaseBusiness,
        title: "Business-Focused Solutions",
        description:
            "I don't just build websites. I focus on understanding the goal behind a project and creating solutions that help businesses build credibility and connect with their audience.",
    },
];

function WhyMe() {
    return (
        <section
            id="why-me"
            className="bg-[#172033] px-6 py-24 lg:px-10 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
                    <div>
                        <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#d8dce2]">
                            Why Work With Me
                        </p>

                        <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-green-600 sm:text-5xl md:text-6xl">
                            More than just writing
                            <span className="block font-serif italic font-normal">
                                code.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-base leading-8 text-[#d8dce1] lg:justify-self-end">
                        I approach every project with a combination of technical
                        thinking, creativity, and attention to detail. My goal is to
                        create digital experiences that look professional and solve
                        real problems.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="mt-20 grid border border-[#d8dce1]/15 md:grid-cols-2">
                    {reasons.map((reason) => {
                        const Icon = reason.icon;

                        return (
                            <article
                                key={reason.number}
                                className="group rounded-2xl border-b border-[#d8dce1]/15 p-8 transition-colors duration-300 bg-[#f3f0e8] md:p-10 md:odd:border-r"
                            >
                                {/* Top Row */}
                                <div className="flex items-start justify-between">
                                    <span className="text-sm font-medium text-[#8a8d91]">
                                        {reason.number}
                                    </span>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#172033]/15 transition-all duration-300 group-hover:border-[#172033] group-hover:bg-[#172033] group-hover:text-white">
                                        <Icon size={20} strokeWidth={1.7} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="mt-12">
                                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-green-600 md:text-3xl">
                                        {reason.title}
                                    </h3>

                                    <p className="mt-5 max-w-md text-base font-bold leading-7 text-[#5f6368]">
                                        {reason.description}
                                    </p>
                                </div>

                                {/* Bottom Arrow */}
                                <div className="mt-10">
                                    <TbArrowUpRight
                                        size={22}
                                        className="text-[#172033] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WhyMe;