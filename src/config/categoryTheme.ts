export const CATEGORY_BG_CLASS: Record<string, string> = {
  animals: 'cat-bg-animals',
  wild_animals: 'cat-bg-wild_animals',
  vehicles: 'cat-bg-vehicles',
  home_nature: 'cat-bg-home_nature',
  instruments: 'cat-bg-instruments',
  body_actions: 'cat-bg-body_actions',
};

export function getCategoryBgClass(categoryId: string): string {
  return CATEGORY_BG_CLASS[categoryId] ?? 'cat-bg-default';
}
