/** Links addresses typed without "https://", such as chatgpt.com. */

type Node = { type: string; value?: string; url?: string; children?: Node[] };

// Only common endings, in lower case: main.py, README.md and ASP.NET must stay text.
const DOMAIN =
  /(?<![\w@./\\-])(?:[A-Za-z0-9-]+\.)+(?:com|org|net|edu|gov|io|dev|ai|app|co|uk|pk|me|info)(?![\w@-]|\.\w)(?:\/(?:[^\s<>]*[^\s<>.,;:!?'")\]])?)?/g;

function split(text: string): Node[] {
  const parts: Node[] = [];
  let end = 0;
  for (const match of text.matchAll(DOMAIN)) {
    if (match.index > end) parts.push({ type: "text", value: text.slice(end, match.index) });
    parts.push({
      type: "link",
      url: `https://${match[0]}`,
      children: [{ type: "text", value: match[0] }],
    });
    end = match.index + match[0].length;
  }
  if (end < text.length) parts.push({ type: "text", value: text.slice(end) });
  return parts;
}

function walk(node: Node) {
  // Text that is already a link is left alone. Code has no text children.
  if (!node.children || node.type === "link" || node.type === "linkReference") return;
  node.children = node.children.flatMap((child) => {
    if (child.type === "text") return split(child.value ?? "");
    walk(child);
    return [child];
  });
}

export function remarkBareDomains() {
  return (tree: Node) => walk(tree);
}
