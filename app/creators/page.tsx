import { LeadForm } from "@/components/lead-form";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Join the network",
  description:
    "Apply to the Brio VANTAGE creator network with your platform, audience, and the technology subjects you can teach.",
  path: "/creators",
});

export default function CreatorsPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">For creators</p>
        <h1>Join the network.</h1>
        <p className="lede">
          Tell us where you explain technology, who listens, and the subjects you can teach. We
          review the fit before we introduce you to a brand.
        </p>
      </header>
      <LeadForm initial="creator" locked source="/creators" />
    </main>
  );
}
