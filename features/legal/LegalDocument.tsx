import { BackLink } from "@/components/ui/BackLink";
import { Card } from "@/components/ui/Card";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { NavTabs } from "@/components/ui/NavTabs";
import { type LegalDoc, legalDocs, routes } from "@/lib/routes";

import { LEGAL_UPDATED, legalContent } from "./content";

const tabs: Record<LegalDoc, string> = {
  terms: "Terms",
  privacy: "Privacy",
  guidelines: "Guidelines",
};

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const sections = legalContent[doc].map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
    heading: `${index + 1}. ${section.heading}`,
  }));
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <BackLink href={routes.landing} />
      <NavTabs
        label="Legal pages"
        items={(Object.keys(tabs) as LegalDoc[]).map((key) => ({
          href: routes.legal(key),
          label: tabs[key],
        }))}
      />
      <h1 className="text-h1 text-content-primary">{legalDocs[doc]}</h1>
      <p className="text-caption text-content-secondary">Last updated {LEGAL_UPDATED}</p>
      <InlineAlert tone="warning">This is a draft and is still being reviewed.</InlineAlert>
      <Card as="section" className="flex flex-col gap-1">
        <h2 className="text-h3">On this page</h2>
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <Link href={`#${section.id}`} variant="standalone">
                {section.heading}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="flex flex-col gap-2">
          <h2 className="text-h2 text-content-primary">{section.heading}</h2>
          <p className="text-body">{section.text}</p>
        </section>
      ))}
      <p>
        <Link href="#main" variant="standalone">
          Back to top
        </Link>
      </p>
    </article>
  );
}
