"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function useProjectAnimations() {
  const container = useRef(null);

  useGSAP(() => {

    const cards = gsap.utils.toArray(".project-card");

    cards.forEach((card) => {

      const image = card.querySelector(".image");
      const number = card.querySelector(".project-number");
      const title = card.querySelector(".project-title");
      const description = card.querySelector(".project-description");
      const badges = card.querySelectorAll(".tech-pill");
      const footer = card.querySelector(".project-footer");

      const tl = gsap.timeline({

        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        }

      });

      // Card
      tl.from(card, {
        y: 70,
        opacity: 0,
        scale: .96,
        duration: .9,
        ease: "expo.out",
      });

      // Image
      tl.from(image, {
        scale: 1.2,
        duration: 1.2,
        ease: "power3.out",
      }, "-=.65");

      // Number
      tl.from(number, {
        y: 20,
        opacity: 0,
        duration: .35,
      }, "-=.8");

      // Title
      tl.from(title, {
        y: 30,
        opacity: 0,
        duration: .5,
      }, "-=.25");

      // Description
      tl.from(description, {
        y: 20,
        opacity: 0,
        duration: .45,
      }, "-=.25");

      // Badges
tl.fromTo(
  badges,
  {
    opacity: 0,
    y: 12,
    scale: 0.8,
  },
  {
    opacity: 1,
    y: 0,
    scale: 1,
    stagger: 0.06,
    duration: 0.35,
    ease: "back.out(1.7)",
    clearProps: "opacity,transform",
  }
);

      // Footer
      tl.from(footer, {
        opacity: 0,
        y: 12,
        duration: .3,
      }, "-=.15");

      // Idle breathing
      gsap.to(card, {
        y: -3,
        duration: gsap.utils.random(3.5, 5),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: gsap.utils.random(.2, 1.5),
      });

    });

  }, { scope: container });

  return container;
}