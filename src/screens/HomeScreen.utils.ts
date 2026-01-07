import { Heroblock } from "../types";

export interface CategoryRoute {
  key: string;
  title: string;
  id?: string;
}

export const getCategoryIndexFromHeroblock = (
  allHeroblocks: Heroblock[],
  categoryRoutes: CategoryRoute[],
  heroblockIndex: number
): number => {
  if (heroblockIndex < 0 || heroblockIndex >= allHeroblocks.length) {
    return 0;
  }

  const heroblock = allHeroblocks[heroblockIndex];

  if (heroblock.link_type === "category" && heroblock.link_target_id) {
    // Note: index 0 is "all", so categories start at index 1
    const catIndex = categoryRoutes.findIndex(
      (r) => r.id === heroblock.link_target_id
    );
    if (catIndex !== -1) {
      return catIndex;
    }
  }

  // If no category link, show "All" tab (index 0)
  return 0;
};


