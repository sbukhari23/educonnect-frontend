import { demos } from "./demos";
import { ThemeToggle } from "./ThemeToggle";

export function Gallery() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-h1">Component gallery</h1>
        <ThemeToggle />
      </header>
      {demos.map(({ id, title, Demo }) => (
        <section key={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-4">
          <h2 id={`${id}-title`} className="border-b border-border-divider pb-2 text-h2">
            {title}
          </h2>
          <Demo />
        </section>
      ))}
    </main>
  );
}
