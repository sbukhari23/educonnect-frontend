// Pages visited in this tab since the app loaded, so "Back" never leaves the app.
let trail: string[] = [];

/** One-way forms: going back to them after submitting would be wrong. */
const skip = /\/(ask|upload)$/;

export function recordVisit(path: string) {
  if (trail.at(-1) === path) return;
  if (trail.at(-2) === path) trail.pop();
  else trail.push(path);
}

export function canGoBack() {
  const previous = trail.at(-2);
  return previous !== undefined && !skip.test(previous);
}

export function resetHistory() {
  trail = [];
}
