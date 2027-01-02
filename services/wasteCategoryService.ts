import { createCrudService } from "@/services/crud";
import type { WasteCategoryInput, WasteCategoryRow } from "@/types/home";

export const wasteCategoryService = createCrudService<WasteCategoryRow, WasteCategoryInput>(
  "waste_categories",
  "kategori sampah",
);
