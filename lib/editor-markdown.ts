/** Adapts stored Markdown for the rich text editor, and the editor's output for storage. */

// Code is left exactly as written; only the text around it is rewritten.
const CODE = /((?<!\\)```[\s\S]*?(?:```|$)|(?<!\\)`[^`\n]*`)/;

const outsideCode = (markdown: string, rewrite: (text: string) => string) =>
  markdown
    .split(CODE)
    .map((part, index) => (index % 2 ? part : rewrite(part)))
    .join("");

/** Keeps what the editor would otherwise drop: typed tags such as <int>, and image addresses. */
export function toEditorMarkdown(markdown: string) {
  return outsideCode(markdown, (text) =>
    text.replace(/!\[/g, "[").replace(/\\?<(?!https?:|mailto:)(?=[A-Za-z/!])/g, "&lt;"),
  );
}

/** Removes escaping the editor adds that a reader of the plain text does not need. */
export function fromEditorMarkdown(markdown: string) {
  return outsideCode(markdown, (text) =>
    text
      // A "<" before a letter would be read as an HTML tag and hidden, so it stays escaped.
      .replace(/&lt;(?=[A-Za-z/!])/g, "\\<")
      .replace(/&lt;/g, "<")
      // At the start of a line ">" would start a quote.
      .replace(/^&gt;/gm, "\\>")
      .replace(/&gt;/g, ">")
      .replace(/&amp;(?!#?\w+;)/g, "&")
      .replace(/(?<=[A-Za-z0-9])\\_(?=[A-Za-z0-9])/g, "_")
      // A bare address stays bare, unless text touches it and would stop it being a link.
      .replace(/(?<![^\s(])\[(https?:\/\/[^\]\s]+)\]\(\1\)(?![^\s).,!?:;])/g, "$1"),
  ).trim();
}
