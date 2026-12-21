import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuoteBanner, ServiceList, Tag, Values } from "@/components/common";
import { Hero } from "@/components/hero";
import { ConvoyRoute } from "@/components/convoy-route";
import { gallery } from "@/lib/business";

export default function Home() {
  return (
    <>
      <Hero />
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
      <ConvoyRoute />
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
          <Link href="/our-values" className="text-link">
            Explore our values <ArrowRight size={19} />
          </Link>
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
            {gallery
              .filter(
                (g) =>
                  g.src === "/images/actual-small.jpg" ||
                  g.src === "/images/detail.webp",
              )
              .map((g) => (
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
                    sizes="(max-width:760px) 50vw, 55vw"
                  />
                  <span>
                    {g.title}
                    <ArrowRight size={20} />
                  </span>
                </Link>
              ))}
          </div>
          <p className="image-credit">
            Company and illustrative transport photography.
          </p>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
