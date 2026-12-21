"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import { gallery } from "@/lib/business";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const items =
    filter === "All" ? gallery : gallery.filter((g) => g.category === filter);
  useEffect(() => {
    const node = dialog.current;
    if (active !== null && node && !node.open) node.showModal();
    if (active === null && node?.open) node.close();
  }, [active]);
  const change = (by: number) =>
    setActive((index) =>
      index === null ? null : (index + by + items.length) % items.length,
    );
  const current = active === null ? null : items[active];
  return (
    <>
      <div className="filter-bar" aria-label="Gallery filters">
        {["All", "Company photograph", "Illustrative photograph"].map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "selected" : ""}
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setActive(null);
            }}
          >
            {f === "All"
              ? "All images"
              : f === "Company photograph"
                ? "Company photographs"
                : "Illustrative photographs"}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {items.map((g, i) => (
          <button
            key={g.src}
            className="gallery-tile"
            type="button"
            onClick={() => setActive(i)}
            aria-label={"View " + g.title}
          >
            <div className="gallery-img">
              <Image
                src={g.src}
                alt={g.title}
                fill
                sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 33vw"
              />
              <span className="expand">
                <Maximize2 size={21} />
              </span>
            </div>
            <div className="gallery-tile-caption">
              <strong>{g.title}</strong>
              <span>{g.category}</span>
            </div>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        onCancel={() => setActive(null)}
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) setActive(null);
        }}
      >
        <div className="lightbox-inner">
          <button
            className="lightbox-close icon-button"
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActive(null)}
          >
            <X />
          </button>
          {current && (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  className="lightbox-image"
                  initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                >
                  <Image
                    src={current.src}
                    alt={current.title}
                    fill
                    sizes="90vw"
                    style={{ objectFit: "contain" }}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="lightbox-info">
                <div>
                  <strong>{current.title}</strong>
                  <p>
                    {current.category} · {(active ?? 0) + 1} / {items.length}
                  </p>
                  {current.source && (
                    <a href={current.source} target="_blank" rel="noreferrer">
                      Original post <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
                <div className="lightbox-controls">
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => change(-1)}
                    aria-label="Previous image"
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => change(1)}
                    aria-label="Next image"
                  >
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
