"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function useCardHover(container) {
  useGSAP(() => {
    const cards = gsap.utils.toArray(".project-card");

    cards.forEach((card) => {
      const image = card.querySelector(".image");
      const light = card.querySelector(".mouse-light");
      const arrow = card.querySelector(".project-arrow");
      const badges = card.querySelectorAll(".tech-pill");

      const rotateX = gsap.quickTo(card, "rotationX", {
        duration: 0.35,
        ease: "power3.out",
      });

      const rotateY = gsap.quickTo(card, "rotationY", {
        duration: 0.35,
        ease: "power3.out",
      });

      const imageX = gsap.quickTo(image, "x", {
        duration: 0.45,
        ease: "power3.out",
      });

      const imageY = gsap.quickTo(image, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;

        rotateY(px * 8);
        rotateX(-py * 8);

        imageX(px * 12);
        imageY(py * 12);

        light.style.opacity = "1";
        light.style.setProperty("--x", `${x}px`);
        light.style.setProperty("--y", `${y}px`);

        gsap.to(arrow, {
          rotation: 45,
          x: 4,
          y: -4,
          duration: 0.25,
        });

        gsap.to(badges, {
          y: -3,
          stagger: 0.03,
          duration: 0.2,
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.45,
          ease: "power3.out",
        });

        gsap.to(image, {
          x: 0,
          y: 0,
          duration: 0.45,
        });

        gsap.to(light, {
          opacity: 0,
          duration: 0.25,
        });

        gsap.to(arrow, {
          rotation: 0,
          x: 0,
          y: 0,
          duration: 0.25,
        });

        gsap.to(badges, {
          y: 0,
          stagger: 0.02,
          duration: 0.2,
        });
      });
    });
  }, { scope: container });
}