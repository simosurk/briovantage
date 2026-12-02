export type PostSection = {
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  dek: string;
  date: string;
  sections: PostSection[];
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "why-tech-products-fail-with-lifestyle-influencers",
    title: "Why tech products fail with lifestyle influencers",
    description:
      "A lifestyle audience cannot evaluate an API, a chip, or a security claim. What breaks, and what to hire instead.",
    dek: "Reach is not the same thing as an explanation someone will trust.",
    date: "2026-12-02",
    related: ["how-to-brief-a-creator-on-a-technical-product"],
    sections: [
      {
        heading: "The job is different",
        paragraphs: [
          "A lifestyle creator is hired to make something look desirable. A technology creator is hired to make something understandable. When a technical product is handed to the first job, the post can look finished and still fail.",
          "The viewer leaves with a mood, not a reason to try the product, and no way to tell whether the claim was true. That is a different outcome from a campaign, even when the edit is polished.",
        ],
      },
      {
        heading: "The audience did not come to evaluate the product",
        paragraphs: [
          "Lifestyle audiences are good at taste. They are not sitting down to compare deployment models, pricing meters, or hardware limits. If the buyer is an engineer, a founder, a security lead, or a finance team, they are not in that audience in any useful concentration.",
          "A large view count from the wrong room does not become a decision. It becomes a number nobody can act on. The report can be honest about reach and still say nothing about whether the buyer understood the product.",
        ],
      },
      {
        heading: "Complexity gets replaced by a feeling",
        paragraphs: [
          "Technical products have edges. They do something specific, they refuse to do other things, and the difference matters. A creator who cannot explain the edge will smooth it over.",
          "The caption becomes a sentence about a changed workflow, with no workflow in it. Skeptical buyers have heard that sentence attached to tools that did not work. They do not award the benefit of the doubt.",
        ],
      },
      {
        heading: "The wrong creator spends trust",
        paragraphs: [
          "A face next to a product is a claim that this person understands it. If the comments fill with corrections, the brand owns that thread. You cannot ask a lifestyle creator to absorb a technical correction they were never equipped to make.",
          "The correction becomes the story. The product becomes the brand that did not know who it was talking to. That cost does not show up as a line item, and it is still the result of the hire.",
        ],
      },
      {
        heading: "What to hire instead",
        paragraphs: [
          "Hire creators who already teach the subject. Brief them on the claim you can defend, the audience who can use the product, and the limits you want said out loud. Then ask whether the explanation landed with those people.",
          "Brio VANTAGE works this way because the category is technology only. A lifestyle campaign is a different business. We do not take it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-brief-a-creator-on-a-technical-product",
    title: "How to brief a creator on a technical product",
    description:
      "A useful brief is a constraint, not a script. What to include so a creator can explain the product without inventing the claim.",
    dek: "If you write the post for them, you have hired distribution and called it influence.",
    date: "2026-12-02",
    related: [
      "why-tech-products-fail-with-lifestyle-influencers",
      "what-reporting-a-tech-brand-should-ask-for",
    ],
    sections: [
      {
        heading: "The brief is not the caption",
        paragraphs: [
          "A brief tells the creator what is true, who it is for, and what they must not say. The sentences are still theirs. That is the part their audience came for.",
          "A script can be accurate and still sound like an ad. Technical audiences notice the difference between a person explaining a tool and a person reading a claim they do not hold.",
        ],
      },
      {
        heading: "Say what it does, in one sentence",
        paragraphs: [
          "Write the sentence a competent buyer could repeat. Not a category. The action: who does what, with which object, and what changes. If the sentence needs a second clause to stay honest, add the clause.",
          "If it needs a paragraph, the product is not briefed yet. Do that work before you ask a creator to compress it on camera.",
        ],
      },
      {
        heading: "Name who it is for, and who it is not for",
        paragraphs: [
          "“Anyone who wants to be more productive” is how a technical product gets explained to nobody. Name the role, the environment, and the job they are already doing. Then name one group that should not buy it.",
          "Creators trust a brief that includes a refusal. Audiences do too. A limit is not a weakness in the brief. It is how the explanation stays credible.",
        ],
      },
      {
        heading: "Write the claim you will defend",
        paragraphs: [
          "One claim. The proof that sits behind it: a demo step, a documented behavior, a limit you will show. If product or legal has not agreed to the claim, it does not go in the brief.",
          "A creator should not be the person who discovers your unapproved superlative. Take that argument inside the company first.",
        ],
      },
      {
        heading: "Give a demo path",
        paragraphs: [
          "List the clicks. What to open, what to ignore, what the result looks like when it works, and what a failure looks like so they do not film the wrong state. Offer a person who can answer a technical question the same day.",
          "A stalled demo becomes a vague post. The creator will fill the gap, because the camera is already on. Decide what fills it before the recording, not in the edit.",
        ],
      },
      {
        heading: "Say the words you will not use",
        paragraphs: [
          "List the banned phrases: unsupported comparisons, competitor insults you cannot source, and customer names you do not have permission to use. Also list the limits the creator should be free to mention.",
          "A creator who is allowed to say what the product does not do will sound like a person. A creator who is not allowed to will sound like an insertion, and their audience can tell.",
        ],
      },
      {
        heading: "Agree the approval path",
        paragraphs: [
          "Say who reviews, how many rounds, and what a no is allowed to mean. Review the claim and the factual demo. Do not rewrite their voice into a press release.",
          "Put the usage rights in the same document: where it can run, for how long, and whether the brand may cut it into ads. A surprise at the end is how a good creator declines the next brief.",
        ],
      },
    ],
  },
  {
    slug: "what-reporting-a-tech-brand-should-ask-for",
    title: "What reporting a tech brand should actually ask for",
    description:
      "A report should say what shipped, who it was for, and what those people did next. A vanity total is not that report.",
    dek: "Decide the question the report has to answer before the campaign runs.",
    date: "2026-12-02",
    related: ["how-to-brief-a-creator-on-a-technical-product"],
    sections: [
      {
        heading: "Start from the decision",
        paragraphs: [
          "Before the campaign runs, write the question the report will answer. Usually it is one of these: did the right people see an accurate explanation, and did any of them take the next step you asked for?",
          "If the question is only whether you got views, you will get views. You will not know whether to do the work again.",
        ],
      },
      {
        heading: "Say what shipped",
        paragraphs: [
          "List the pieces. Creator, platform, the claim each piece was allowed to make, the date it went live, and the URL or file. A technology campaign without this list cannot be audited when someone later asks what was promised in public.",
          "This is the part of the report that should be boring and complete. If a piece was cut, delayed, or pulled, say that too.",
        ],
      },
      {
        heading: "Describe the audience, not just the count",
        paragraphs: [
          "A follower total is a property of the creator’s past, not of this campaign. Ask who the content was aimed at, and what evidence you have that those people were in the room: the creator’s usual subject, the comments that discussed the product, the newsletter’s stated topic, the job titles you can actually see.",
          "Where you cannot see it, say so. An honest gap is more useful than a modeled persona. Do not invent a breakdown you did not measure.",
        ],
      },
      {
        heading: "Separate explanation from impression",
        paragraphs: [
          "An impression counts a render. It does not count understanding. Ask for a short note on whether the product was actually demonstrated, whether the limit was stated, and whether comments or replies corrected the claim.",
          "Those notes will not fit in a single chart. They are still the report. Keep the chart for the counts you do have: views, watch time, clicks, signups, or replies — whichever of those you can measure.",
        ],
      },
      {
        heading: "Record the next action without pretending it is a science",
        paragraphs: [
          "If the campaign asked for a trial, a demo request, or a docs visit, report that action with the source you used and the window you counted. Say what you are not claiming.",
          "A spike in direct traffic during the same week is a clue, not an attribution model. Do not present a clue as a formula. Leaders can handle a range. They cannot handle a false precise number.",
        ],
      },
      {
        heading: "Ask what you would not repeat",
        paragraphs: [
          "End the report with what to stop. A creator who could not explain the product. A channel whose audience argued with the category. A claim that had to be softened after publish.",
          "The next brief should start from that paragraph. A report that only congratulates the last campaign cannot brief the next one.",
        ],
      },
      {
        heading: "A shape you can ask for",
        paragraphs: [
          "One page is enough when the work was small. What shipped. Who it was for, and how you know. The counts you can defend. The next action, with the source. What you would not repeat.",
          "Anything longer should be an appendix of links, not a second story. If a vendor cannot produce this page, the dashboard they prefer is not a substitute.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function readingMinutes(post: Post) {
  const text = [post.dek, ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(
    " ",
  );
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
