import { Metadata } from "next";
import { PageIntro, QuoteBanner } from "@/components/common";
import { Gallery } from "@/components/gallery";
export const metadata: Metadata = { title: "Gallery" };
export default function GalleryPage() {
  return (
    <>
      <PageIntro
        tag="ON THE ROAD"
        title="Work in motion."
        description="See selected photographs of S&S vehicles and loads, alongside illustrative photography for the website concept."
      />
      <section className="section">
        <div className="wrap">
          <Gallery />
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
