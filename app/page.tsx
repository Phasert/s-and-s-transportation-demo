import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin, Truck } from "lucide-react";
import {
  CTA,
  ContactStrip,
  QuoteBanner,
  ServiceList,
  Tag,
  Values,
} from "@/components/common";
import { CinematicRoad } from "@/components/cinematic-road";
import { gallery } from "@/lib/business";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image">
          <Image
            src="/images/hero.webp"
            fill
            priority
            sizes="100vw"
            alt="Illustrative white cab-over flatbed truck travelling on a tropical road at dawn"
          />
        </div>
        <div className="hero-overlay" />
        <div className="wrap hero-content">
          <div className="hero-enter">
            <Tag>TRINIDAD & TOBAGO TRANSPORTATION</Tag>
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
            Sterlyn & Sons Transport Ltd. — general goods, building materials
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
              <MapPin size={19} /> Trinidad & Tobago
            </span>
            <span>
              <Truck size={21} /> General transportation
            </span>
            <a href="#about" aria-label="Scroll to about">
              <ArrowDown size={22} />
            </a>
          </div>
        </div>
      </section>
      <section className="section about-section" id="about">
        <div className="wrap about-layout">
          <div data-reveal>
            <Tag>THE PEOPLE BEHIND THE MOVE</Tag>
            <h2>
              Every load.
              <br />A new <em>journey.</em>
            </h2>
          </div>
          <div data-reveal>
            <p className="lead">
              We are Sterlyn & Sons Transport Ltd., also known as S&S
              Transportation Services.
            </p>
            <p>
              With approximately two years of operating experience and a
              practical approach to moving goods, S&S is building its presence
              in transportation across Trinidad and Tobago.
            </p>
            <Link href="/about" className="text-link">
              Get to know S&S <ArrowRight size={18} />
            </Link>
          </div>
          <div className="about-stat" data-reveal>
            <span>~2</span>
            <div>
              YEARS OF
              <br />
              OPERATING EXPERIENCE
            </div>
          </div>
        </div>
      </section>
      <CinematicRoad />
      <section className="section service-section">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <Tag>WHAT WE DO</Tag>
              <h2>Built to move.</h2>
            </div>
            <p>
              From everyday goods to materials for your next project, explore
              the transport services offered by S&S.
            </p>
          </div>
          <ServiceList />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <Tag>WHY S&S</Tag>
              <h2>Moving made simple.</h2>
            </div>
            <p>
              A clear, service-focused experience from the first conversation.
            </p>
          </div>
          <Values />
        </div>
      </section>
      <section className="section gallery-preview">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <Tag>ON THE ROAD</Tag>
              <h2>Work in motion.</h2>
            </div>
            <Link className="text-link" href="/gallery">
              View full gallery <ArrowRight size={19} />
            </Link>
          </div>
          <div className="gallery-preview-grid">
            {gallery.slice(0, 3).map((g) => (
              <Link
                href="/gallery"
                key={g.src}
                className="preview-photo"
                data-image-reveal
              >
                <Image
                  fill
                  src={g.src}
                  alt={g.title}
                  sizes="(max-width:760px) 100vw, 33vw"
                />
                <span>
                  {g.title}
                  <ArrowRight size={20} />
                </span>
              </Link>
            ))}
          </div>
          <p className="image-credit">
            Selected photographs from the S&S Instagram account.
          </p>
        </div>
      </section>
      <QuoteBanner />
      <ContactStrip />
    </>
  );
}
