
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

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

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (href) => {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="fixed top-2 sm:top-3 left-0 z-50 w-full px-1.5 sm:px-3">
      <div className="relative mx-auto max-w-7xl">

        {/* Main Navbar */}
        <div className="flex h-11 sm:h-14 lg:h-18 items-center justify-between rounded-full border border-white/10 bg-[#111113] px-3 sm:px-5 lg:px-8">

          {/* Logo */}
          <div className="shrink-0 text-sm sm:text-lg lg:text-2xl font-bold tracking-tight text-white">
            <Link href="/">VishishtLabs</Link>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-block whitespace-nowrap text-xs lg:text-[15px] font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:!text-white ${
                      link.dashboard
                        ? active
                          ? "!text-[#ff4040]"
                          : "!text-[#d91111]"
                        : active
                          ? "!text-[#507cda]"
                          : "!text-zinc-400"
                    }`}
                  >
                    {link.name}

                    <span
                      className={`absolute left-1/2 -bottom-3 h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-all duration-300 ${
                        active
                          ? "scale-100"
                          : "scale-0 group-hover:scale-100"
                      } ${
                        link.dashboard
                          ? "bg-[#d91111]"
                          : "bg-[#507cda]"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Account and Social Icons */}
          <div className="hidden md:flex shrink-0 items-center gap-2">

            {/* Admin Login */}
            <Link
              href="/admin/login"
              aria-label="Admin Login"
              className={`transition-all duration-300 hover:-translate-y-1 hover:text-white ${
                pathname === "/admin/login"
                  ? "text-[#507cda]"
                  : "text-zinc-400"
              }`}
            >
              <FaRegUser className="size-4 lg:size-5" />
            </Link>

            <span className="text-2xl lg:text-3xl font-extralight text-zinc-500">
              |
            </span>

            {/* GitHub */}
            <Link
              href="https://github.com/Vishishtgoyal1432"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
            >
              <FaGithub className="size-[22px] lg:size-[30px]" />
            </Link>

            <span className="text-2xl lg:text-3xl font-extralight text-zinc-500">
              |
            </span>

            {/* LinkedIn */}
            <Link
              href="https://linkedin.com/in/vishisht-goyal-136819302"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-[#2563EB]"
            >
              <FaLinkedin className="size-[22px] lg:size-[30px]" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="md:hidden flex items-center justify-center size-9 rounded-full text-zinc-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
          >
            {isOpen ? (
              <HiOutlineX className="size-6" />
            ) : (
              <HiOutlineMenuAlt3 className="size-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`md:hidden absolute left-0 top-full mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl transition-all duration-300 ease-in-out ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-1 p-3">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    tabIndex={isOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-white/5 ${
                      link.dashboard
                        ? active
                          ? "text-[#ff4040]"
                          : "text-[#d91111]"
                        : active
                          ? "text-[#507cda] bg-white/5"
                          : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {link.name}

                    {active && (
                      <span
                        className={`size-1.5 rounded-full ${
                          link.dashboard
                            ? "bg-[#d91111]"
                            : "bg-[#507cda]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Divider */}
          <div className="mx-4 h-px bg-white/10" />

          {/* Mobile Social and Admin Section */}
          <div className="flex items-center justify-between px-5 py-4">

            {/* Admin Login */}
            <Link
              href="/admin/login"
              tabIndex={isOpen ? 0 : -1}
              aria-label="Admin Login"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-white ${
                pathname === "/admin/login"
                  ? "text-[#507cda]"
                  : "text-zinc-400"
              }`}
            >
              <FaRegUser className="size-4" />
              Admin Login
            </Link>

            {/* Social Links */}
            <div className="flex items-center gap-5">
              <Link
                href="https://github.com/Vishishtgoyal1432"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
                aria-label="GitHub"
                className="text-zinc-400 transition-all hover:scale-110 hover:text-[#2563EB]"
              >
                <FaGithub className="size-5" />
              </Link>

              <Link
                href="https://linkedin.com/in/vishisht-goyal-136819302"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
                aria-label="LinkedIn"
                className="text-zinc-400 transition-all hover:scale-110 hover:text-[#2563EB]"
              >
                <FaLinkedin className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
