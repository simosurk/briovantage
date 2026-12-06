import { LeadForm } from "@/components/lead-form";
import { audienceMode, firstParam } from "@/lib/inquiry";

export async function ContactGate({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const search = await searchParams;
  const mode = audienceMode(firstParam(search.audience));
  return (
    <LeadForm initial={mode === "creator" ? "creator" : "brand"} locked={false} source="/" />
  );
}
