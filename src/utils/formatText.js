export function parseMarkdown(text) {
  if (!text) return "";
  return text
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/(<li.*<\/li>)/gs, '<ul class="my-2 space-y-1">$1</ul>')
    .replace(/<\/ul>\s*<ul[^>]*>/g, "")
    .replace(/\n/g, "<br/>");
}