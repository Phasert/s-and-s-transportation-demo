import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { CTA, Tag } from "./common";

export function Hero() {
  return (
    <section className="hero hero-photo">
      <div className="hero-image" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 680px)"
            srcSet="/images/hero-mobile.webp"
          />
          <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" />
        </picture>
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
      <a className="hero-scroll" href="#about" aria-label="Scroll to about">
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
