export type BoxLayout = 'standard' | 'workspace';

// Keep editing, media and code-oriented categories wide; new categories
// default to standard. Individual tools can override this policy here.
const wideCategories = new Set([
  'image-generic', 'png', 'gif', 'pdf', 'video', 'audio',
  'json', 'csv', 'xml', 'converters'
]);

export function getBoxLayout(path: string): BoxLayout {
  const [category] = path.toLowerCase().split('/').filter(Boolean);
  return wideCategories.has(category) ? 'workspace' : 'standard';
}
