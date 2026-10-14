import React from 'react'
import ImpressionCard from "./ImpressionCard";
import { cards } from "./ImpresssionData";
import { Sparkles } from "lucide-react";
import { Rocket ,Terminal  , Code2} from "lucide-react";
const Impression = () => {
    return (
        <>
            <section >
                <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pt-28">


                    <div className="mb-3 flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-5 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]"></span>

                        <p className="!m-0 text-sm font-medium !text-zinc-200">
                            DISCOVER
                        </p>
                    </div>
                    <h1 className='text-center !text-[45px]'>
                        Every project tells a <span className='text-[#3B82F6]'>story.</span>

                    </h1>

                    <p className="mt-2 text-center max-w-4xl">
                        You've seen how I think and build.

                        <br />

                        Now explore the work I've crafted, the technologies I use,
                        the journey that shaped me, and the person behind it all.
                    </p>

                    <div className="mt-14 grid w-full max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
                        {cards.map((card) => (
                            <ImpressionCard
                                key={card.title}
                                title={card.title}
                                description={card.description}
                                icon={card.icon}
                                href={card.href}
                            />
                        ))}
                    </div>
                    {/* <div> */}
                    <div className="mt-20  flex w-full max-w-5xl items-center">
                        <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#2563EB]/30 to-zinc-700"></div>

                        <div className="mx-8 p-2">
                            <Sparkles
                                size={20}
                                className="text-[#3B82F6] drop-shadow-[0_0_8px_rgba(37,99,235,0.8)]"
                            />
                        </div>

                        <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#2563EB]/30 to-zinc-700"></div>
                    </div>
                    {/* </div> */}
                    <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#111113] px-6 py-3">
                        <Code2 
                            size={18}
                            className="text-[#3B82F6]"
                        />

                        <p className="text-sm font-medium text-zinc-300">
                            Building the future, <span className="text-[#3B82F6]">one commit at a time.</span>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Impression
