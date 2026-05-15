export function truncate(str, n = 100) {
  return str?.length > n ? str.slice(0, n) + "..." : str;
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
}