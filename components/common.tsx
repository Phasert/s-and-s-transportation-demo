import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Route,
  MessageSquare,
  ClipboardCheck,
  CalendarCheck,
} from "lucide-react";
import { services, phone } from "@/lib/business";

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}
export function CTA({
  href = "/quote",
  children = "Request a Quote",
  secondary = false,
}: {
  href?: string;
  children?: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={secondary ? "button secondary" : "button"}>
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
export function PageIntro({
  tag,
  title,
  description,
}: {
  tag: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <Tag>{tag}</Tag>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function ServiceList() {
  return (
    <div className="services-list">
      {services.map((s, i) => (
        <article key={s.slug} className="service-row">
          <Link
            href={"/services/" + s.slug}
            className="service-photo"
            data-image-reveal
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              sizes="(max-width: 760px) 100vw, 53vw"
            />
            <span>
              {i === 2 ? "Illustrative photograph" : "Company photograph"}
            </span>
          </Link>
          <div className="service-body" data-reveal>
            <div className="service-index">
              0{i + 1} <span>{s.eyebrow}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <Link className="text-link" href={"/services/" + s.slug}>
              Explore service <ArrowRight size={18} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
export function RouteVisual() {
  return (
    <section className="route-visual">
      <div className="wrap route-inner">
        <div className="route-copy" data-reveal>
          <Tag>WHERE WE GO</Tag>
          <h2>
            From here.
            <br />
            To there.
          </h2>
          <p>
            General transportation in Trinidad, with advertised deliveries to
            Tobago.
          </p>
          <Link className="text-link light" href="/services/tobago-deliveries">
            Explore Tobago deliveries <ArrowRight size={19} />
          </Link>
        </div>
        <div
          className="route-diagram"
          aria-label="Illustrative route from Trinidad to Tobago"
        >
          <div className="route-top">
            <span>
              <MapPin size={20} />
              TRINIDAD
            </span>
            <span>
              <MapPin size={20} />
              TOBAGO
            </span>
          </div>
          <div className="route-line">
            <div className="route-progress" />
            <span className="route-truck" aria-hidden="true">
              <span className="vehicle-bed" />
              <span className="vehicle-cab">
                <i />
              </span>
              <span className="vehicle-chassis" />
              <span className="vehicle-wheel rear" />
              <span className="vehicle-wheel front" />
            </span>
          </div>
          <div className="route-bottom">
            <span>COLLECTION</span>
            <Route size={20} />
            <span>DELIVERY</span>
          </div>
          <p>Route illustration</p>
        </div>
      </div>
    </section>
  );
}
export function Values() {
  return (
    <div className="values-grid">
      {[
        {
          icon: MessageSquare,
          title: "Clear communication",
          body: "Share the details of your job and keep the conversation focused on what is needed.",
        },
        {
          icon: ClipboardCheck,
          title: "A straightforward enquiry",
          body: "Specify your cargo, pickup and delivery information in one simple request.",
        },
        {
          icon: CalendarCheck,
          title: "Thoughtful planning",
          body: "Discuss dates, access and the practical requirements of your load.",
        },
      ].map(({ icon: Icon, title, body }) => (
        <article key={title} data-reveal>
          <Icon size={34} strokeWidth={1.4} />
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}
export function QuoteBanner() {
  return (
    <section className="quote-banner">
      <div className="wrap quote-banner-inner">
        <div data-reveal>
          <Tag>LET’S GET MOVING</Tag>
          <h2>Have a job in mind?</h2>
          <p>Tell us what needs moving and where it’s going.</p>
        </div>
        <div data-reveal>
          <CTA />
          <span className="banner-note">
            Try the interactive quote request demo.
          </span>
        </div>
      </div>
    </section>
  );
}
export function ContactStrip() {
  return (
    <section className="contact-strip">
      <div className="wrap">
        <Tag>GET IN TOUCH</Tag>
        <h2>
          Every move starts
          <br />
          with a conversation.
        </h2>
        <div>
          <a href="tel:+18683740138" className="phone-display">
            {phone}
          </a>
          <Link className="text-link" href="/contact">
            Contact details <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
