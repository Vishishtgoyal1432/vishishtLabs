import React from 'react'
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import styles from "./Hero.module.css";
import Horizon from "./Horizon.jsx";
const Hero = () => {
    return (
        <>

            <section id="hero" className=' relative overflow-hidden'>
                <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-5xl flex-col items-center mt-5 px-6 text-center">
                    <div className="mb-3 flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-5 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]"></span>

                        <p className="!m-0 text-sm font-medium !text-zinc-200">
                            Available for Opportunities
                        </p>
                    </div>
                    <h1>
                        Engineering modern
                        <br />
                        digital experiences
                        <br />
                        at  <span className='text-[#3B82F6]'>scale.</span>
                    </h1>

                    <p>
                        Full Stack Developer exploring Cloud & DevOps, focused on
                        building fast, scalable, and reliable software.
                    </p>

                    <div>
                        <Link
                            href="/#projects"
                            className="group mt-5 inline-flex items-center gap-3 rounded-full border border-[#2563EB] bg-[#111113] px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6] hover:bg-[#18181B]"
                        >
                            View Projects

                            <ArrowRight
                                size={20}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                    {/* <div className="relative border  mt-28 flex justify-center overflow-hidden"> */}
                        {/* <div className={styles.arc}></div> */}
                    {/* </div> */}

                    

                    {/* <div className="absolute bottom-0 left-1/2 h-[220px] w-[900px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px]" /> */}
                    <Horizon />
                    

                </div>
            </section>
        </>
    )
}

export default Hero
