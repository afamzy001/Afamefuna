import { TbArrowUpRight } from "react-icons/tb";
import { MdAttachEmail } from "react-icons/md";
import { FiMapPin } from "react-icons/fi";

function Contact() {
    return (
        <section
            id="contact"
            className="bg-[#172033] px-6 py-24 text-white lg:px-10 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="max-w-4xl">
                    <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-white/60">
                        Get In Touch
                    </p>

                    <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-8xl">
                        Have a project
                        <span className="block font-serif italic font-normal">
                            in mind?
                        </span>
                    </h2>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">
                        Whether you have a new idea, need a professional website, or
                        want to improve an existing digital experience, I'd love to
                        hear from you.
                    </p>
                </div>

                {/* Contact Content */}
                <div className="mt-20 grid gap-16 border-t border-white/15 pt-12 lg:grid-cols-2">

                    {/* Contact Details */}
                    <div>
                        <h3 className="text-2xl font-medium">
                            Let's create something meaningful.
                        </h3>

                        <div className="mt-10 space-y-7">

                            {/* Email */}
                            <a
                                href="mailto:your@email.com"
                                className="group flex items-start gap-5"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                                    <MdAttachEmail size={19} />
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                                        Email
                                    </p>

                                    <p className="mt-2 text-lg group-hover:text-white/70">
                                        afamojinwadi@mail.com
                                    </p>
                                    <p className="mt-2 text-lg group-hover:text-white/70">
                                        contact:09037157074
                                    </p>
                                </div>
                            </a>

                            {/* Location */}
                            <div className="flex items-start gap-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                                    <FiMapPin size={19} />
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                                        Location
                                    </p>

                                    <p className="mt-2 text-lg">
                                        Nigeria
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="space-y-8">

                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-white/60"
                            >
                                Your Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                className="w-full border-b border-white/20 bg-transparent px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-white"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-3 block text-sm text-white/60"
                            >
                                Your Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                className="w-full border-b border-white/20 bg-transparent px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-white"
                            />
                        </div>

                        {/* Project Type */}
                        <div>
                            <label
                                htmlFor="project"
                                className="mb-3 block text-sm text-white/60"
                            >
                                Project Type
                            </label>

                            <select
                                id="project"
                                className="w-full border-b border-white/20 bg-[#172033] px-0 py-4 text-white outline-none focus:border-white"
                            >
                                <option value="">Select a project type</option>
                                <option value="business">Business Website</option>
                                <option value="ecommerce">E-Commerce Website</option>
                                <option value="portfolio">Portfolio Website</option>
                                <option value="web-app">Web Application</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className="mb-3 block text-sm text-white/60"
                            >
                                Tell Me About Your Project
                            </label>

                            <textarea
                                id="message"
                                rows="4"
                                placeholder="Tell me what you would like to build..."
                                className="w-full resize-none border-b border-white/20 bg-transparent px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-white"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="group flex items-center gap-4 bg-white px-7 py-4 text-sm font-medium text-[#172033] transition-colors hover:bg-white/80"
                        >
                            Send Enquiry

                            <TbArrowUpRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Contact;