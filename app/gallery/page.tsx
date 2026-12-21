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
        description="Explore S&S vehicles, cargo and the roads that connect every journey."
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
