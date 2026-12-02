import { Suspense } from "react";
import { ContactGate } from "@/components/contact-gate";
import { HomeSections } from "@/components/home-sections";
import { pageMeta, siteDescription } from "@/lib/site";

export const metadata = pageMeta({
  title: "Brio VANTAGE — Influencer marketing for technology companies",
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
});

export default function Home(props: PageProps<"/">) {
  return (
    <main id="content" tabIndex={-1}>
      <HomeSections />
      <section className="band contact rule-top" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-head">
          <p className="kicker">Inquiry</p>
          <h2 id="contact-title">Write to the studio</h2>
          <p className="lede">
            Brands, ask for a call. Creators, ask to join the network. We read every note.
          </p>
          <Suspense fallback={<p className="form-loading">Loading the form…</p>}>
            <ContactGate searchParams={props.searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
