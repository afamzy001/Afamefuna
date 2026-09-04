import { FaGithub } from "react-icons/fa";
import { TbArrowUpRight } from "react-icons/tb";
import { FaInstagram } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io";

function Footer() {
    return (
        <footer className="bg-[#172033] px-6 pb-8 text-white lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Top Footer */}
                <div className="border-t border-white/15 py-16">
                    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

                        {/* Brand */}
                        <div>
                            <h2 className="text-3xl font-semibold tracking-tight">
                                Afamzy
                            </h2>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                                Front-End Developer creating modern, responsive, and
                                user-focused digital experiences for businesses and brands.
                            </p>
                        </div>

                        {/* Navigation */}
                        <div>
                            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                                Navigation
                            </p>

                            <div className="flex flex-col items-start gap-4">
                                <a
                                    href="#about"
                                    className="text-sm text-white/70 hover:text-white"
                                >
                                    About Me
                                </a>

                                <a
                                    href="#why-me"
                                    className="text-sm text-white/70 hover:text-white"
                                >
                                    Why Me
                                </a>

                                <a
                                    href="#projects"
                                    className="text-sm text-white/70 hover:text-white"
                                >
                                    My Projects
                                </a>

                                <a
                                    href="#contact"
                                    className="text-sm text-white/70 hover:text-white"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                                Connect
                            </p>

                            <div className="flex flex-wrap gap-3">

                                <a
                                    href="#"
                                    aria-label="GitHub"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:bg-white hover:text-[#172033]"
                                >
                                    <FaGithub size={18} />
                                </a>

                                <a
                                    href="#"
                                    aria-label="LinkedIn"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:bg-white hover:text-[#172033]"
                                >
                                    <IoLogoLinkedin size={18} />
                                </a>

                                <a
                                    href="#"
                                    aria-label="Instagram"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:bg-white hover:text-[#172033]"
                                >
                                    <FaInstagram size={18} />
                                </a>
                            </div>

                            <a
                                href="#contact"
                                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium"
                            >
                                Start a Conversation
                                <TbArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {new Date().getFullYear()} Afamzy. All rights reserved.
                    </p>

                    <p>
                        Designed & Built with React + Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;