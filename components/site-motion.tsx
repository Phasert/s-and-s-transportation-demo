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
        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
        entrance.fromTo(
          ".hero-image",
          { scale: 1.14, xPercent: 2 },
          {
            scale: 1,
            xPercent: 0,
            duration: 2.6,
            ease: "power2.out",
          },
          0,
        );
        entrance.from(
          ".hero-content > .hero-enter:first-child",
          {
            opacity: 0,
            y: 18,
            duration: 0.7,
            clearProps: "transform,opacity",
          },
          0.2,
        );
        entrance.from(
          ".hero-title-line > *",
          {
            yPercent: 112,
            rotate: 2,
            duration: 1.15,
            stagger: 0.16,
            clearProps: "transform",
          },
          0.3,
        );
        entrance.from(
          ".hero-content > p, .hero-actions",
          {
            opacity: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.15,
            clearProps: "transform,opacity",
          },
          0.85,
        );
        entrance.from(
          ".hero-foot",
          {
            opacity: 0,
            y: 14,
            duration: 0.7,
            clearProps: "transform,opacity",
          },
          1.05,
        );
        gsap.to(".hero-image", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".hero-content", {
          y: -38,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            clearProps: "transform,opacity",
          },
        ),
      );

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((el) => {
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 91%", once: true },
        });
        reveal.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.15,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
        );
        const image = el.querySelector("img");
        if (image) {
          reveal.fromTo(
            image,
            { scale: 1.13 },
            {
              scale: 1,
              duration: 1.5,
              ease: "power2.out",
              clearProps: "transform",
            },
            0,
          );
        }
      });

      const route = document.querySelector(".route-visual");
      if (route) {
        const routeMotion = gsap.timeline({
          scrollTrigger: {
            trigger: route,
            start: "top 88%",
            end: "bottom 44%",
            scrub: 0.5,
          },
          defaults: { ease: "none", duration: 1 },
        });
        routeMotion.to(".vehicle-wheel", { rotation: 720 }, 0);
        routeMotion.fromTo(".route-progress", { scaleX: 0 }, { scaleX: 1 }, 0);
        routeMotion.fromTo(".route-truck", { left: "5%" }, { left: "93%" }, 0);
      }
    });
    return () => media.revert();
  }, [pathname]);
  return null;
}
