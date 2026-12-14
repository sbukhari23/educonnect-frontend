/** First tab stop on every shell. The target must be <main id="main" tabIndex={-1}>. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-control bg-surface text-primary-600 underline focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:p-3 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-primary-600"
    >
      Skip to content
    </a>
  );
}
