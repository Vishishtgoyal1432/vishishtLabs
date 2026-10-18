"use client"
import React from "react";
import Link from "next/link";
import { useState } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa6";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

const contactLinks = [
  {
    title: "Email",
    description: "Let's discuss your ideas",
    href: "mailto:hello@vishishtlabs.dev",
    icon: <FaEnvelope />,
  },
  {
    title: "GitHub",
    description: "Explore my code and projects",
    href: "https://github.com/",
    icon: <FaGithub />,
  },
  {
    title: "LinkedIn",
    description: "Connect professionally",
    href: "https://linkedin.com/",
    icon: <FaLinkedinIn />,
  },
];



export default function Page() {

  
  const [FormData, setFormData] = useState({
    name : "",
    email: "" , 
    about:"",
    message:"",
})
  const [isSubmitting, setIsSubmitting] = useState(false);

   // Handle changes in form inputs
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function handleSubmit(e){
    e.preventDefault
    DataTransf()
     if (isSubmitting) return;

  setIsSubmitting(true);

  try {
    // Keep your existing fetch() request here.
    // Check the response and handle success/error.
  } catch (error) {
    console.error(error);
  } finally {
    setIsSubmitting(false);
  }
    // {console.log= FormData}
  }

  // sending form data to DB 
  async function DataTransf(){

    const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(FormData),
  });
  }


  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#0A0A0A] text-white">
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-80 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.04] blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-blue-950/20 to-transparent" />
      </div>

      <div className="mx-auto w-[min(1100px,92%)] pb-24 pt-16 sm:pt-20">
        {/* Hero */}
        <section className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#242424] bg-[#0A0A0A]/80 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#3B82F6]" />
            Get in touch
          </div>

          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s build something
            <br className="hidden sm:block" /> meaningful{" "}
            <span className="text-[#3B82F6]">together.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#A1A1AA] sm:text-lg">
            Have a project in mind, a question, or just want to connect?
            I&apos;m always open to thoughtful conversations.
          </p>
        </section>

        {/* Contact content */}
        <section className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left column */}
          <div className="pt-2">
            <h2 className="text-3xl font-semibold tracking-tight">
              Let&apos;s talk
            </h2>

            <div className="mt-5 h-[2px] w-10 bg-[#3B82F6]" />

            <p className="mt-5 max-w-md leading-7 text-[#A1A1AA]">
              I&apos;m excited to discuss new projects, collaborate on
              interesting ideas, or talk about technology, development,
              and opportunities.
            </p>

            <div className="mt-7 space-y-3">
              {contactLinks.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target={
                    item.title === "Email" ? undefined : "_blank"
                  }
                  rel={
                    item.title === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="group flex items-center gap-4 rounded-xl border border-[#242424] bg-[#111111]/70 p-4 transition-all duration-300 hover:border-[#3B82F6]/60 hover:bg-[#111827]/70"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#242424] bg-[#111111] text-lg text-[#3B82F6] transition-colors group-hover:border-[#3B82F6]/40">
                    {item.icon}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm text-[#A1A1AA]">
                      {item.description}
                    </span>
                  </span>

                  <FiArrowUpRight className="shrink-0 text-xl text-[#3B82F6] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#242424] bg-[#111111]/60 p-4">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#3B82F6]" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Open to opportunities
                </p>
                <p className="mt-1 text-sm leading-6 text-[#A1A1AA]">
                  Freelance projects · Collaborations · Development roles
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Form UI */}
          <div className="rounded-2xl border border-[#3B82F6]/50 bg-gradient-to-br from-[#111827]/80 to-[#0A0A0A] p-5 shadow-[0_0_50px_rgba(37,99,235,0.06)] sm:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Send a message
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
              Tell me a little about what you&apos;re working on.
            </p>

            <form
              className="mt-7 space-y-5"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm text-[#D4D4D8]"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Robert Downey Jr"
                    required
                    className="w-full rounded-lg border border-[#242424] bg-[#0A0A0A]/80 px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#71717A] focus:border-[#3B82F6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-[#D4D4D8]"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-[#242424] bg-[#0A0A0A]/80 px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#71717A] focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="topic"
                  className="mb-2 block text-sm text-[#D4D4D8]"
                >
                  What&apos;s this about?
                </label>

                <select
                  id="about"
                  name="about"
                  onChange={handleChange}
                  defaultValue=""
                  required
                  className="w-full rounded-lg border border-[#242424] bg-[#0A0A0A] px-4 py-3 text-sm text-[#A1A1AA] outline-none transition-colors focus:border-[#3B82F6]"
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option value="project">Project inquiry</option>
                  <option value="freelance">Freelance opportunity</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="job">Full-time opportunity</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm text-[#D4D4D8]"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your idea..."
                  required
                  className="w-full resize-y rounded-lg border border-[#242424] bg-[#0A0A0A]/80 px-4 py-3 text-sm leading-6 outline-none transition-colors placeholder:text-[#71717A] focus:border-[#3B82F6]"
                />
              </div>

              <button
                type="submit"
               
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#3B82F6] px-5 py-3.5 font-medium text-[#60A5FA] transition-all duration-300 hover:bg-[#3B82F6] hover:text-white"
              >
                Send Message
                <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
              </button>

             
            </form>
          </div>
        </section>

        {/* Bottom detail */}
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <div className="flex w-full max-w-md items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#3B82F6]/60" />
            <span className="text-xl text-[#3B82F6]">✦</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#3B82F6]/60" />
          </div>

          <p className="text-sm text-[#A1A1AA]">
            Thoughtful ideas start with a conversation.
          </p>
        </div>
      </div>
    </main>
  );
}
