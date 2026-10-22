"use client"
import { useState } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { stackData } from "./stackData";

export default function About() {
    const [showNext, setShowNext] = useState(false);
    return (
        <div className="w-full min-w-0 overflow-x-clip">
            {/* ================= HERO ================= */}

            <section className="mx-auto flex w-full max-w-7xl min-w-0 flex-col items-center px-4 pt-24 sm:px-6 sm:pt-32">
                {/* Badge */}
                <div className="mb-5 flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-5 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-200">
                        About
                    </p>
                </div>
                {/* Heading */}
                <h1 className="max-w-5xl text-center text-5xl font-semibold leading-tight lg:text-8xl">
                    Who I am beyond
                    <br />
                    the{" "}
                    <span className="text-[#3B82F6]">
                        code.
                    </span>
                </h1>
                {/* Description */}
                <p className="mt-8 max-w-3xl text-center text-lg leading-9 text-zinc-400">
                    I'm Vishisht Goyal, a Full Stack Developer who enjoys turning ideas into thoughtful digital experiences.
                    Alongside building modern web applications, I'm exploring Cloud
                    and DevOps to create software that's scalable, reliable, and built for the future.
                    <br />
                    I enjoy solving problems, learning new technologies,
                    and creating software that feels as good as it works.
                </p>
                {/* Premium Divider */}
                <div className="mt-16 flex w-full max-w-3xl items-center">
                    <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-zinc-700"></div>
                    <div className="mx-8 p-2">
                        <Sparkles
                            size={18}
                            className="text-[#3B82F6] drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                    </div>
                    <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#3B82F6]/30 to-zinc-700"></div>
                </div>
            </section>
            {/* ================= WHO I AM ================= */}
            <section className="mx-auto grid w-full max-w-7xl min-w-0 grid-cols-1 items-center gap-12 px-4 py-16 sm:gap-20 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-28">
                {/* Left */}
                <div className="relative">
                    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]">
                        <Image
                            src="/profile.jpg"
                            alt="Vishisht Goyal"
                            width={300}
                            height={300}
                            className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                        />
                    </div>
                    {/* Glow */}
                    <div className="absolute -bottom-10 -right-10 -z-10 h-40 w-40 rounded-full bg-[#3B82F6]/10 blur-[90px]" />
                </div>
                {/* Right */}
                <div>
                    {/* Badge */}
                    <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-5 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-200">
                            Who I Am
                        </p>
                    </div>
                    {/* Heading */}
                    <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                        A developer with curiosity
                        <br />
                        and a <span className="text-[#3B82F6]">builder's mindset.</span>
                    </h2>
                    {/* Paragraph */}
                    <p className="mt-8 text-lg leading-9 text-zinc-400">
                        My journey into technology began with curiosity—
                        breaking things, fixing them, and understanding how they
                        worked. Over time, that curiosity evolved into a passion
                        for creating digital products that solve real problems.
                    </p>
                    <p className="mt-6 text-lg leading-9 text-zinc-400">
                        Today, I build full stack applications while exploring
                        Cloud and DevOps to understand the complete software
                        lifecycle. I enjoy learning continuously and believe that
                        great software is built with clean code, consistency,
                        and attention to detail.
                    </p>
                    {/* Quote */}
                    <div className="mt-10 flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                        <p className="text-zinc-300 italic">
                            Always learning. Always building.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= ENGINEERING STACK ================= */}

            <section className="mx-auto w-full max-w-7xl min-w-0 px-4 pt-12 pb-2 sm:px-6 sm:pt-28 sm:pb-6">

                {/* Badge */}
                <div className="mb-5 flex justify-center">
                    <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-5 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-200">
                            Engineering Stack
                        </p>
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-center text-3xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
                    From the first line of code
                    <br />
                    to <span className="text-[#3B82F6]">cloud deployment.</span>
                </h2>

                {/* Description */}
                <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-9 text-zinc-400">
                    Every project follows a journey—from writing clean code to deploying
                    scalable applications. These are the technologies that power my workflow.
                </p>

                <div className="mt-12 grid grid-cols-2 items-stretch gap-4 sm:mt-16 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                    {stackData.map((tech) => {
                        const Icon = tech.icon;

                        return (
                            <div
                                key={tech.title}
                                className="group rounded-3xl border border-white/10 bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:shadow-[0_0_40px_rgba(59,130,246,.15)]"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <Icon className="mb-5 text-5xl text-zinc-300 transition duration-300 group-hover:text-[#3B82F6]" />

                                    <h3 className="text-lg font-semibold">
                                        {tech.title}
                                    </h3>
                                </div>
                            </div>
                        );
                    })}
                    {/* Special Card */}

                    {/* Special Card */}
                    <div
                        className="group relative min-h-40 overflow-hidden rounded-3xl border border-dashed border-white/20 bg-[#111111] p-5 transition-all duration-500 hover:border-[#3B82F6]/50 hover:shadow-[0_0_40px_rgba(59,130,246,.15)]"
                        onClick={() => setShowNext((prev) => !prev)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={showNext}
                        aria-label={showNext ? "Show What's Next" : "Show Next Journey"}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                setShowNext((prev) => !prev);
                            }
                        }}
                    >
                        {/* Front Face */}
                        <div
                            className={`flex min-h-32 flex-col items-center justify-center transition-all duration-500 sm:group-hover:-translate-y-6 sm:group-hover:opacity-0 ${showNext
                                    ? "-translate-y-6 opacity-0"
                                    : "translate-y-0 opacity-100"
                                }`}
                        >
                            <span className="text-6xl font-light text-zinc-500">
                                ✦
                            </span>

                            <h3 className="mt-5 text-lg font-semibold">
                                What's Next?
                            </h3>

                            <p className="mt-1 text-xs text-zinc-500 sm:hidden">
                                Tap to explore
                            </p>
                        </div>

                        {/* Hidden Face */}
                        <div
                            className={`absolute inset-0 flex flex-col items-center justify-center px-3 transition-all duration-500 sm:translate-y-6 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 ${showNext
                                    ? "translate-y-0 opacity-100"
                                    : "pointer-events-none translate-y-6 opacity-0"
                                }`}
                        >
                            <ArrowUpRight className="h-10 w-10 text-[#3B82F6]" />

                            <h3 className="text-lg font-semibold">
                                Next Journey
                            </h3>

                            <p className="mt-2 text-center text-xs leading-6 text-zinc-400">
                                Cloud & DevOps
                                <br />
                                Docker • AWS
                                <br />
                                Kubernetes
                            </p>

                            <p className="mt-1 text-xs text-zinc-500 sm:hidden">
                                Tap to go back
                            </p>
                        </div>
                    </div>

                </div>

            </section>


            {/* ================= CLOSING QUOTE ================= */}

            <section
                id="closing-quote"
                className="relative z-10 mx-auto mt-6 mb-10 w-full max-w-7xl px-4 sm:mt-10 sm:mb-16 sm:px-6"
            >
                <div className="mx-auto max-w-4xl text-center">
                    <div className="mx-auto mb-6 h-px w-20 bg-gradient-to-r from-transparent via-[#3B82F6]/50 to-transparent sm:mb-8 sm:w-32" />

                    <blockquote className="text-lg font-medium italic leading-relaxed text-zinc-200 sm:text-2xl lg:text-3xl">
                        “I'd rather understand the entire journey of software than master just one stop along the way.”
                    </blockquote>

                    <p className="mt-5 text-xs uppercase tracking-[0.15em] text-zinc-500 sm:mt-6 sm:text-sm sm:tracking-[0.2em]">
                        — Vishisht Goyal
                    </p>
                </div>
            </section>


        </div>
    );
}