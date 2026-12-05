import { HomeSections } from "@/components/home-sections";
import { pageMeta, siteDescription } from "@/lib/site";

export const metadata = pageMeta({
  title: "Brio VANTAGE — Influencer marketing for technology companies",
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main id="content" tabIndex={-1}>
      <HomeSections />
    </main>
  );
}
