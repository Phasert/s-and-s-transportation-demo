import { Metadata } from "next";
import { Phone, Camera, MapPin, ArrowUpRight } from "lucide-react";
import { CTA, PageIntro, Tag } from "@/components/common";
import { instagram, phone } from "@/lib/business";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageIntro
        tag="CONTACT"
        title="Let’s talk transport."
        description="Talk to S&S about your next delivery, transport requirements and preferred service date."
      />
      <section className="section">
        <div className="wrap contact-layout">
          <div className="contact-details" data-reveal>
            <Tag>BUSINESS CONTACT</Tag>
            <a className="contact-item" href="tel:+18683740138">
              <Phone />
              <span>
                <small>Telephone</small>
                <strong>{phone}</strong>
              </span>
              <ArrowUpRight />
            </a>
            <a
              className="contact-item"
              href={instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Camera />
              <span>
                <small>Instagram</small>
                <strong>@s_and_s_transportation_ltd</strong>
              </span>
              <ArrowUpRight />
            </a>
            <div className="contact-item">
              <MapPin />
              <span>
                <small>Service area</small>
                <strong>Trinidad & Tobago</strong>
              </span>
            </div>
          </div>
          <aside className="contact-aside" data-reveal>
            <Tag>REQUEST A QUOTE</Tag>
            <h2>What are you moving?</h2>
            <p>
              Tell us about your pickup, destination, cargo and preferred
              timing.
            </p>
            <CTA />
          </aside>
        </div>
      </section>
    </>
  );
}
