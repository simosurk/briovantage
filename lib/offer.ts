/** The public offer. Home, brands, and pricing should quote these lines, not invent new ones. */

export const services = [
  {
    name: "Influencer sourcing",
    line: "A short list of creators who can explain the product.",
    for: "Brands that need fit, not a dump of accounts with high follower counts.",
    get: "A shortlist with the reason each creator matches the product and the buyer.",
  },
  {
    name: "Campaign management",
    line: "One owner from the brief to the day it publishes.",
    for: "Teams that want the work run, rather than a set of introductions.",
    get: "Briefs, reviews, scheduling, and a record of what was approved.",
  },
  {
    name: "Content strategy",
    line: "The argument the campaign has to make, before anyone is hired.",
    for: "Launches and product lines that are easy to describe vaguely.",
    get: "The claim, the proof, and the formats that fit each platform.",
  },
  {
    name: "Outreach",
    line: "A clear offer, sent as a professional, with a record of who was contacted.",
    for: "Brands that should not be cold-messaging creators from a personal inbox.",
    get: "A written approach, the terms you are offering, and a log of who was contacted.",
  },
  {
    name: "Reporting",
    line: "What ran, who it was for, and what happened next.",
    for: "Leaders who have to decide whether to do this again.",
    get: "A report of the work, the audience, and the actions you can actually measure.",
  },
] as const;

export const steps = [
  { name: "Discovery", text: "We learn the product, the buyer, and the claims you can defend." },
  { name: "Strategy", text: "We set the argument, the channels, and what a useful creator looks like." },
  { name: "Matching", text: "We introduce creators who can teach the product to the right audience." },
  { name: "Launch", text: "We brief, review, and publish with an approval path you can follow." },
  { name: "Reporting", text: "We record what shipped, who saw it, and what they did next." },
] as const;

export const brandCategories = [
  "SaaS",
  "Hardware",
  "AI",
  "Fintech",
  "Developer tools",
  "Consumer tech",
] as const;
