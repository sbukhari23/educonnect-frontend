const colours = [
  ["primary-600", "bg-primary-600"],
  ["primary-700", "bg-primary-700"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["danger", "bg-danger"],
  ["ai", "bg-ai"],
  ["verified", "bg-verified"],
  ["canvas", "bg-canvas"],
  ["surface", "bg-surface"],
] as const;

const type = [
  ["Display", "text-display"],
  ["Heading 1", "text-h1"],
  ["Heading 2", "text-h2"],
  ["Heading 3", "text-h3"],
  ["Body", "text-body"],
  ["Body small", "text-body-sm"],
  ["Caption", "text-caption"],
  ["Code", "font-mono text-code"],
] as const;

export function FoundationsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-wrap gap-4">
        {colours.map(([name, className]) => (
          <li key={name} className="flex flex-col gap-1 text-caption">
            <span
              aria-hidden="true"
              className={`size-16 rounded-control border border-border-control ${className}`}
            />
            {name}
          </li>
        ))}
      </ul>
      <ul className="flex flex-col gap-2">
        {type.map(([name, className]) => (
          <li key={name} className={className}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
