import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how to sort the returned data based on game server registration timestamp. Use
 * ASCENDING to retrieve oldest game servers first, or use DESCENDING to retrieve newest game
 * servers first. If this parameter is left empty, game servers are returned in no particular order.
 */
export const SortOrder = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder] | (string & {});

export const sortOrderSchema: EnumSchema<SortOrder> = s.enumOf<SortOrder>(SortOrder);
