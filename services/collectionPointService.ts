import { createCrudService } from "@/services/crud";
import type { CollectionPointInput, CollectionPointRow } from "@/types/home";

export const collectionPointService = createCrudService<CollectionPointRow, CollectionPointInput>(
  "collection_points",
  "tempat setor",
);
