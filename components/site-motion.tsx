"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SiteMotion() {
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector(".hero");
      if (hero) {
        gsap.fromTo(
          ".hero-image",
          { scale: 1.09 },
          { scale: 1, duration: 1.8, ease: "power2.out" },
        );
        gsap.from(".hero-enter", {
          y: 34,
          opacity: 0,
          stagger: 0.13,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
        gsap.to(".hero-image", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .forEach((el) =>
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 91%", once: true },
              clearProps: "transform,opacity",
            },
          ),
        );
      gsap.utils
        .toArray<HTMLElement>("[data-image-reveal]")
        .forEach((el) =>
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.95,
              ease: "power3.inOut",
              scrollTrigger: { trigger: el, start: "top 91%", once: true },
              clearProps: "clipPath",
            },
          ),
        );
      const route = document.querySelector(".route-visual");
      if (route) {
        gsap.to(".vehicle-wheel", {
          rotation: 720,
          ease: "none",
          scrollTrigger: {
            trigger: route,
            start: "top 88%",
            end: "bottom 44%",
            scrub: 0.5,
          },
        });
        gsap.fromTo(
          ".route-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: route,
              start: "top 88%",
              end: "bottom 44%",
              scrub: 0.5,
            },
          },
        );
        gsap.fromTo(
          ".route-truck",
          { left: "5%" },
          {
            left: "93%",
            ease: "none",
            scrollTrigger: {
              trigger: route,
              start: "top 88%",
              end: "bottom 44%",
              scrub: 0.5,
            },
          },
        );
      }
    });
    return () => media.revert();
  }, [pathname]);
  return null;
}
