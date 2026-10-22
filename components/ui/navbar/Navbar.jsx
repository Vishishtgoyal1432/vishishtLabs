
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";

const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/project" },
    { name: "Contact", href: "/contact" },
    {
      name: "DashBoard",
      href: "/redirect",
      dashboard: true,
    },
  ];

  return (
    <nav className="fixed top-2 sm:top-3 left-0 z-50 w-full px-1.5 sm:px-3">
      <div className="mx-auto flex h-11 sm:h-14 lg:h-18 max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#111113] px-2 sm:px-5 lg:px-8">

        {/* Logo */}
        <div className="shrink-0 text-[11px] min-[380px]:text-xs sm:text-lg lg:text-2xl font-bold tracking-tight">
          <Link href="/">VishishtLabs</Link>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center gap-1 min-[380px]:gap-1.5 sm:gap-4 lg:gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative inline-block whitespace-nowrap text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-[15px] font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white ${link.dashboard
                      ? isActive
                        ? "!text-[#ff4040]"
                        : "!text-[#d91111]"
                      : isActive
                        ? "!text-[#507cda]"
                        : "!text-zinc-400"
                    }`}
                >
                  {link.name}

                  {/* Active / Hover Indicator */}
                  <span
                    className={`absolute left-1/2 -bottom-1.5 sm:-bottom-3 h-1 sm:h-1.5 w-1 sm:w-1.5 -translate-x-1/2 rounded-full transition-all duration-300 ${isActive
                        ? "scale-100"
                        : "scale-0 group-hover:scale-100"
                      } ${link.dashboard
                        ? "bg-[#d91111]"
                        : "bg-[#507cda]"
                      }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Account and Social Icons */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">

          {/* Admin Login */}
          <Link
            href="/admin/login"
            aria-label="Admin Login"
            className={`transition-all duration-300 hover:-translate-y-1 hover:text-white ${pathname === "/admin/login"
                ? "text-[#507cda]"
                : "text-zinc-400"
              }`}
          >
            <FaRegUser className="size-3 sm:size-4 lg:size-5" />
          </Link>

          {/* Separator */}
          <span className="text-sm font-extralight sm:text-2xl lg:text-3xl">
            |
          </span>

          {/* GitHub */}
          <Link
            href="https://github.com/Vishishtgoyal1432"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
          >
            <FaGithub className="size-3.5 sm:size-[22px] lg:size-[30px]" />
          </Link>

          {/* Separator */}
          <span className="text-sm font-extralight sm:text-2xl lg:text-3xl">
            |
          </span>

          {/* LinkedIn */}
          <Link
            href="https://linkedin.com/in/vishisht-goyal-136819302"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
          >
            <FaLinkedin className="size-3.5 sm:size-[22px] lg:size-[30px]" />
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
