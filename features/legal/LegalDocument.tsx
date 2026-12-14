import { Card } from "@/components/ui/Card";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { cn } from "@/lib/cn";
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
      <nav aria-label="Legal pages" className="flex border-b border-border-divider">
        {(Object.keys(tabs) as LegalDoc[]).map((key) => (
          <Link
            key={key}
            href={routes.legal(key)}
            variant="button"
            aria-current={key === doc ? "page" : undefined}
            className={cn(
              "inline-flex min-h-12 items-center border-b-2 px-4",
              key === doc
                ? "border-primary-600 font-semibold text-primary-600"
                : "border-transparent",
            )}
          >
            {tabs[key]}
          </Link>
        ))}
      </nav>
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
