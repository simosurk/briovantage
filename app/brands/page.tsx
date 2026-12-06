import { LeadForm } from "@/components/lead-form";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Book a call",
  description:
    "Tell Brio VANTAGE about your technology product. The note is stored for a reply. It is not a rate card.",
  path: "/brands",
});

export default function BrandsPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">For brands</p>
        <h1>Book a call.</h1>
        <p className="lede">
          Tell us the product and who has to understand it. We store the note and reply at the
          email you enter. The budget is scoped after discovery.
        </p>
      </header>
      <LeadForm initial="brand" locked source="/brands" />
    </main>
  );
}
