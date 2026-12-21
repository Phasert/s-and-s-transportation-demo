"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Pause, Play, RotateCcw } from "lucide-react";
import gsap from "gsap";
import { Tag } from "./common";

const vehicles = [
  {
    name: "covered",
    label: "Covered general cargo",
    width: 1774,
    height: 887,
    diameter: 0.156,
    rims: [
      { position: "rear", left: 25.87, top: 85.01, width: 9.58 },
      { position: "front", left: 74.01, top: 84.1, width: 9.58 },
    ],
  },
  {
    name: "materials",
    label: "Building materials",
    width: 1942,
    height: 809,
    diameter: 0.134,
    rims: [
      { position: "rear", left: 26.73, top: 82.2, width: 8.14 },
      { position: "front", left: 83.42, top: 81.33, width: 8.03 },
    ],
  },
  {
    name: "goods",
    label: "Packaged business supplies",
    width: 2172,
    height: 724,
    diameter: 0.122,
    rims: [
      { position: "rear", left: 26.93, top: 83.98, width: 6.91 },
      { position: "front", left: 82.83, top: 83.01, width: 6.91 },
    ],
  },
] as const;

type Playback = "ready" | "playing" | "paused" | "complete";

export function ConvoyRoute() {
  const section = useRef<HTMLElement>(null);
  const drive = useRef<gsap.core.Timeline | null>(null);
  const pausedByUser = useRef(false);
  const [playback, setPlayback] = useState<Playback>("ready");
  const [assetsReady, setAssetsReady] = useState(false);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    let active = true;
    const images = Array.from(root.querySelectorAll("img"));
    let ready: Promise<void> | undefined;
    function prepareScene() {
      if (!ready) {
        // Promote the lazy images as the section approaches the viewport,
        // so autoplay never waits for a manual interaction to load the trucks.
        images.forEach((image) => {
          image.loading = "eager";
        });
        ready = Promise.allSettled(images.map((image) => image.decode())).then(
          () => {
            if (active) setAssetsReady(true);
          },
        );
      }
      return ready;
    }
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void prepareScene();
          preload.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    preload.observe(root);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const track = root.querySelector<HTMLElement>(".convoy-track")!;
      const trucks = Array.from(
        track.querySelectorAll<HTMLElement>(".convoy-truck"),
      );
      const background = track.querySelector<HTMLElement>(".convoy-backdrop")!;
      const progress = root.querySelector<HTMLElement>(".convoy-progress")!;
      const geometry = () => {
        const width = track.clientWidth;
        const gap = width * 0.045;
        const sizes = trucks.map((truck) => truck.clientWidth);
        const starts = [-sizes[0] * 0.55];
        for (let index = 1; index < sizes.length; index++) {
          starts.push(starts[index - 1] - sizes[index] - gap);
        }
        const distance = width - sizes.at(-1)! - gap - starts.at(-1)!;
        return { starts, distance };
      };

      const timeline = gsap.timeline({
        paused: true,
        defaults: { duration: 9.2, ease: "sine.inOut" },
        onStart: () => setPlayback("playing"),
        onComplete: () => setPlayback("complete"),
      });
      trucks.forEach((truck, index) => {
        timeline.fromTo(
          truck,
          {
            x: () => geometry().starts[index],
          },
          {
            x: () => geometry().starts[index] + geometry().distance,
          },
          0,
        );
        timeline.fromTo(
          truck.querySelectorAll(".convoy-rim"),
          {
            rotation: 0,
          },
          {
            rotation: () =>
              (geometry().distance /
                (Math.PI * truck.clientWidth * vehicles[index].diameter)) *
              360,
          },
          0,
        );
      });
      timeline.fromTo(background, { xPercent: 3 }, { xPercent: -3 }, 0);
      timeline.fromTo(progress, { scaleX: 0 }, { scaleX: 1 }, 0);
      drive.current = timeline;

      // Observe the driving lane itself. Watching the heading can start and
      // finish the animation before a visitor on a phone reaches the trucks.
      let inView = false;
      const visibility = new IntersectionObserver(
        ([entry]) => {
          const visible =
            entry.isIntersecting && entry.intersectionRatio >= 0.15;
          if (visible === inView) return;
          inView = visible;
          if (inView) {
            void prepareScene().then(() => {
              if (
                !active ||
                !inView ||
                pausedByUser.current ||
                drive.current !== timeline
              )
                return;
              if (timeline.progress() >= 1) timeline.restart();
              else timeline.play();
              setPlayback("playing");
            });
          } else if (timeline.isActive()) {
            timeline.pause();
            setPlayback("paused");
          }
        },
        { threshold: [0, 0.15] },
      );
      visibility.observe(root.querySelector(".convoy-visibility")!);
      let width = track.clientWidth;
      const resize = new ResizeObserver(() => {
        if (width === track.clientWidth) return;
        width = track.clientWidth;
        const progress = timeline.progress();
        timeline.invalidate().progress(progress);
      });
      resize.observe(track);
      return () => {
        resize.disconnect();
        visibility.disconnect();
        timeline.kill();
        drive.current = null;
      };
    });
    return () => {
      active = false;
      preload.disconnect();
      media.revert();
    };
  }, []);

  function controlPlayback() {
    const timeline = drive.current;
    if (!timeline) return;
    if (timeline.progress() >= 1) {
      pausedByUser.current = false;
      timeline.restart();
      setPlayback("playing");
    } else if (timeline.paused()) {
      pausedByUser.current = false;
      timeline.play();
      setPlayback("playing");
    } else {
      pausedByUser.current = true;
      timeline.pause();
      setPlayback("paused");
    }
  }

  const action =
    playback === "playing"
      ? "Pause"
      : playback === "complete"
        ? "Replay"
        : "Play";
  const ControlIcon =
    action === "Pause" ? Pause : action === "Replay" ? RotateCcw : Play;

  return (
    <section
      className="convoy-route"
      ref={section}
      data-ready={assetsReady}
      aria-labelledby="convoy-title"
    >
      <div className="convoy-track" aria-hidden="true">
        <div className="convoy-backdrop">
          <Image src="/images/convoy-road.webp" alt="" fill sizes="100vw" />
        </div>
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.name}
            className={`convoy-truck convoy-${vehicle.name}`}
          >
            <div className="truck-shadow" />
            <Image
              className="truck-body"
              src={`/images/convoy-${vehicle.name}.webp`}
              alt=""
              width={vehicle.width}
              height={vehicle.height}
              sizes="(max-width: 680px) 78vw, 35vw"
            />
            {vehicle.rims.map((rim) => (
              <span
                key={rim.position}
                className="convoy-rim-anchor"
                style={{
                  left: rim.left + "%",
                  top: rim.top + "%",
                  width: rim.width + "%",
                }}
              >
                <span
                  className="convoy-rim"
                  style={{
                    backgroundImage: `url(/images/convoy-${vehicle.name}-${rim.position}.webp)`,
                  }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="convoy-shade" aria-hidden="true" />
      <div className="convoy-visibility" aria-hidden="true" />
      <div className="wrap convoy-copy" data-reveal>
        <Tag>WHERE WE GO</Tag>
        <h2 id="convoy-title">
          From here.
          <br />
          <em>To there.</em>
        </h2>
        <p>
          From covered general goods to building materials and business
          supplies, we move cargo in Trinidad and offer deliveries to Tobago.
        </p>
        <Link className="text-link light" href="/services/tobago-deliveries">
          Explore Tobago deliveries <ArrowRight size={19} />
        </Link>
      </div>
      <div className="wrap convoy-footer">
        <div
          className="convoy-route-strip"
          aria-label="Transport from Trinidad to Tobago"
        >
          <span>
            <MapPin size={16} /> Trinidad
          </span>
          <div className="convoy-progress-track">
            <div className="convoy-progress" />
          </div>
          <span>
            <MapPin size={16} /> Tobago
          </span>
        </div>
        <button
          className="replay-motion convoy-control"
          type="button"
          disabled={!assetsReady}
          onClick={controlPlayback}
          aria-label={action + " convoy animation"}
        >
          <ControlIcon size={17} /> {action}
        </button>
      </div>
    </section>
  );
}
