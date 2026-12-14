import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

import { cn } from "@/lib/cn";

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
    <a href={href} rel="nofollow noopener noreferrer" className={linkClasses}>
      {children}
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
  code: ({ children }) => <code className="font-mono text-code">{children}</code>,
};

/** Renders user text as Markdown. Raw HTML is dropped and URLs are sanitised. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 break-words", className)}>
      <ReactMarkdown skipHtml rehypePlugins={[rehypeSanitize]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
