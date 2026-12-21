import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  PageIntro,
  QuoteBanner,
  RouteVisual,
  Tag,
  Values,
} from "@/components/common";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (
    <>
      <PageIntro
        tag="ABOUT S&S"
        title="Driven by the journey."
        description="Get to know Sterlyn & Sons Transport Ltd. and the work behind every move."
      />
      <section className="section">
        <div className="wrap split">
          <div className="feature-image" data-image-reveal>
            <Image
              src="/images/flatbed-cropped.jpg"
              alt="Sterlyn & Sons white truck with packaged cargo"
              fill
              sizes="(max-width:760px) 100vw, 50vw"
            />
            <span>Company photograph</span>
          </div>
          <div data-reveal>
            <Tag>OUR STORY</Tag>
            <h2>Building momentum.</h2>
            <p className="lead">
              S&S Transportation Services has been operating for approximately
              two years.
            </p>
            <p>
              From general goods and building supplies to deliveries to Tobago,
              our work is built around the practical needs of each load. Our
              light and medium-duty dropside trucks support a range of
              transportation requirements.
            </p>
            <p>
              We believe a well-planned move starts with understanding the job,
              the route and the details that matter.
            </p>
          </div>
        </div>
      </section>
      <RouteVisual />
      <section className="section">
        <div className="wrap">
          <Tag>OUR APPROACH</Tag>
          <h2>Clear from the start.</h2>
          <Values />
          <Link className="text-link" href="/our-values">
            Explore our values <ArrowRight size={19} />
          </Link>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
