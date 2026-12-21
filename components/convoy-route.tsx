"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Pause, Play } from "lucide-react";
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

// The convoy alternates lanes, so every vehicle type drives in both of them.
// The order here is the driving order, from the lead truck to the last.
const convoy = [
  { vehicle: vehicles[0], lane: "near" },
  { vehicle: vehicles[1], lane: "far" },
  { vehicle: vehicles[2], lane: "near" },
  { vehicle: vehicles[0], lane: "far" },
  { vehicle: vehicles[1], lane: "near" },
  { vehicle: vehicles[2], lane: "far" },
] as const;

type Playback = "ready" | "playing" | "paused";
type Drive = { play: () => void; pause: () => void };

export function ConvoyRoute() {
  const section = useRef<HTMLElement>(null);
  const drive = useRef<Drive | null>(null);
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
      const progress = root.querySelector<HTMLElement>(".convoy-progress")!;
      const trucks = Array.from(
        track.querySelectorAll<HTMLElement>(".convoy-truck"),
      ).map((element, index) => ({
        element,
        rims: Array.from(element.querySelectorAll<HTMLElement>(".convoy-rim")),
        diameter: convoy[index].vehicle.diameter,
        width: 0,
        offset: 0,
      }));

      // Distances are fractions of the track width, so a resize keeps every
      // truck in place. The loop is always longer than the track plus the
      // longest truck, which keeps each jump back to the start out of sight.
      let trackWidth = 0;
      let loop = 1;
      let longest = 0;
      let speed = 0;
      let travelled = 0;
      const motion = { rate: 0 };

      function measure() {
        trackWidth = track.clientWidth;
        if (!trackWidth) return;
        let total = 0;
        longest = 0;
        trucks.forEach((truck) => {
          truck.width =
            truck.element.getBoundingClientRect().width / trackWidth;
          total += truck.width;
          longest = Math.max(longest, truck.width);
        });
        const gap = Math.max(
          trackWidth <= 680 ? 0.5 : 0.28,
          (1 + longest - total) / trucks.length,
        );
        loop = total + gap * trucks.length;
        speed = 0.11 + 60 / trackWidth;
        // Open with the lead truck already well into the scene.
        let front = 0.92;
        trucks.forEach((truck) => {
          truck.offset = front - truck.width;
          front = truck.offset - gap;
        });
      }

      function render() {
        if (!trackWidth) return;
        const wrap = gsap.utils.wrap(-longest, loop - longest);
        trucks.forEach((truck) => {
          const x = wrap(truck.offset + travelled) * trackWidth;
          const turn =
            ((travelled / (Math.PI * truck.width * truck.diameter)) % 1) * 360;
          truck.element.style.transform = `translate3d(${x}px, 0, 0)`;
          truck.rims.forEach((rim) => {
            rim.style.transform = `rotate(${turn}deg)`;
          });
        });
        // The route line fills towards Tobago, then clears in the same
        // direction, so it has no visible restart either.
        const phase = ((travelled * 2) / loop + 0.5) % 1;
        progress.style.transform = `translateX(${phase * 200 - 100}%)`;
      }

      function tick(_time: number, deltaTime: number) {
        travelled += (speed * motion.rate * Math.min(deltaTime, 100)) / 1000;
        render();
      }
      function stop() {
        gsap.killTweensOf(motion);
        gsap.ticker.remove(tick);
        motion.rate = 0;
      }
      const controls: Drive = {
        // Pull away and brake smoothly; cruise at a constant speed between.
        play() {
          gsap.ticker.add(tick);
          gsap.to(motion, {
            rate: 1,
            duration: 1.4,
            ease: "sine.inOut",
            overwrite: true,
          });
          setPlayback("playing");
        },
        pause() {
          gsap.to(motion, {
            rate: 0,
            duration: 0.9,
            ease: "sine.out",
            overwrite: true,
            onComplete: stop,
          });
          setPlayback("paused");
        },
      };
      drive.current = controls;
      measure();
      render();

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
                drive.current !== controls
              )
                return;
              controls.play();
            });
          } else {
            stop();
            setPlayback((current) =>
              current === "playing" ? "paused" : current,
            );
          }
        },
        { threshold: [0, 0.15] },
      );
      visibility.observe(root.querySelector(".convoy-visibility")!);
      const resize = new ResizeObserver(() => {
        if (trackWidth === track.clientWidth) return;
        measure();
        render();
      });
      resize.observe(track);
      return () => {
        resize.disconnect();
        visibility.disconnect();
        stop();
        drive.current = null;
        // Hand the trucks back to the stylesheet's still arrangement.
        progress.style.transform = "";
        trucks.forEach((truck) => {
          truck.element.style.transform = "";
          truck.rims.forEach((rim) => {
            rim.style.transform = "";
          });
        });
      };
    });
    return () => {
      active = false;
      preload.disconnect();
      media.revert();
    };
  }, []);

  function controlPlayback() {
    if (!drive.current) return;
    pausedByUser.current = playback === "playing";
    if (pausedByUser.current) drive.current.pause();
    else drive.current.play();
  }

  const action = playback === "playing" ? "Pause" : "Play";
  const ControlIcon = action === "Pause" ? Pause : Play;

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
        {convoy.map(({ vehicle, lane }) => (
          <div
            key={vehicle.name + lane}
            className={`convoy-truck convoy-${vehicle.name}`}
            data-lane={lane}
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
