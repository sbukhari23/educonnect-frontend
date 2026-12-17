/** One line of readable text from Markdown, for excerpts. Brackets and snake_case are kept. */
export function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\w+-]*/g, " ")
    .replace(/`/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(^|\s)(#{1,6}|>|[-*+]|\d+\.)(?=\s)/g, "$1")
    .replace(/(\*\*|__)(\S(?:.*?\S)?)\1/g, "$2")
    .replace(/(^|[\s(])[*_](\S(?:[^*_]*?\S)?)[*_](?=$|[\s).,!?:;])/g, "$1$2")
    .replace(/\\([\\`*_{}[\]()#+\-.!>])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
