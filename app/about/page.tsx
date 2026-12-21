import type { Metadata } from "next";
import Image from "next/image";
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
              The company’s social posts show general transport jobs, building
              supplies and loaded light and medium-duty dropside trucks. Its
              advertised Tobago deliveries extend the range of transport
              enquiries.
            </p>
            <p>
              Our website concept captures that practical, hands-on approach
              with an easier way for customers to describe their requirements.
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
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
