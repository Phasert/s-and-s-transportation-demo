import { Metadata } from "next";
import { Phone, Camera, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { CTA, PageIntro, Tag } from "@/components/common";
import { instagram, phone } from "@/lib/business";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageIntro
        tag="CONTACT"
        title="Let’s talk transport."
        description="Find the contact information advertised by S&S or explore the demo quotation experience."
      />
      <section className="section">
        <div className="wrap contact-layout">
          <div className="contact-details" data-reveal>
            <Tag>BUSINESS CONTACT</Tag>
            <a className="contact-item" href="tel:+18683740138">
              <Phone />
              <span>
                <small>Advertised telephone</small>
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
            <div className="contact-item">
              <Clock />
              <span>
                <small>Operating hours</small>
                <strong>To be confirmed</strong>
              </span>
            </div>
          </div>
          <aside className="contact-aside" data-reveal>
            <Tag>REQUEST A QUOTE</Tag>
            <h2>What are you moving?</h2>
            <p>
              Try a guided request with pickup, destination, cargo and preferred
              timing.
            </p>
            <CTA />
            <p className="muted">
              This is a website demonstration by Summit Marketing Group. The
              form does not transmit enquiries. WhatsApp, email, and Facebook
              details are awaiting confirmation.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
