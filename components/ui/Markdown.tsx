import { ExternalLink } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

import { cn } from "@/lib/cn";
import { remarkBareDomains } from "@/lib/remark-bare-domains";

import { focusRing } from "./styles";

const linkClasses = cn("rounded-input text-primary-600 underline underline-offset-2", focusRing);

// Headings in a post must not change the page's heading outline.
function Heading({ children }: { children?: React.ReactNode }) {
  return <p className="font-semibold">{children}</p>;
}

// A blocked URL arrives empty: keep the words, drop the link.
function SafeLink({ href, children }: { href?: string; children?: React.ReactNode }) {
  if (!href) return <span>{children}</span>;
  return (
    <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={linkClasses}>
      {children}
      <ExternalLink aria-hidden="true" className="ml-1 inline size-3" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const components: Components = {
  h1: Heading,
  h2: Heading,
  h3: Heading,
  h4: Heading,
  h5: Heading,
  h6: Heading,
  a: ({ href, children }) => <SafeLink href={href}>{children}</SafeLink>,
  // The CSP blocks images from other sites, so show a link to them instead.
  img: ({ src, alt }) => (
    <SafeLink href={typeof src === "string" ? src : undefined}>{alt || "Image"}</SafeLink>
  ),
  ul: ({ children }) => <ul className="list-disc pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-border-control pl-3 text-content-secondary">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    // Focusable so keyboard users can scroll long lines.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <pre tabIndex={0} className={cn("overflow-x-auto rounded-input bg-canvas p-2", focusRing)}>
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="border-collapse text-body-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border border-border px-2 py-1 text-left">{children}</th>,
  td: ({ children }) => <td className="border border-border px-2 py-1">{children}</td>,
  code: ({ children }) => <code className="font-mono text-code">{children}</code>,
};

/** Renders user text as Markdown. Raw HTML is dropped and URLs are sanitised. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 break-words", className)}>
      {/* GFM turns a pasted address into a link. */}
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm, remarkBareDomains]}
        rehypePlugins={[rehypeSanitize]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
