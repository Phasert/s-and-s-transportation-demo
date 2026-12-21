import type { Metadata } from "next";
import Image from "next/image";
import { Clock3, Zap, ShieldCheck, MessagesSquare } from "lucide-react";
import { QuoteBanner, Tag } from "@/components/common";
import { values } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Values",
  description:
    "The principles that guide S&S Transportation Services: punctuality, efficiency, commitment and communication.",
};

const icons = [Clock3, Zap, ShieldCheck, MessagesSquare];

export default function OurValues() {
  return (
    <>
      <section className="values-hero">
        <div className="wrap values-hero-grid">
          <div className="values-hero-copy" data-reveal>
            <Tag>OUR VALUES</Tag>
            <h1>
              WHAT <span>DRIVES US.</span>
            </h1>
            <p>
              Every journey is shaped by the way we approach the job. These are
              the principles behind S&S Transportation Services.
            </p>
          </div>
          <div className="values-hero-image" data-image-reveal>
            <Image
              src="/images/flatbed-cropped.jpg"
              alt="S&S white flatbed truck loaded with packaged goods"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <section className="section principles-section">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <Tag>OUR APPROACH</Tag>
              <h2>Principles in motion.</h2>
            </div>
            <p>
              From the first conversation to the journey ahead, our approach
              begins with listening, planning and understanding the load.
            </p>
          </div>
          <div className="principles-grid">
            {values.map(({ title, body, detail }, index) => {
              const Icon = icons[index];
              return (
                <article className="principle-card" key={title} data-reveal>
                  <Icon strokeWidth={1.5} size={44} aria-hidden="true" />
                  <h3>{title}.</h3>
                  <p className="principle-lead">{body}</p>
                  <p>{detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
