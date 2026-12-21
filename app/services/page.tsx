import type { Metadata } from "next";
import {
  PageIntro,
  ServiceList,
  RouteVisual,
  QuoteBanner,
} from "@/components/common";
export const metadata: Metadata = { title: "Services" };
export default function Services() {
  return (
    <>
      <PageIntro
        tag="OUR SERVICES"
        title="Transport for your next move."
        description="Explore general goods transport, building materials and deliveries to Tobago. Share your load details to discuss availability."
      />
      <section className="section service-section">
        <div className="wrap">
          <ServiceList />
        </div>
      </section>
      <RouteVisual />
      <QuoteBanner />
    </>
  );
}
