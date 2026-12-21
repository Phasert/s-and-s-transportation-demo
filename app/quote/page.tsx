import { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/common";
import { QuoteForm } from "@/components/quote-form";
export const metadata: Metadata = { title: "Request a Quote" };
export default function Quote() {
  return (
    <>
      <PageIntro
        tag="REQUEST A QUOTE"
        title="Tell us what’s moving."
        description="Tell us about your transport requirements, choose a preferred date and review your request."
      />
      <section className="section quote-section">
        <div className="wrap quote-layout">
          <div>
            <Suspense fallback={<p>Loading quote form…</p>}>
              <QuoteForm />
            </Suspense>
          </div>
          <aside className="quote-aside">
            <h3>Plan a smooth enquiry.</h3>
            <p>Gather the information that will help discuss your job.</p>
            <ul>
              <li>Pickup and destination details</li>
              <li>Load dimensions and quantity</li>
              <li>Desired service date</li>
              <li>Site access or handling needs</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
