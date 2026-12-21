"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tag } from "./common";
import { PhotographicTruck } from "./photographic-truck";

export function CinematicRoad() {
  const scene = useRef<HTMLElement>(null);
  const drive = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const root = scene.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const truck = root.querySelector<HTMLElement>(".cinematic-truck")!;
      const rims = root.querySelectorAll<HTMLElement>(".truck-rim");
      const backdrop = root.querySelector<HTMLElement>(".cinematic-backdrop")!;
      const track = root.querySelector<HTMLElement>(".cinematic-track")!;
      const wheelTravel = () => {
        const entry = track.clientWidth * 0.44 + truck.clientWidth * 0.5;
        const exit = track.clientWidth * (track.clientWidth < 680 ? 0.1 : 0.22);
        const wheelDiameter = truck.clientWidth * 0.12;
        return ((entry + exit) / (Math.PI * wheelDiameter)) * 360;
      };
      const timeline = gsap.timeline({
        paused: true,
        defaults: { duration: 4.6, ease: "power1.inOut" },
      });
      timeline.fromTo(
        truck,
        {
          x: () => -(track.clientWidth * 0.44 + truck.clientWidth * 0.5),
          xPercent: -50,
        },
        {
          x: () => track.clientWidth * (track.clientWidth < 680 ? 0.1 : 0.22),
          xPercent: -50,
        },
        0,
      );
      timeline.fromTo(
        rims,
        { rotation: 0, xPercent: -50, yPercent: -50 },
        { rotation: wheelTravel, xPercent: -50, yPercent: -50 },
        0,
      );
      timeline.fromTo(
        backdrop,
        { xPercent: 1.5 },
        { xPercent: -1.5, ease: "power2.out" },
        0,
      );
      drive.current = timeline;

      const start = ScrollTrigger.create({
        trigger: root,
        start: "top 75%",
        once: true,
        onEnter: () => timeline.play(),
      });
      const camera = gsap.to(track, {
        yPercent: -2,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      let width = root.clientWidth;
      const resize = new ResizeObserver(() => {
        if (root.clientWidth === width) return;
        width = root.clientWidth;
        const progress = timeline.progress();
        timeline.invalidate().progress(progress);
      });
      resize.observe(root);
      return () => {
        resize.disconnect();
        start.kill();
        camera.kill();
        timeline.kill();
        drive.current = null;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section
      ref={scene}
      className="cinematic-road"
      aria-labelledby="cinematic-title"
    >
      <div className="cinematic-track" aria-hidden="true">
        <div className="cinematic-backdrop">
          <Image src="/images/road-cinematic.webp" alt="" fill sizes="100vw" />
        </div>
        <PhotographicTruck
          className="cinematic-truck"
          sizes="(max-width: 680px) 78vw, 48vw"
        />
      </div>
      <div className="cinematic-shade" aria-hidden="true" />
      <div className="wrap cinematic-copy">
        <div data-reveal>
          <Tag>TRANSPORT IN MOTION</Tag>
          <h2 id="cinematic-title">
            Every mile.
            <br />
            <em>Every move.</em>
          </h2>
          <p>
            From everyday goods to building supplies and materials for your next
            project.
          </p>
          <Link className="text-link light" href="/services">
            Explore our services <ArrowRight size={19} />
          </Link>
        </div>
      </div>
      <div className="wrap cinematic-controls">
        <span aria-label="Illustrative transport scene">
          Trinidad &amp; Tobago
        </span>
        <button
          className="replay-motion"
          type="button"
          onClick={() => drive.current?.restart()}
          aria-label="Replay truck animation"
        >
          <RotateCcw size={17} /> Replay
        </button>
      </div>
    </section>
  );
}
