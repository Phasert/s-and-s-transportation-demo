import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/business";
import { CTA, PageIntro, Tag, QuoteBanner } from "@/components/common";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return {
    title: service?.title ?? "Service",
    description: service?.description,
  };
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const s = services.find((item) => item.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageIntro tag={s.eyebrow} title={s.title} description={s.description} />
      <section className="section">
        <div className="wrap split">
          <div className="feature-image tall" data-image-reveal>
            <Image
              src={s.image}
              alt={s.alt}
              fill
              sizes="(max-width:760px) 100vw, 50vw"
            />
            <span>
              {s.mode === "inter-island"
                ? "Illustrative photograph"
                : "Company photograph"}
            </span>
          </div>
          <div data-reveal>
            <Tag>HOW WE CAN HELP</Tag>
            <h2>Plan your move.</h2>
            <p>Potential enquiries include:</p>
            <ul className="check-list">
              {s.uses.map((use) => (
                <li key={use}>
                  <CheckCircle2 size={21} />
                  {use}
                </li>
              ))}
            </ul>
            <p>
              Availability, cargo limits and specific arrangements can be
              confirmed with the business.
            </p>
            <CTA href={"/quote?service=" + s.slug} />
            <a
              className="source-link"
              href={s.source}
              target="_blank"
              rel="noreferrer"
            >
              View related Instagram post <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <section className="section service-section">
        <div className="wrap">
          <Tag>EXPLORE MORE</Tag>
          <div className="related-grid">
            {services
              .filter((sv) => sv.slug !== s.slug)
              .map((sv) => (
                <Link href={"/services/" + sv.slug} key={sv.slug}>
                  {sv.title}
                  <ArrowUpRight />
                </Link>
              ))}
          </div>
          <Link className="text-link" href="/services">
            <ArrowLeft size={18} /> All services
          </Link>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
