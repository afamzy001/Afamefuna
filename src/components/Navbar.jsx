import { useState } from "react";
import logooimg from "../assets/logoo.jpg";
import { TbArrowUpRight } from "react-icons/tb";
import { LuX } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { Link } from "react-router-dom";




export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false)
    }



    return (

        <header className="fixed top-0 left-0 z-50 w-full bg-[#172033] backdrop-blur-md border-b border-[#172033]/10">

            <nav className="mx-auto flex max-w-8xl items-center justify-between px-6 py-2 lg:px-10">

                {/* Logo */}
                <Link to="/" onClick={closeMenu} className="flex items-center">
                    <img
                        src={logooimg}
                        alt="Afamzy"
                        className="h-16 w-auto object-contain bg-#fbfaf7] rounded-2xl"
                    />
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden items-center gap-10 md:flex" >

                    <Link to="/about"
                        className="text-sm font-medium text-stone-100 border border-[#172033]/30 rounded px-5 py-3 text-sm font-medium text-[#172033] hover:bg-[#172033] hover:text-white"
                    >
                        About Me
                    </Link>

                    <Link to="/whyme"
                        className="text-sm font-medium text-stone-100 border border-[#172033]/30 rounded px-5 py-3 text-sm font-medium text-[#172033] hover:bg-[#172033] hover:text-white"
                    >
                        Why Me
                    </Link>

                    <Link to="/projects"
                        className="text-sm font-medium text-stone-100 border border-[#172033]/30 rounded px-5 py-3 text-sm font-medium text-[#172033] hover:bg-[#172033] hover:text-white"
                    >
                        My Projects
                    </Link>

                    <Link to="/contact"
                        className="text-sm font-medium text-stone-100 border border-[#172033]/30 rounded px-5 py-3 text-sm font-medium text-[#172033] hover:bg-[#172033] hover:text-white"
                    >
                        Contact
                    </Link>

                </ul>

                {/* Desktop CTA */}
                <a
                    href="https://wa.me/2349061524248"
                    className="hidden items-center gap-3 border border-[#172033]/30 rounded px-5 py-3 text-sm font-medium text-white hover:bg-[#172033] hover:text-white md:flex"
                >
                    Let's Chat Now
                    <TbArrowUpRight size={16} />
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-[#d3d9e5] md:hidden"
                    aria-label={isOpen ? "closeMenu" : "openMenu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <LuX size={28} /> : <IoMenu size={26} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <div
                className={`overflow-hidden border-t border-[#172033]/10 bg-[#faf9f6] transition-all duration-300 lg:hidden ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="mx-auto flex max-w-7xl flex-col px-6 py-6">

                    <Link to="/about"
                        className="border-b border-[#172033]/10 py-4 text-base font-medium text-[#172033]"
                    >
                        About Me
                    </Link>
                    <Link to="/whyme"
                        className="border-b border-[#172033]/10 py-4 text-base font-medium text-[#172033]"
                    >
                        Why Me
                    </Link>
                    <Link to="/about"
                        className="border-b border-[#172033]/10 py-4 text-base font-medium text-[#172033]"
                    >
                        About Project
                    </Link>
                    <Link to="/contact"
                        className="border-b border-[#172033]/10 py-4 text-base font-medium text-[#172033]"
                    >
                        Contact
                    </Link>

                    <a
                        href="https://wa.me/2349061524248"
                        onClick={closeMenu}
                        className="mt-6 flex items-center justify-center gap-2 bg-[#172033] px-5 py-4 text-sm font-medium text-white"
                    >
                        Let's chat on Whatsaap
                        <TbArrowUpRight size={17} />
                    </a>
                </ul>
            </div>
        </header >
    );
}