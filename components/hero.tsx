"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, MapPin, Pause, Play, RotateCcw, Truck } from "lucide-react";
import gsap from "gsap";
import { CTA, Tag } from "./common";
import { PhotographicTruck } from "./photographic-truck";

type Playback = "playing" | "paused" | "complete";

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const drive = useRef<gsap.core.Timeline | null>(null);
  const [playback, setPlayback] = useState<Playback>("playing");

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const truck = root.querySelector<HTMLElement>(".hero-driving-truck")!;
      const rims = truck.querySelectorAll<HTMLElement>(".truck-rim");
      const backdrop = root.querySelector<HTMLElement>(
        ".hero-driving-backdrop",
      )!;
      const foreground = root.querySelector<HTMLElement>(
        ".hero-driving-foreground img",
      )!;
      const startX = () => -root.clientWidth * 0.52;
      const endX = () =>
        Math.min(
          root.clientWidth * (root.clientWidth < 680 ? 0.035 : 0.21),
          (root.clientWidth - truck.clientWidth) / 2 -
            (root.clientWidth < 680 ? 6 : 28),
        );
      const wheelTravel = () => {
        const distance = endX() - startX() + root.clientWidth * 0.08;
        return (distance / (Math.PI * truck.clientWidth * 0.12)) * 360;
      };
      const timeline = gsap.timeline({
        paused: true,
        defaults: { duration: 5.8, ease: "sine.inOut" },
        onStart: () => setPlayback("playing"),
        onComplete: () => setPlayback("complete"),
      });

      // The camera pans against the direction of travel; the near asphalt
      // moves faster than the distant hills, preserving the depth of the shot.
      timeline.fromTo(
        backdrop,
        {
          xPercent: 4,
          scale: 1.055,
        },
        {
          xPercent: -4,
          scale: 1,
          ease: "sine.inOut",
        },
        0,
      );
      timeline.fromTo(
        foreground,
        {
          xPercent: 7,
        },
        {
          xPercent: -7,
        },
        0,
      );
      timeline.fromTo(
        truck,
        {
          x: startX,
          xPercent: -50,
        },
        {
          x: endX,
          xPercent: -50,
        },
        0,
      );
      timeline.fromTo(
        rims,
        { rotation: 0, xPercent: -50, yPercent: -50 },
        {
          rotation: wheelTravel,
          xPercent: -50,
          yPercent: -50,
        },
        0,
      );

      // A subtle suspension movement makes the truck respond to the road
      // without changing the wheel position relative to the ground.
      timeline.fromTo(
        truck,
        { y: 0 },
        {
          y: -1.5,
          duration: 0.29,
          repeat: 17,
          yoyo: true,
          ease: "sine.inOut",
        },
        0.25,
      );
      timeline.to(truck, { y: 0, duration: 0.33 }, 5.47);

      drive.current = timeline;
      timeline.play(0);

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
        timeline.kill();
        drive.current = null;
      };
    });
    return () => media.revert();
  }, []);

  function controlPlayback() {
    const timeline = drive.current;
    if (!timeline) return;
    if (timeline.progress() >= 1) {
      timeline.restart();
      setPlayback("playing");
    } else if (timeline.paused()) {
      timeline.play();
      setPlayback("playing");
    } else {
      timeline.pause();
      setPlayback("paused");
    }
  }

  const controlLabel =
    playback === "playing"
      ? "Pause"
      : playback === "paused"
        ? "Play"
        : "Replay";
  const ControlIcon =
    playback === "playing" ? Pause : playback === "paused" ? Play : RotateCcw;

  return (
    <section className="hero hero-driving">
      <div
        className="hero-image hero-driving-shot"
        ref={stage}
        aria-hidden="true"
      >
        <div className="hero-driving-backdrop">
          <picture>
            <source
              media="(max-width: 680px)"
              srcSet="/images/hero-road-mobile.webp"
            />
            <Image
              src="/images/hero-road-scene.webp"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </picture>
        </div>
        <div className="hero-driving-foreground">
          <Image
            src="/images/hero-road-foreground.webp"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <PhotographicTruck
          className="hero-driving-truck"
          priority
          sizes="(max-width: 680px) 92vw, 60vw"
        />
      </div>
      <div className="hero-overlay" />
      <div className="wrap hero-content">
        <div className="hero-enter">
          <Tag>TRINIDAD &amp; TOBAGO TRANSPORTATION</Tag>
        </div>
        <h1>
          <span className="hero-title-line">
            <span>YOUR CARGO.</span>
          </span>
          <span className="hero-title-line">
            <em>OUR COMMITMENT.</em>
          </span>
        </h1>
        <p className="hero-enter">
          Sterlyn &amp; Sons Transport Ltd. — general goods, building materials
          and Tobago deliveries, with a straightforward way to plan your next
          move.
        </p>
        <div className="hero-actions hero-enter">
          <CTA />
          <CTA href="/services" secondary>
            Explore Our Services
          </CTA>
        </div>
      </div>
      <div className="hero-foot">
        <div className="wrap hero-foot-inner">
          <span>
            <MapPin size={19} /> Trinidad &amp; Tobago
          </span>
          <span>
            <Truck size={21} /> General transportation
          </span>
          <button
            type="button"
            className="hero-playback"
            aria-label={controlLabel + " hero animation"}
            data-playback={playback}
            onClick={controlPlayback}
          >
            <ControlIcon size={17} /> {controlLabel}
          </button>
          <a href="#about" aria-label="Scroll to about">
            <ArrowDown size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
