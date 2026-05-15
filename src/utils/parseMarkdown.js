// export function parseMarkdown(text) {
//   return text
//     .replace(/^#{1,6}\s*/gm, "")
//     .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
//     .replace(/\*(.+?)\*/g, "<em>$1</em>")
//     .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
//     .replace(/(<li.*<\/li>)/gs, '<ul class="my-2 space-y-1">$1</ul>')
//     .replace(/<\/ul>\s*<ul[^>]*>/g, "")
//     .replace(/\n/g, "<br/>");
// }


export function parseMarkdown(text) {
  // Guard — if not a string, convert or return empty
  if (!text) return "";
  if (typeof text !== "string") {
    try {
      text = JSON.stringify(text);
    } catch {
      return "";
    }
  }

  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/(<li.*<\/li>)/gs, '<ul class="my-2 space-y-1">$1</ul>')
    .replace(/<\/ul>\s*<ul[^>]*>/g, "")
    .replace(/\n/g, "<br/>");
}