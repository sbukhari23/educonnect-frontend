/** Stands in for a screen until its MVP task builds it. */
export function PagePlaceholder({ title, screen }: { title: string; screen: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-h1">{title}</h1>
      <p className="text-body text-content-secondary">This screen ({screen}) is not built yet.</p>
    </div>
  );
}
