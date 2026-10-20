import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import Image from "next/image";
const Navbar = () => {
    return (


        <nav className="fixed top-3 left-0 z-50 w-full ">
            {/* <nav className="h-18 w-[70%] border flex items-center justify-around fixed top-0 left-0 z-50 "> */}
            <div className="mx-auto  bg-[#111113] flex h-18 max-w-7xl items-center justify-between rounded-full border border-white/10 px-8">




                <div className="text-2xl font-bold tracking-tight">
                    <Link href="/">VishishtLabs</Link>
                </div>

                <ul className="flex items-center gap-8">
                    <li><Link className="group relative inline-block text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white "
                        href="/">Home

                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda] transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li>

                    <li><Link className="group relative  inline-block text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/about">About
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li>

                    <li><Link className="group relative inline-block  text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/project">Projects
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li>
                    {/*                     
                    <li><Link className="group relative inline-block  text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/#skills">Skills
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li> */}

                    {/* <li><Link className="group relative  inline-block text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/#journey">Journey
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li> */}

                    <li><Link className="group relative inline-block  text-[15px] font-medium !text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/contact">Contact
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#507cda]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li>
                    <li><Link className="group relative  inline-block text-[15px] font-medium !text-[#d91111] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white"
                        href="/redirect">DashBoard
                        <span className="absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#d91111]  transition-all duration-300 group-hover:scale-100"></span>
                    </Link></li>

                </ul>

                <div className="flex items-center gap-2 text-xl">
                    <Link href="/admin/login">
                        <FaRegUser size={20} />
                    </Link>
                    <div className="font-extralight text-3xl">
                        |
                    </div>
                    <Link
                        href="https://github.com/yourusername"
                        target="_blank"
                        aria-label="GitHub"
                        className="text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
                    >
                        <FaGithub size={30} />
                    </Link>
                    <div className="font-extralight text-3xl">
                        |
                    </div>

                    <Link
                        href="https://linkedin.com/in/yourusername"
                        target="_blank"
                        aria-label="LinkedIn"
                        className="text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
                    >
                        <FaLinkedin size={30} />
                    </Link>
                </div>
            </div>
        </nav>


    );
};

export default Navbar;