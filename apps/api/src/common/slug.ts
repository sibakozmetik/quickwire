export function slugify(input: string) {
  const normalized = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  return normalized.slice(0, 90) || `article-${Date.now()}`;
}
